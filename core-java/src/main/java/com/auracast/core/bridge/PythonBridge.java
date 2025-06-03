package com.auracast.core.bridge;

import com.auracast.core.detector.AuracastDetector;
import com.auracast.core.models.TransmitterModel;
import com.auracast.core.processing.SignalProcessor;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.core.JsonProcessingException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.Base64;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Bridge class for communication between Java core components and Python
 * This class implements a socket server that listens for commands from Python
 * and forwards them to the appropriate Java components
 */
public class PythonBridge {
    private static final Logger logger = LoggerFactory.getLogger(PythonBridge.class);
    private static final ObjectMapper objectMapper = new ObjectMapper();
    
    private final int port;
    private final ExecutorService executorService;
    private ServerSocket serverSocket;
    private boolean running;
    
    // Core components
    private final AuracastDetector auracastDetector;
    private final SignalProcessor signalProcessor;
    
    // Active client connections
    private final Map<String, ClientHandler> activeClients = new ConcurrentHashMap<>();
    
    /**
     * Create a new PythonBridge
     * 
     * @param port Port to listen on
     * @param auracastDetector AuracastDetector instance
     * @param signalProcessor SignalProcessor instance
     */
    public PythonBridge(int port, AuracastDetector auracastDetector, SignalProcessor signalProcessor) {
        this.port = port;
        this.auracastDetector = auracastDetector;
        this.signalProcessor = signalProcessor;
        this.executorService = Executors.newCachedThreadPool();
    }
    
    /**
     * Start the bridge server
     */
    public void start() {
        if (running) {
            return;
        }
        
        try {
            serverSocket = new ServerSocket(port);
            running = true;
            
            logger.info("Python bridge started on port {}", port);
            
            // Start accepting connections in a separate thread
            executorService.submit(this::acceptConnections);
        } catch (IOException e) {
            logger.error("Failed to start Python bridge: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Stop the bridge server
     */
    public void stop() {
        if (!running) {
            return;
        }
        
        running = false;
        
        try {
            // Close all client connections
            for (ClientHandler handler : activeClients.values()) {
                handler.close();
            }
            activeClients.clear();
            
            // Close server socket
            if (serverSocket != null && !serverSocket.isClosed()) {
                serverSocket.close();
            }
            
            // Shutdown executor
            executorService.shutdown();
            
            logger.info("Python bridge stopped");
        } catch (IOException e) {
            logger.error("Error stopping Python bridge: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Accept incoming connections
     */
    private void acceptConnections() {
        while (running) {
            try {
                Socket clientSocket = serverSocket.accept();
                String clientId = "client-" + System.currentTimeMillis();
                
                logger.info("Accepted connection from {}", clientSocket.getInetAddress());
                
                // Create and start client handler
                ClientHandler handler = new ClientHandler(clientId, clientSocket);
                activeClients.put(clientId, handler);
                executorService.submit(handler);
            } catch (IOException e) {
                if (running) {
                    logger.error("Error accepting connection: {}", e.getMessage(), e);
                }
            }
        }
    }
    
    /**
     * Client handler for a single connection
     */
    private class ClientHandler implements Runnable {
        private final String clientId;
        private final Socket socket;
        private BufferedReader reader;
        private PrintWriter writer;
        private boolean connected;
        
        /**
         * Create a new client handler
         * 
         * @param clientId Client ID
         * @param socket Client socket
         */
        public ClientHandler(String clientId, Socket socket) {
            this.clientId = clientId;
            this.socket = socket;
            this.connected = true;
        }
        
        @Override
        public void run() {
            try {
                // Set up reader and writer
                reader = new BufferedReader(new InputStreamReader(socket.getInputStream()));
                writer = new PrintWriter(socket.getOutputStream(), true);
                
                // Process commands
                String line;
                while (connected && (line = reader.readLine()) != null) {
                    // Parse command
                    Map<String, Object> request = objectMapper.readValue(line, Map.class);
                    String command = (String) request.get("command");
                    Map<String, Object> data = (Map<String, Object>) request.getOrDefault("data", new HashMap<>());
                    
                    // Process command
                    Map<String, Object> response = processCommand(command, data);
                    
                    // Send response
                    writer.println(objectMapper.writeValueAsString(response));
                }
            } catch (IOException e) {
                logger.error("Error handling client {}: {}", clientId, e.getMessage(), e);
            } finally {
                close();
                activeClients.remove(clientId);
                logger.info("Client {} disconnected", clientId);
            }
        }
        
        /**
         * Process a command
         * 
         * @param command Command to process
         * @param data Command data
         * @return Command response
         */
        private Map<String, Object> processCommand(String command, Map<String, Object> data) {
            Map<String, Object> response = new HashMap<>();
            
            try {
                switch (command) {
                    case "get_transmitters":
                        response.put("transmitters", auracastDetector.getTransmitters());
                        break;
                    
                    case "get_jammers":
                        response.put("jammers", auracastDetector.getActiveJammers());
                        break;
                    
                    case "start_detection":
                        double interval = ((Number) data.getOrDefault("interval", 1.0)).doubleValue();
                        boolean autoDisable = (Boolean) data.getOrDefault("auto_disable", true);
                        
                        auracastDetector.startDetection(interval, autoDisable);
                        response.put("success", true);
                        break;
                    
                    case "stop_detection":
                        auracastDetector.stopDetection();
                        response.put("success", true);
                        break;
                    
                    case "disable_sound_cannon":
                        String soundCannonId = (String) data.get("sound_cannon_id");
                        boolean disableSuccess = auracastDetector.disableSoundCannon(soundCannonId);
                        response.put("success", disableSuccess);
                        break;
                    
                    case "stop_transmitter":
                        String transmitterId = (String) data.get("transmitter_id");
                        boolean stopSuccess = auracastDetector.stopTransmitter(transmitterId);
                        response.put("success", stopSuccess);
                        break;
                    
                    case "simulate_transmitter":
                        String band = (String) data.get("band");
                        boolean soundCannon = (Boolean) data.getOrDefault("sound_cannon", false);
                        
                        TransmitterModel transmitter = auracastDetector.simulateTransmitter(band, soundCannon);
                        response.put("transmitter", transmitter);
                        break;
                    
                    case "process_audio":
                        String audioData = (String) data.get("audio_data");
                        byte[] decodedAudio = Base64.getDecoder().decode(audioData);
                        
                        Map<String, Object> result = signalProcessor.processAudio(decodedAudio);
                        response.put("result", result);
                        break;
                    
                    default:
                        response.put("error", "Unknown command: " + command);
                        break;
                }
            } catch (Exception e) {
                logger.error("Error processing command {}: {}", command, e.getMessage(), e);
                response.put("error", e.getMessage());
            }
            
            return response;
        }
        
        /**
         * Close the client connection
         */
        public void close() {
            connected = false;
            
            try {
                if (reader != null) {
                    reader.close();
                }
                
                if (writer != null) {
                    writer.close();
                }
                
                if (socket != null && !socket.isClosed()) {
                    socket.close();
                }
            } catch (IOException e) {
                logger.error("Error closing client connection: {}", e.getMessage(), e);
            }
        }
    }
    
    /**
     * Get the port that the bridge is listening on
     * 
     * @return Port number
     */
    public int getPort() {
        return port;
    }
    
    /**
     * Check if the bridge is running
     * 
     * @return True if the bridge is running
     */
    public boolean isRunning() {
        return running;
    }
}
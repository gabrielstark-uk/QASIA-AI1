import Foundation
import Combine
import Network

/**
 * Service for communicating with the Java core components
 * This service provides a bridge between Swift and Java using socket communication
 */
class JavaBridgeService: ObservableObject {
    // MARK: - Properties
    
    private let host: String
    private let port: UInt16
    private var connection: NWConnection?
    private let connectionQueue = DispatchQueue(label: "com.auracast.javabridge.connection")
    private let responseQueue = DispatchQueue(label: "com.auracast.javabridge.response")
    private let reconnectTimer: Timer?
    
    private var pendingResponses: [UUID: (Result<Data, Error>) -> Void] = [:]
    private let pendingResponsesLock = NSLock()
    
    @Published var isConnected: Bool = false
    
    // MARK: - Initialization
    
    /**
     * Create a new JavaBridgeService
     *
     * - Parameters:
     *   - host: Host where Java bridge is running
     *   - port: Port on which Java bridge is listening
     */
    init(host: String = "localhost", port: UInt16 = 8765) {
        self.host = host
        self.port = port
        
        // Start reconnection timer
        self.reconnectTimer = Timer.scheduledTimer(withTimeInterval: 5.0, repeats: true) { [weak self] _ in
            guard let self = self, !self.isConnected else { return }
            self.connect()
        }
    }
    
    deinit {
        disconnect()
        reconnectTimer?.invalidate()
    }
    
    // MARK: - Connection Management
    
    /**
     * Connect to the Java bridge
     */
    func connect() {
        guard connection == nil || !isConnected else { return }
        
        let endpoint = NWEndpoint.hostPort(host: NWEndpoint.Host(host), port: NWEndpoint.Port(rawValue: port)!)
        connection = NWConnection(to: endpoint, using: .tcp)
        
        connection?.stateUpdateHandler = { [weak self] state in
            guard let self = self else { return }
            
            switch state {
            case .ready:
                DispatchQueue.main.async {
                    self.isConnected = true
                }
                print("Connected to Java bridge at \(self.host):\(self.port)")
                self.receiveNextResponse()
                
            case .failed(let error), .waiting(let error):
                DispatchQueue.main.async {
                    self.isConnected = false
                }
                print("Connection to Java bridge failed: \(error)")
                
            case .cancelled:
                DispatchQueue.main.async {
                    self.isConnected = false
                }
                print("Connection to Java bridge cancelled")
                
            default:
                break
            }
        }
        
        connection?.start(queue: connectionQueue)
    }
    
    /**
     * Disconnect from the Java bridge
     */
    func disconnect() {
        connection?.cancel()
        connection = nil
        
        DispatchQueue.main.async {
            self.isConnected = false
        }
    }
    
    /**
     * Send a command to the Java bridge and receive a response
     *
     * - Parameters:
     *   - command: Command to send
     *   - data: Command data
     * - Returns: Response from Java bridge as Data
     */
    private func sendCommand<T: Encodable>(_ command: String, data: T?) async throws -> Data {
        if !isConnected {
            connect()
            // Wait for connection to establish
            for _ in 0..<10 {
                if isConnected {
                    break
                }
                try await Task.sleep(nanoseconds: 100_000_000) // 100ms
            }
            
            if !isConnected {
                throw NSError(domain: "com.auracast.javabridge", code: 1,
                             userInfo: [NSLocalizedDescriptionKey: "Failed to connect to Java bridge"])
            }
        }
        
        // Create command object
        let cmdObj: [String: Any] = [
            "command": command,
            "data": data as Any
        ]
        
        // Serialize command
        guard let cmdData = try? JSONSerialization.data(withJSONObject: cmdObj, options: []) else {
            throw NSError(domain: "com.auracast.javabridge", code: 2,
                         userInfo: [NSLocalizedDescriptionKey: "Failed to serialize command"])
        }
        
        // Add newline
        var cmdDataWithNewline = cmdData
        cmdDataWithNewline.append(contentsOf: "\n".utf8)
        
        return try await withCheckedThrowingContinuation { continuation in
            let responseId = UUID()
            
            // Store response handler
            pendingResponsesLock.lock()
            pendingResponses[responseId] = { result in
                continuation.resume(with: result)
            }
            pendingResponsesLock.unlock()
            
            // Send command
            connection?.send(content: cmdDataWithNewline, completion: .contentProcessed { [weak self] error in
                guard let self = self else { return }
                
                if let error = error {
                    // Remove response handler
                    pendingResponsesLock.lock()
                    pendingResponses.removeValue(forKey: responseId)
                    pendingResponsesLock.unlock()
                    
                    continuation.resume(throwing: error)
                }
            })
        }
    }
    
    /**
     * Receive the next response from the Java bridge
     */
    private func receiveNextResponse() {
        connection?.receive(minimumIncompleteLength: 1, maximumLength: 65536) { [weak self] content, _, isComplete, error in
            guard let self = self else { return }
            
            if let error = error {
                print("Error receiving response: \(error)")
                return
            }
            
            if let content = content, !content.isEmpty {
                // Process response
                self.responseQueue.async {
                    if let responseId = self.pendingResponses.keys.first {
                        self.pendingResponsesLock.lock()
                        let responseHandler = self.pendingResponses.removeValue(forKey: responseId)
                        self.pendingResponsesLock.unlock()
                        
                        responseHandler?(.success(content))
                    }
                }
            }
            
            // Continue receiving
            if !isComplete {
                self.receiveNextResponse()
            }
        }
    }
    
    // MARK: - API Methods
    
    /**
     * Get all detected transmitters
     *
     * - Returns: List of transmitters
     */
    func getTransmitters() async throws -> [TransmitterModel] {
        let responseData = try await sendCommand("get_transmitters", data: nil as String?)
        
        // Parse response
        let jsonResponse = try JSONSerialization.jsonObject(with: responseData, options: []) as? [String: Any]
        guard let transmittersData = jsonResponse?["transmitters"] as? [[String: Any]] else {
            throw NSError(domain: "com.auracast.javabridge", code: 3,
                         userInfo: [NSLocalizedDescriptionKey: "Invalid response format"])
        }
        
        // Convert to JSON data and decode
        let jsonData = try JSONSerialization.data(withJSONObject: transmittersData, options: [])
        return try JSONDecoder().decode([TransmitterModel].self, from: jsonData)
    }
    
    /**
     * Get all active jammers
     *
     * - Returns: List of jammers
     */
    func getJammers() async throws -> [[String: Any]] {
        let responseData = try await sendCommand("get_jammers", data: nil as String?)
        
        // Parse response
        let jsonResponse = try JSONSerialization.jsonObject(with: responseData, options: []) as? [String: Any]
        guard let jammersData = jsonResponse?["jammers"] as? [[String: Any]] else {
            throw NSError(domain: "com.auracast.javabridge", code: 3,
                         userInfo: [NSLocalizedDescriptionKey: "Invalid response format"])
        }
        
        return jammersData
    }
    
    /**
     * Start Auracast transmitter detection
     *
     * - Parameters:
     *   - interval: Detection interval in seconds
     *   - autoDisable: Whether to auto-disable sound cannons
     * - Returns: Success status
     */
    func startDetection(interval: Double = 1.0, autoDisable: Bool = true) async throws -> Bool {
        let data: [String: Any] = [
            "interval": interval,
            "auto_disable": autoDisable
        ]
        
        let responseData = try await sendCommand("start_detection", data: data)
        
        // Parse response
        let jsonResponse = try JSONSerialization.jsonObject(with: responseData, options: []) as? [String: Any]
        return jsonResponse?["success"] as? Bool ?? false
    }
    
    /**
     * Stop Auracast transmitter detection
     *
     * - Returns: Success status
     */
    func stopDetection() async throws -> Bool {
        let responseData = try await sendCommand("stop_detection", data: nil as String?)
        
        // Parse response
        let jsonResponse = try JSONSerialization.jsonObject(with: responseData, options: []) as? [String: Any]
        return jsonResponse?["success"] as? Bool ?? false
    }
    
    /**
     * Disable a sound cannon
     *
     * - Parameter soundCannonId: ID of the sound cannon to disable
     * - Returns: Success status
     */
    func disableSoundCannon(soundCannonId: String) async throws -> Bool {
        let data: [String: Any] = [
            "sound_cannon_id": soundCannonId
        ]
        
        let responseData = try await sendCommand("disable_sound_cannon", data: data)
        
        // Parse response
        let jsonResponse = try JSONSerialization.jsonObject(with: responseData, options: []) as? [String: Any]
        return jsonResponse?["success"] as? Bool ?? false
    }
    
    /**
     * Stop a transmitter
     *
     * - Parameter transmitterId: ID of the transmitter to stop
     * - Returns: Success status
     */
    func stopTransmitter(transmitterId: String) async throws -> Bool {
        let data: [String: Any] = [
            "transmitter_id": transmitterId
        ]
        
        let responseData = try await sendCommand("stop_transmitter", data: data)
        
        // Parse response
        let jsonResponse = try JSONSerialization.jsonObject(with: responseData, options: []) as? [String: Any]
        return jsonResponse?["success"] as? Bool ?? false
    }
    
    /**
     * Simulate a transmitter
     *
     * - Parameters:
     *   - band: Optional band name
     *   - soundCannon: Whether to simulate a sound cannon
     * - Returns: Simulated transmitter
     */
    func simulateTransmitter(band: String? = nil, soundCannon: Bool = false) async throws -> TransmitterModel {
        let data: [String: Any] = [
            "band": band as Any,
            "sound_cannon": soundCannon
        ]
        
        let responseData = try await sendCommand("simulate_transmitter", data: data)
        
        // Parse response
        let jsonResponse = try JSONSerialization.jsonObject(with: responseData, options: []) as? [String: Any]
        guard let transmitterData = jsonResponse?["transmitter"] as? [String: Any] else {
            throw NSError(domain: "com.auracast.javabridge", code: 3,
                         userInfo: [NSLocalizedDescriptionKey: "Invalid response format"])
        }
        
        // Convert to JSON data and decode
        let jsonData = try JSONSerialization.data(withJSONObject: transmitterData, options: [])
        return try JSONDecoder().decode(TransmitterModel.self, from: jsonData)
    }
    
    /**
     * Process audio data
     *
     * - Parameter audioData: Audio data to process
     * - Returns: Processing results
     */
    func processAudio(audioData: Data) async throws -> [String: Any] {
        let base64Data = audioData.base64EncodedString()
        
        let data: [String: Any] = [
            "audio_data": base64Data
        ]
        
        let responseData = try await sendCommand("process_audio", data: data)
        
        // Parse response
        let jsonResponse = try JSONSerialization.jsonObject(with: responseData, options: []) as? [String: Any]
        guard let resultData = jsonResponse?["result"] as? [String: Any] else {
            throw NSError(domain: "com.auracast.javabridge", code: 3,
                         userInfo: [NSLocalizedDescriptionKey: "Invalid response format"])
        }
        
        return resultData
    }
}
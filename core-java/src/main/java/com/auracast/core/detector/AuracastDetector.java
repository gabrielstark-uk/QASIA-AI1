package com.auracast.core.detector;

import com.auracast.core.models.TransmitterModel;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

/**
 * Core Java implementation of the Auracast detector
 * This class detects and manages Auracast transmitters including sound cannons
 */
public class AuracastDetector {
    private static final Logger logger = LoggerFactory.getLogger(AuracastDetector.class);
    
    // Standard Auracast bands
    private static final String[] AURACAST_BANDS = {
        "auracast_standard", "proprietary_band1", "proprietary_band2"
    };
    
    // Sound cannon types with their detection probability threshold
    private static final Map<String, Double> SOUND_CANNON_TYPES = Map.of(
        "high_probability", 0.8,
        "medium_probability", 0.6,
        "low_probability", 0.4,
        "ultrasonic", 0.9,
        "sonic_cannon_1", 0.85,
        "sonic_cannon_2", 0.82
    );
    
    // Detection parameters
    private final Random random = new Random();
    private final Map<String, TransmitterModel> transmitters = new ConcurrentHashMap<>();
    private final Map<String, Object> activeJammers = new ConcurrentHashMap<>();
    private final ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(1);
    
    // Detection state
    private boolean detecting = false;
    private boolean autoDisable = true;
    
    /**
     * Create a new AuracastDetector
     */
    public AuracastDetector() {
        logger.info("AuracastDetector initialized");
    }
    
    /**
     * Start detection of Auracast transmitters
     * 
     * @param intervalSeconds Interval between detection cycles in seconds
     * @param autoDisable Whether to automatically disable detected sound cannons
     * @return Whether detection was started
     */
    public boolean startDetection(double intervalSeconds, boolean autoDisable) {
        if (detecting) {
            logger.warn("Detection already running");
            return false;
        }
        
        this.autoDisable = autoDisable;
        
        // Convert interval to milliseconds
        long intervalMillis = (long) (intervalSeconds * 1000);
        
        // Start detection cycle
        scheduler.scheduleAtFixedRate(this::detectionCycle, 0, intervalMillis, TimeUnit.MILLISECONDS);
        detecting = true;
        
        logger.info("Detection started with interval={}s, autoDisable={}", intervalSeconds, autoDisable);
        return true;
    }
    
    /**
     * Stop detection of Auracast transmitters
     * 
     * @return Whether detection was stopped
     */
    public boolean stopDetection() {
        if (!detecting) {
            logger.warn("Detection not running");
            return false;
        }
        
        // Stop detection cycle
        scheduler.shutdown();
        try {
            if (!scheduler.awaitTermination(1, TimeUnit.SECONDS)) {
                scheduler.shutdownNow();
            }
        } catch (InterruptedException e) {
            scheduler.shutdownNow();
            Thread.currentThread().interrupt();
        }
        
        detecting = false;
        logger.info("Detection stopped");
        return true;
    }
    
    /**
     * Perform a detection cycle
     */
    private void detectionCycle() {
        try {
            // In a real implementation, this would analyze audio data from the device
            // For demonstration, we'll simulate detection with random data
            simulateDetection();
        } catch (Exception e) {
            logger.error("Error in detection cycle", e);
        }
    }
    
    /**
     * Simulate detection of Auracast transmitters
     */
    private void simulateDetection() {
        // Simulate standard Auracast transmitters
        for (String band : AURACAST_BANDS) {
            if (random.nextDouble() < 0.8) { // 80% chance to detect each band
                TransmitterModel transmitter = TransmitterModel.createAuracastTransmitter(band);
                transmitters.put(transmitter.getId(), transmitter);
                logger.info("Detected new Auracast transmitter: {} (ID: {})", transmitter.getName(), transmitter.getId());
            }
        }
        
        // Simulate sound cannons (lower probability)
        if (random.nextDouble() < 0.3) { // 30% chance to detect a sound cannon
            String type = new ArrayList<>(SOUND_CANNON_TYPES.keySet()).get(random.nextInt(SOUND_CANNON_TYPES.size()));
            double frequency = 1000 + random.nextDouble() * 20000; // 1kHz to 21kHz
            double probability = SOUND_CANNON_TYPES.get(type);
            
            TransmitterModel soundCannon = TransmitterModel.createSoundCannon(type, frequency, probability);
            transmitters.put(soundCannon.getId(), soundCannon);
            
            logger.warning("Sound cannon detected: {} at {}Hz", type, frequency);
            logger.info("Detected new Sound Cannon: {} (ID: {})", soundCannon.getName(), soundCannon.getId());
            
            // Auto-disable if enabled
            if (autoDisable) {
                disableSoundCannon(soundCannon.getId());
            }
        }
        
        // Occasionally simulate other types of transmitters
        if (random.nextDouble() < 0.05) { // 5% chance for simulated transmitters
            String[] simulatedTypes = {"ultrasonic", "sonic_cannon_1", "sonic_cannon_2"};
            String type = simulatedTypes[random.nextInt(simulatedTypes.length)];
            double frequency = 10000 + random.nextDouble() * 20000; // 10kHz to 30kHz
            
            logger.warning("Simulated sound cannon detected: {} at {}Hz", type, frequency);
            
            // Create a special ID for simulated transmitters
            String id = "sound_cannon_sim_" + type + "_" + (int)(Instant.now().getEpochSecond() % 10000);
            
            TransmitterModel simulatedCannon = new TransmitterModel(
                "Sound Cannon (" + type + " Simulated)",
                "sound_cannon_simulated",
                "ultrasonic",
                frequency,
                0.95,
                true
            );
            simulatedCannon.setId(id);
            simulatedCannon.setSoundCannonProbability(0.9);
            
            transmitters.put(simulatedCannon.getId(), simulatedCannon);
            logger.info("Detected new Sound Cannon: {} (ID: {})", simulatedCannon.getName(), simulatedCannon.getId());
            
            // Auto-disable if enabled
            if (autoDisable) {
                disableSoundCannon(simulatedCannon.getId());
            }
        }
        
        // Cleanup old transmitters (older than 60 seconds)
        long now = Instant.now().getEpochSecond();
        List<String> toRemove = transmitters.values().stream()
            .filter(t -> now - t.getLastDetected() > 60)
            .map(TransmitterModel::getId)
            .collect(Collectors.toList());
        
        for (String id : toRemove) {
            transmitters.remove(id);
            logger.info("Removed stale transmitter: {}", id);
        }
    }
    
    /**
     * Disable a sound cannon
     * 
     * @param soundCannonId ID of the sound cannon to disable
     * @return Whether the sound cannon was disabled
     */
    public boolean disableSoundCannon(String soundCannonId) {
        TransmitterModel transmitter = transmitters.get(soundCannonId);
        
        if (transmitter == null) {
            logger.warn("Sound cannon not found: {}", soundCannonId);
            return false;
        }
        
        if (!transmitter.isSoundCannon()) {
            logger.warn("Transmitter is not a sound cannon: {}", soundCannonId);
            return false;
        }
        
        if (transmitter.isDisabled()) {
            logger.warn("Sound cannon already disabled: {}", soundCannonId);
            return false;
        }
        
        // Create a jammer for this sound cannon
        String jammerId = "jammer_" + soundCannonId;
        Map<String, Object> jammer = Map.of(
            "id", jammerId,
            "target_id", soundCannonId,
            "name", "Jammer for " + transmitter.getName(),
            "frequency", transmitter.getFrequency(),
            "created_at", Instant.now().getEpochSecond()
        );
        
        // Add jammer to active jammers
        activeJammers.put(jammerId, jammer);
        
        // Mark transmitter as disabled
        transmitter.setDisabled(true);
        transmitter.addMetadata("disabled_at", Instant.now().getEpochSecond());
        transmitter.addMetadata("jammer_id", jammerId);
        
        logger.info("Attempting to disable sound cannon: {} (ID: {})", transmitter.getName(), soundCannonId);
        logger.info("Successfully disabled sound cannon: {} (ID: {})", transmitter.getName(), soundCannonId);
        
        return true;
    }
    
    /**
     * Stop a transmitter
     * 
     * @param transmitterId ID of the transmitter to stop
     * @return Whether the transmitter was stopped
     */
    public boolean stopTransmitter(String transmitterId) {
        TransmitterModel transmitter = transmitters.get(transmitterId);
        
        if (transmitter == null) {
            logger.warn("Transmitter not found: {}", transmitterId);
            return false;
        }
        
        // Remove transmitter
        transmitters.remove(transmitterId);
        
        // If it was a sound cannon, also remove jammer
        if (transmitter.isSoundCannon() && transmitter.isDisabled()) {
            Object jammerId = transmitter.getMetadata().get("jammer_id");
            if (jammerId != null) {
                activeJammers.remove(jammerId.toString());
            }
        }
        
        logger.info("Stopped transmitter: {} (ID: {})", transmitter.getName(), transmitterId);
        
        return true;
    }
    
    /**
     * Simulate a transmitter for testing
     * 
     * @param band Optional band name
     * @param soundCannon Whether to simulate a sound cannon
     * @return Simulated transmitter
     */
    public TransmitterModel simulateTransmitter(String band, boolean soundCannon) {
        if (soundCannon) {
            // Simulate a sound cannon
            String type = new ArrayList<>(SOUND_CANNON_TYPES.keySet()).get(random.nextInt(SOUND_CANNON_TYPES.size()));
            double frequency = 1000 + random.nextDouble() * 20000; // 1kHz to 21kHz
            double probability = SOUND_CANNON_TYPES.get(type);
            
            TransmitterModel cannon = TransmitterModel.createSoundCannon(type, frequency, probability);
            transmitters.put(cannon.getId(), cannon);
            
            logger.info("Simulated sound cannon: {} at {}Hz (ID: {})", type, frequency, cannon.getId());
            
            return cannon;
        } else {
            // Determine band
            String useBand = band;
            if (useBand == null || useBand.isEmpty()) {
                useBand = AURACAST_BANDS[random.nextInt(AURACAST_BANDS.length)];
            }
            
            // Simulate an Auracast transmitter
            TransmitterModel transmitter = TransmitterModel.createAuracastTransmitter(useBand);
            transmitters.put(transmitter.getId(), transmitter);
            
            logger.info("Simulated Auracast transmitter: {} (ID: {})", transmitter.getName(), transmitter.getId());
            
            return transmitter;
        }
    }
    
    /**
     * Get all detected transmitters
     * 
     * @return List of transmitters
     */
    public List<TransmitterModel> getTransmitters() {
        return new ArrayList<>(transmitters.values());
    }
    
    /**
     * Get all active jammers
     * 
     * @return List of jammers
     */
    public List<Object> getActiveJammers() {
        return new ArrayList<>(activeJammers.values());
    }
    
    /**
     * Check if detection is running
     * 
     * @return Whether detection is running
     */
    public boolean isDetecting() {
        return detecting;
    }
    
    /**
     * Check if auto-disable is enabled
     * 
     * @return Whether auto-disable is enabled
     */
    public boolean isAutoDisable() {
        return autoDisable;
    }
    
    /**
     * Set auto-disable
     * 
     * @param autoDisable Whether to auto-disable detected sound cannons
     */
    public void setAutoDisable(boolean autoDisable) {
        this.autoDisable = autoDisable;
    }
}
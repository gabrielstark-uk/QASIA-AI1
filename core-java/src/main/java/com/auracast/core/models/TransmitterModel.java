package com.auracast.core.models;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

/**
 * Model representing an Auracast transmitter or sound cannon
 * This class is shared between all platforms (Java, Python, C#)
 */
public class TransmitterModel {
    private String id;
    private String name;
    private String type;
    private double frequency;
    private double signalStrength;
    private double directionality;
    private double confidence;
    private boolean autoDisable;
    private long detectedAt;
    private boolean simulated;
    private Map<String, Object> details;
    
    /**
     * Default constructor
     */
    public TransmitterModel() {
        this.id = UUID.randomUUID().toString();
        this.detectedAt = System.currentTimeMillis() / 1000;
        this.simulated = false;
        this.details = new HashMap<>();
    }
    
    /**
     * Constructor with type, name, and frequency
     */
    public TransmitterModel(String type, String name, double frequency) {
        this();
        this.type = type;
        this.name = name;
        this.frequency = frequency;
    }
    
    /**
     * Factory method to create a standard Auracast transmitter
     */
    public static TransmitterModel createStandardAuracast(double frequency) {
        TransmitterModel transmitter = new TransmitterModel(
            "auracast_standard",
            "Auracast Transmitter (standard)",
            frequency
        );
        
        transmitter.autoDisable = false;
        transmitter.confidence = 0.92;
        transmitter.signalStrength = 0.78;
        transmitter.directionality = 0.65;
        
        transmitter.details.put("classification", "standard");
        transmitter.details.put("primaryFrequency", frequency);
        transmitter.details.put("modulationType", "LC3");
        transmitter.details.put("bandwidth", 1000.0);
        
        return transmitter;
    }
    
    /**
     * Factory method to create a sound cannon
     */
    public static TransmitterModel createSoundCannon(String name, double frequency, double confidence) {
        TransmitterModel soundCannon = new TransmitterModel(
            "sound_cannon",
            name,
            frequency
        );
        
        soundCannon.autoDisable = true;
        soundCannon.confidence = confidence;
        soundCannon.signalStrength = 0.85;
        soundCannon.directionality = 0.75;
        
        soundCannon.details.put("classification", "ultrasonic");
        soundCannon.details.put("primaryFrequency", frequency);
        soundCannon.details.put("modulationType", "amplitude");
        soundCannon.details.put("bandwidth", 2000.0);
        
        return soundCannon;
    }
    
    /**
     * Getters and setters
     */
    public String getId() {
        return id;
    }
    
    public void setId(String id) {
        this.id = id;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getType() {
        return type;
    }
    
    public void setType(String type) {
        this.type = type;
    }
    
    public double getFrequency() {
        return frequency;
    }
    
    public void setFrequency(double frequency) {
        this.frequency = frequency;
    }
    
    public double getSignalStrength() {
        return signalStrength;
    }
    
    public void setSignalStrength(double signalStrength) {
        this.signalStrength = signalStrength;
    }
    
    public double getDirectionality() {
        return directionality;
    }
    
    public void setDirectionality(double directionality) {
        this.directionality = directionality;
    }
    
    public double getConfidence() {
        return confidence;
    }
    
    public void setConfidence(double confidence) {
        this.confidence = confidence;
    }
    
    public boolean isAutoDisable() {
        return autoDisable;
    }
    
    public void setAutoDisable(boolean autoDisable) {
        this.autoDisable = autoDisable;
    }
    
    public long getDetectedAt() {
        return detectedAt;
    }
    
    public void setDetectedAt(long detectedAt) {
        this.detectedAt = detectedAt;
    }
    
    public boolean isSimulated() {
        return simulated;
    }
    
    public void setSimulated(boolean simulated) {
        this.simulated = simulated;
    }
    
    public Map<String, Object> getDetails() {
        return details;
    }
    
    public void setDetails(Map<String, Object> details) {
        this.details = details;
    }
    
    @Override
    public String toString() {
        return String.format(
            "TransmitterModel{id='%s', name='%s', type='%s', frequency=%.2f}",
            id, name, type, frequency
        );
    }
}
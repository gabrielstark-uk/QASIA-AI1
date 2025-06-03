package com.auracast.core.models;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

/**
 * Model representing an Auracast transmitter
 * This model is shared across all languages and platforms
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public class TransmitterModel {
    
    @JsonProperty("id")
    private String id;
    
    @JsonProperty("name")
    private String name;
    
    @JsonProperty("type")
    private String type;
    
    @JsonProperty("band")
    private String band;
    
    @JsonProperty("frequency")
    private double frequency;
    
    @JsonProperty("signal_strength")
    private double signalStrength;
    
    @JsonProperty("is_sound_cannon")
    private boolean isSoundCannon;
    
    @JsonProperty("sound_cannon_probability")
    private double soundCannonProbability;
    
    @JsonProperty("disabled")
    private boolean disabled;
    
    @JsonProperty("first_detected")
    private long firstDetected;
    
    @JsonProperty("last_detected")
    private long lastDetected;
    
    @JsonProperty("metadata")
    private Map<String, Object> metadata;
    
    /**
     * Default constructor
     */
    public TransmitterModel() {
        this.id = UUID.randomUUID().toString();
        this.firstDetected = Instant.now().getEpochSecond();
        this.lastDetected = this.firstDetected;
        this.metadata = new HashMap<>();
    }
    
    /**
     * Create a transmitter model with specific parameters
     * 
     * @param name Transmitter name
     * @param type Transmitter type
     * @param band Frequency band
     * @param frequency Center frequency in Hz
     * @param signalStrength Signal strength (0.0-1.0)
     * @param isSoundCannon Whether this is a sound cannon
     */
    public TransmitterModel(String name, String type, String band, double frequency, 
                           double signalStrength, boolean isSoundCannon) {
        this();
        this.name = name;
        this.type = type;
        this.band = band;
        this.frequency = frequency;
        this.signalStrength = signalStrength;
        this.isSoundCannon = isSoundCannon;
        
        if (isSoundCannon) {
            this.id = "sound_cannon_" + ((int) frequency) + (int) (Instant.now().getEpochSecond() % 10000);
        } else {
            this.id = band + "_" + ((int) (Math.random() * 10000) + 20000);
        }
    }
    
    /**
     * Create a sound cannon transmitter
     * 
     * @param type Sound cannon type
     * @param frequency Center frequency in Hz
     * @param probability Detection probability
     * @return TransmitterModel representing a sound cannon
     */
    public static TransmitterModel createSoundCannon(String type, double frequency, double probability) {
        TransmitterModel model = new TransmitterModel(
            "Sound Cannon (" + type + ")",
            "sound_cannon",
            "ultrasonic",
            frequency,
            0.9,
            true
        );
        model.setSoundCannonProbability(probability);
        return model;
    }
    
    /**
     * Create an Auracast transmitter
     * 
     * @param band Frequency band
     * @return TransmitterModel representing an Auracast transmitter
     */
    public static TransmitterModel createAuracastTransmitter(String band) {
        return new TransmitterModel(
            "Auracast Transmitter (" + band + ")",
            "auracast",
            band,
            18000 + (Math.random() * 4000),
            0.7 + (Math.random() * 0.3),
            false
        );
    }
    
    // Getters and setters
    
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
    
    public String getBand() {
        return band;
    }
    
    public void setBand(String band) {
        this.band = band;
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
    
    public boolean isSoundCannon() {
        return isSoundCannon;
    }
    
    public void setSoundCannon(boolean soundCannon) {
        isSoundCannon = soundCannon;
    }
    
    public double getSoundCannonProbability() {
        return soundCannonProbability;
    }
    
    public void setSoundCannonProbability(double soundCannonProbability) {
        this.soundCannonProbability = soundCannonProbability;
    }
    
    public boolean isDisabled() {
        return disabled;
    }
    
    public void setDisabled(boolean disabled) {
        this.disabled = disabled;
    }
    
    public long getFirstDetected() {
        return firstDetected;
    }
    
    public void setFirstDetected(long firstDetected) {
        this.firstDetected = firstDetected;
    }
    
    public long getLastDetected() {
        return lastDetected;
    }
    
    public void setLastDetected(long lastDetected) {
        this.lastDetected = lastDetected;
    }
    
    public void updateLastDetected() {
        this.lastDetected = Instant.now().getEpochSecond();
    }
    
    public Map<String, Object> getMetadata() {
        return metadata;
    }
    
    public void setMetadata(Map<String, Object> metadata) {
        this.metadata = metadata;
    }
    
    public void addMetadata(String key, Object value) {
        if (this.metadata == null) {
            this.metadata = new HashMap<>();
        }
        this.metadata.put(key, value);
    }
    
    @Override
    public String toString() {
        return "TransmitterModel{" +
                "id='" + id + '\'' +
                ", name='" + name + '\'' +
                ", type='" + type + '\'' +
                ", band='" + band + '\'' +
                ", frequency=" + frequency +
                ", signalStrength=" + signalStrength +
                ", isSoundCannon=" + isSoundCannon +
                ", disabled=" + disabled +
                '}';
    }
}
package com.auracast.core.models;

import java.time.Instant;
import java.util.UUID;

/**
 * Represents an Auracast transmitter detected in the environment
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
    
    // Details specific to the transmitter type
    private TransmitterDetails details;
    
    public TransmitterModel() {
        this.id = UUID.randomUUID().toString();
        this.detectedAt = Instant.now().getEpochSecond();
        this.simulated = false;
    }
    
    public TransmitterModel(String type, String name, double frequency) {
        this();
        this.type = type;
        this.name = name;
        this.frequency = frequency;
    }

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

    public TransmitterDetails getDetails() {
        return details;
    }

    public void setDetails(TransmitterDetails details) {
        this.details = details;
    }
    
    public static class TransmitterDetails {
        private String classification;
        private double primaryFrequency;
        private String modulationType;
        private double bandwidth;
        
        public String getClassification() {
            return classification;
        }
        
        public void setClassification(String classification) {
            this.classification = classification;
        }
        
        public double getPrimaryFrequency() {
            return primaryFrequency;
        }
        
        public void setPrimaryFrequency(double primaryFrequency) {
            this.primaryFrequency = primaryFrequency;
        }
        
        public String getModulationType() {
            return modulationType;
        }
        
        public void setModulationType(String modulationType) {
            this.modulationType = modulationType;
        }
        
        public double getBandwidth() {
            return bandwidth;
        }
        
        public void setBandwidth(double bandwidth) {
            this.bandwidth = bandwidth;
        }
    }
    
    // Factory method for creating a sound cannon transmitter
    public static TransmitterModel createSoundCannon(String name, double frequency, double confidence) {
        TransmitterModel transmitter = new TransmitterModel("sound_cannon", name, frequency);
        transmitter.setAutoDisable(true);
        transmitter.setConfidence(confidence);
        transmitter.setSignalStrength(0.85);
        transmitter.setDirectionality(0.75);
        
        TransmitterDetails details = new TransmitterDetails();
        details.setClassification("ultrasonic");
        details.setPrimaryFrequency(frequency);
        details.setModulationType("amplitude");
        details.setBandwidth(2000.0);
        transmitter.setDetails(details);
        
        return transmitter;
    }
    
    // Factory method for creating a standard Auracast transmitter
    public static TransmitterModel createStandardAuracast(double frequency) {
        TransmitterModel transmitter = new TransmitterModel("auracast_standard", 
            "Auracast Transmitter (auracast_standard)", frequency);
        transmitter.setAutoDisable(false);
        transmitter.setConfidence(0.92);
        transmitter.setSignalStrength(0.78);
        transmitter.setDirectionality(0.65);
        
        TransmitterDetails details = new TransmitterDetails();
        details.setClassification("standard");
        details.setPrimaryFrequency(frequency);
        details.setModulationType("LC3");
        details.setBandwidth(1000.0);
        transmitter.setDetails(details);
        
        return transmitter;
    }
}
package com.auracast.app.models

import com.google.gson.annotations.SerializedName
import java.util.Date
import java.util.UUID
import kotlin.random.Random

/**
 * Model representing an Auracast transmitter
 * This is the Kotlin version of the shared model across platforms
 * Uses Gson annotations for JSON serialization/deserialization
 */
data class TransmitterModel(
    @SerializedName("id")
    var id: String = UUID.randomUUID().toString(),
    
    @SerializedName("name")
    var name: String = "",
    
    @SerializedName("type")
    var type: String = "",
    
    @SerializedName("band")
    var band: String = "",
    
    @SerializedName("frequency")
    var frequency: Double = 0.0,
    
    @SerializedName("signal_strength")
    var signalStrength: Double = 0.0,
    
    @SerializedName("is_sound_cannon")
    var isSoundCannon: Boolean = false,
    
    @SerializedName("sound_cannon_probability")
    var soundCannonProbability: Double = 0.0,
    
    @SerializedName("disabled")
    var disabled: Boolean = false,
    
    @SerializedName("first_detected")
    var firstDetected: Long = Date().time / 1000,
    
    @SerializedName("last_detected")
    var lastDetected: Long = Date().time / 1000,
    
    @SerializedName("metadata")
    var metadata: MutableMap<String, Any> = mutableMapOf()
) {
    /**
     * Secondary constructor with custom parameters
     */
    constructor(
        name: String,
        type: String,
        band: String,
        frequency: Double,
        signalStrength: Double,
        isSoundCannon: Boolean
    ) : this() {
        this.name = name
        this.type = type
        this.band = band
        this.frequency = frequency
        this.signalStrength = signalStrength
        this.isSoundCannon = isSoundCannon
        
        if (isSoundCannon) {
            this.id = "sound_cannon_${frequency.toInt()}${(Date().time / 1000) % 10000}"
        } else {
            this.id = "${band}_${20000 + Random.nextInt(10000)}"
        }
    }
    
    /**
     * Update the last detected timestamp to now
     */
    fun updateLastDetected() {
        lastDetected = Date().time / 1000
    }
    
    /**
     * Add metadata key-value pair
     */
    fun addMetadata(key: String, value: Any) {
        metadata[key] = value
    }
    
    companion object {
        /**
         * Create a sound cannon transmitter
         *
         * @param type Sound cannon type
         * @param frequency Center frequency in Hz
         * @param probability Detection probability
         * @return TransmitterModel representing a sound cannon
         */
        fun createSoundCannon(type: String, frequency: Double, probability: Double): TransmitterModel {
            val model = TransmitterModel(
                name = "Sound Cannon ($type)",
                type = "sound_cannon",
                band = "ultrasonic",
                frequency = frequency,
                signalStrength = 0.9,
                isSoundCannon = true
            )
            model.soundCannonProbability = probability
            return model
        }
        
        /**
         * Create an Auracast transmitter
         *
         * @param band Frequency band
         * @return TransmitterModel representing an Auracast transmitter
         */
        fun createAuracastTransmitter(band: String): TransmitterModel {
            return TransmitterModel(
                name = "Auracast Transmitter ($band)",
                type = "auracast",
                band = band,
                frequency = 18000 + Random.nextDouble(4000.0),
                signalStrength = 0.7 + Random.nextDouble(0.3),
                isSoundCannon = false
            )
        }
    }
}
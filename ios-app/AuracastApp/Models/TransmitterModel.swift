import Foundation

/**
 * Model representing an Auracast transmitter
 * This is the Swift version of the shared model across platforms
 * Uses Codable for JSON serialization/deserialization
 */
class TransmitterModel: Codable, Identifiable, ObservableObject {
    // MARK: - Properties
    
    @Published var id: String
    @Published var name: String
    @Published var type: String
    @Published var band: String
    @Published var frequency: Double
    @Published var signalStrength: Double
    @Published var isSoundCannon: Bool
    @Published var soundCannonProbability: Double
    @Published var disabled: Bool
    @Published var firstDetected: Int64
    @Published var lastDetected: Int64
    @Published var metadata: [String: AnyHashable]
    
    // MARK: - Coding Keys
    
    enum CodingKeys: String, CodingKey {
        case id
        case name
        case type
        case band
        case frequency
        case signalStrength = "signal_strength"
        case isSoundCannon = "is_sound_cannon"
        case soundCannonProbability = "sound_cannon_probability"
        case disabled
        case firstDetected = "first_detected"
        case lastDetected = "last_detected"
        case metadata
    }
    
    // MARK: - Initialization
    
    /**
     * Default initializer
     */
    init() {
        self.id = UUID().uuidString
        self.name = ""
        self.type = ""
        self.band = ""
        self.frequency = 0.0
        self.signalStrength = 0.0
        self.isSoundCannon = false
        self.soundCannonProbability = 0.0
        self.disabled = false
        self.firstDetected = Int64(Date().timeIntervalSince1970)
        self.lastDetected = self.firstDetected
        self.metadata = [:]
    }
    
    /**
     * Create a transmitter model with specific parameters
     *
     * - Parameters:
     *   - name: Transmitter name
     *   - type: Transmitter type
     *   - band: Frequency band
     *   - frequency: Center frequency in Hz
     *   - signalStrength: Signal strength (0.0-1.0)
     *   - isSoundCannon: Whether this is a sound cannon
     */
    init(name: String, type: String, band: String, frequency: Double, 
         signalStrength: Double, isSoundCannon: Bool) {
        self.id = UUID().uuidString
        self.name = name
        self.type = type
        self.band = band
        self.frequency = frequency
        self.signalStrength = signalStrength
        self.isSoundCannon = isSoundCannon
        self.soundCannonProbability = 0.0
        self.disabled = false
        self.firstDetected = Int64(Date().timeIntervalSince1970)
        self.lastDetected = self.firstDetected
        self.metadata = [:]
        
        if isSoundCannon {
            self.id = "sound_cannon_\(Int(frequency))\(Int(Date().timeIntervalSince1970) % 10000)"
        } else {
            self.id = "\(band)_\(Int.random(in: 20000..<30000))"
        }
    }
    
    /**
     * Decoder initializer
     */
    required init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        
        id = try container.decode(String.self, forKey: .id)
        name = try container.decode(String.self, forKey: .name)
        type = try container.decode(String.self, forKey: .type)
        band = try container.decode(String.self, forKey: .band)
        frequency = try container.decode(Double.self, forKey: .frequency)
        signalStrength = try container.decode(Double.self, forKey: .signalStrength)
        isSoundCannon = try container.decode(Bool.self, forKey: .isSoundCannon)
        soundCannonProbability = try container.decodeIfPresent(Double.self, forKey: .soundCannonProbability) ?? 0.0
        disabled = try container.decodeIfPresent(Bool.self, forKey: .disabled) ?? false
        firstDetected = try container.decode(Int64.self, forKey: .firstDetected)
        lastDetected = try container.decode(Int64.self, forKey: .lastDetected)
        
        if let metadata = try? container.decodeIfPresent([String: AnyHashable].self, forKey: .metadata) {
            self.metadata = metadata
        } else {
            self.metadata = [:]
        }
    }
    
    /**
     * Encoder method
     */
    func encode(to encoder: Encoder) throws {
        var container = encoder.container(keyedBy: CodingKeys.self)
        
        try container.encode(id, forKey: .id)
        try container.encode(name, forKey: .name)
        try container.encode(type, forKey: .type)
        try container.encode(band, forKey: .band)
        try container.encode(frequency, forKey: .frequency)
        try container.encode(signalStrength, forKey: .signalStrength)
        try container.encode(isSoundCannon, forKey: .isSoundCannon)
        try container.encode(soundCannonProbability, forKey: .soundCannonProbability)
        try container.encode(disabled, forKey: .disabled)
        try container.encode(firstDetected, forKey: .firstDetected)
        try container.encode(lastDetected, forKey: .lastDetected)
        try container.encode(metadata, forKey: .metadata)
    }
    
    // MARK: - Factory Methods
    
    /**
     * Create a sound cannon transmitter
     *
     * - Parameters:
     *   - type: Sound cannon type
     *   - frequency: Center frequency in Hz
     *   - probability: Detection probability
     * - Returns: TransmitterModel representing a sound cannon
     */
    static func createSoundCannon(type: String, frequency: Double, probability: Double) -> TransmitterModel {
        let model = TransmitterModel(
            name: "Sound Cannon (\(type))",
            type: "sound_cannon",
            band: "ultrasonic",
            frequency: frequency,
            signalStrength: 0.9,
            isSoundCannon: true
        )
        model.soundCannonProbability = probability
        return model
    }
    
    /**
     * Create an Auracast transmitter
     *
     * - Parameter band: Frequency band
     * - Returns: TransmitterModel representing an Auracast transmitter
     */
    static func createAuracastTransmitter(band: String) -> TransmitterModel {
        return TransmitterModel(
            name: "Auracast Transmitter (\(band))",
            type: "auracast",
            band: band,
            frequency: 18000 + Double.random(in: 0...4000),
            signalStrength: 0.7 + Double.random(in: 0...0.3),
            isSoundCannon: false
        )
    }
    
    // MARK: - Methods
    
    /**
     * Update the last detected timestamp to now
     */
    func updateLastDetected() {
        lastDetected = Int64(Date().timeIntervalSince1970)
    }
    
    /**
     * Add metadata key-value pair
     *
     * - Parameters:
     *   - key: Key
     *   - value: Value
     */
    func addMetadata(key: String, value: AnyHashable) {
        metadata[key] = value
    }
    
    /**
     * String representation
     */
    func description() -> String {
        return "TransmitterModel{" +
               "id='\(id)', " +
               "name='\(name)', " +
               "type='\(type)', " +
               "band='\(band)', " +
               "frequency=\(frequency), " +
               "signalStrength=\(signalStrength), " +
               "isSoundCannon=\(isSoundCannon), " +
               "disabled=\(disabled)" +
               "}"
    }
}
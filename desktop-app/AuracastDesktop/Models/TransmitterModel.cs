using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Runtime.CompilerServices;
using Newtonsoft.Json;

namespace AuracastDesktop.Models
{
    /// <summary>
    /// Represents an Auracast transmitter detected in the environment
    /// </summary>
    public class TransmitterModel : INotifyPropertyChanged
    {
        private string _id;
        private string _name;
        private string _type;
        private double _frequency;
        private double _signalStrength;
        private double _directionality;
        private double _confidence;
        private bool _autoDisable;
        private long _detectedAt;
        private bool _simulated;
        private TransmitterDetails _details;
        private bool _isSelected;

        /// <summary>
        /// Unique identifier for this transmitter
        /// </summary>
        public string Id 
        { 
            get => _id; 
            set { _id = value; OnPropertyChanged(); }
        }

        /// <summary>
        /// Name of the transmitter
        /// </summary>
        public string Name 
        { 
            get => _name; 
            set { _name = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Type of transmitter (e.g., auracast_standard, proprietary_band1, sound_cannon)
        /// </summary>
        public string Type 
        { 
            get => _type; 
            set { _type = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Operating frequency in Hz
        /// </summary>
        public double Frequency 
        { 
            get => _frequency; 
            set { _frequency = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Signal strength (0.0 to 1.0)
        /// </summary>
        public double SignalStrength 
        { 
            get => _signalStrength; 
            set { _signalStrength = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Signal directionality (0.0 to 1.0)
        /// </summary>
        public double Directionality 
        { 
            get => _directionality; 
            set { _directionality = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Detection confidence (0.0 to 1.0)
        /// </summary>
        public double Confidence 
        { 
            get => _confidence; 
            set { _confidence = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Whether to automatically disable this transmitter
        /// </summary>
        public bool AutoDisable 
        { 
            get => _autoDisable; 
            set { _autoDisable = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Unix timestamp when the transmitter was detected
        /// </summary>
        public long DetectedAt 
        { 
            get => _detectedAt; 
            set { _detectedAt = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Whether this is a simulated transmitter
        /// </summary>
        public bool Simulated 
        { 
            get => _simulated; 
            set { _simulated = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Additional details about the transmitter
        /// </summary>
        public TransmitterDetails Details 
        { 
            get => _details; 
            set { _details = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Whether this transmitter is selected in the UI
        /// </summary>
        [JsonIgnore]
        public bool IsSelected 
        { 
            get => _isSelected; 
            set { _isSelected = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Human-readable detected time
        /// </summary>
        [JsonIgnore]
        public string DetectedTime => 
            DateTimeOffset.FromUnixTimeSeconds(DetectedAt).ToLocalTime().ToString("HH:mm:ss");

        /// <summary>
        /// Signal strength as a percentage
        /// </summary>
        [JsonIgnore]
        public int SignalStrengthPercent => (int)(SignalStrength * 100);

        /// <summary>
        /// Confidence as a percentage
        /// </summary>
        [JsonIgnore]
        public int ConfidencePercent => (int)(Confidence * 100);

        /// <summary>
        /// Constructor
        /// </summary>
        public TransmitterModel()
        {
            Id = Guid.NewGuid().ToString();
            DetectedAt = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
            Simulated = false;
            Details = new TransmitterDetails();
        }

        /// <summary>
        /// Constructor with basic properties
        /// </summary>
        public TransmitterModel(string type, string name, double frequency) : this()
        {
            Type = type;
            Name = name;
            Frequency = frequency;
        }

        /// <summary>
        /// Factory method to create a standard Auracast transmitter
        /// </summary>
        public static TransmitterModel CreateStandardAuracast(double frequency)
        {
            TransmitterModel transmitter = new TransmitterModel(
                "auracast_standard",
                "Auracast Transmitter (standard)",
                frequency);
            
            transmitter.AutoDisable = false;
            transmitter.Confidence = 0.92;
            transmitter.SignalStrength = 0.78;
            transmitter.Directionality = 0.65;
            
            transmitter.Details = new TransmitterDetails
            {
                Classification = "standard",
                PrimaryFrequency = frequency,
                ModulationType = "LC3",
                Bandwidth = 1000.0
            };
            
            return transmitter;
        }

        /// <summary>
        /// Factory method to create a sound cannon transmitter
        /// </summary>
        public static TransmitterModel CreateSoundCannon(string name, double frequency, double confidence)
        {
            TransmitterModel transmitter = new TransmitterModel(
                "sound_cannon",
                name,
                frequency);
            
            transmitter.AutoDisable = true;
            transmitter.Confidence = confidence;
            transmitter.SignalStrength = 0.85;
            transmitter.Directionality = 0.75;
            
            transmitter.Details = new TransmitterDetails
            {
                Classification = "ultrasonic",
                PrimaryFrequency = frequency,
                ModulationType = "amplitude",
                Bandwidth = 2000.0
            };
            
            return transmitter;
        }

        public event PropertyChangedEventHandler PropertyChanged;

        protected virtual void OnPropertyChanged([CallerMemberName] string propertyName = null)
        {
            PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(propertyName));
        }
    }

    /// <summary>
    /// Additional details about a transmitter
    /// </summary>
    public class TransmitterDetails : INotifyPropertyChanged
    {
        private string _classification;
        private double _primaryFrequency;
        private string _modulationType;
        private double _bandwidth;

        /// <summary>
        /// Classification of the transmitter (e.g., standard, ultrasonic)
        /// </summary>
        public string Classification 
        { 
            get => _classification; 
            set { _classification = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Primary frequency in Hz
        /// </summary>
        public double PrimaryFrequency 
        { 
            get => _primaryFrequency; 
            set { _primaryFrequency = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Modulation type (e.g., LC3, amplitude)
        /// </summary>
        public string ModulationType 
        { 
            get => _modulationType; 
            set { _modulationType = value; OnPropertyChanged(); } 
        }

        /// <summary>
        /// Bandwidth in Hz
        /// </summary>
        public double Bandwidth 
        { 
            get => _bandwidth; 
            set { _bandwidth = value; OnPropertyChanged(); } 
        }

        public event PropertyChangedEventHandler PropertyChanged;

        protected virtual void OnPropertyChanged([CallerMemberName] string propertyName = null)
        {
            PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(propertyName));
        }
    }
}
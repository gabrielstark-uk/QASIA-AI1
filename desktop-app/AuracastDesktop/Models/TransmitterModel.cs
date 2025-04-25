using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Runtime.CompilerServices;
using System.Text.Json.Serialization;

namespace AuracastDesktop.Models
{
    /// <summary>
    /// Model representing an Auracast transmitter
    /// This is the C# version of the shared model across platforms
    /// Implements INotifyPropertyChanged for WPF data binding
    /// </summary>
    public class TransmitterModel : INotifyPropertyChanged
    {
        private string _id;
        private string _name;
        private string _type;
        private string _band;
        private double _frequency;
        private double _signalStrength;
        private bool _isSoundCannon;
        private double _soundCannonProbability;
        private bool _disabled;
        private long _firstDetected;
        private long _lastDetected;
        private Dictionary<string, object> _metadata;

        /// <summary>
        /// Event raised when a property changes
        /// </summary>
        public event PropertyChangedEventHandler PropertyChanged;

        /// <summary>
        /// Default constructor
        /// </summary>
        public TransmitterModel()
        {
            Id = Guid.NewGuid().ToString();
            FirstDetected = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
            LastDetected = FirstDetected;
            Metadata = new Dictionary<string, object>();
        }

        /// <summary>
        /// Create a transmitter model with specific parameters
        /// </summary>
        /// <param name="name">Transmitter name</param>
        /// <param name="type">Transmitter type</param>
        /// <param name="band">Frequency band</param>
        /// <param name="frequency">Center frequency in Hz</param>
        /// <param name="signalStrength">Signal strength (0.0-1.0)</param>
        /// <param name="isSoundCannon">Whether this is a sound cannon</param>
        public TransmitterModel(string name, string type, string band, double frequency,
                               double signalStrength, bool isSoundCannon)
        {
            FirstDetected = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
            LastDetected = FirstDetected;
            Metadata = new Dictionary<string, object>();
            
            Name = name;
            Type = type;
            Band = band;
            Frequency = frequency;
            SignalStrength = signalStrength;
            IsSoundCannon = isSoundCannon;
            
            if (isSoundCannon)
            {
                Id = $"sound_cannon_{(int)frequency}{(int)(DateTimeOffset.UtcNow.ToUnixTimeSeconds() % 10000)}";
            }
            else
            {
                Id = $"{band}_{(int)(new Random().NextDouble() * 10000) + 20000}";
            }
        }

        /// <summary>
        /// Create a sound cannon transmitter
        /// </summary>
        /// <param name="type">Sound cannon type</param>
        /// <param name="frequency">Center frequency in Hz</param>
        /// <param name="probability">Detection probability</param>
        /// <returns>TransmitterModel representing a sound cannon</returns>
        public static TransmitterModel CreateSoundCannon(string type, double frequency, double probability)
        {
            var model = new TransmitterModel(
                $"Sound Cannon ({type})",
                "sound_cannon",
                "ultrasonic",
                frequency,
                0.9,
                true
            );
            model.SoundCannonProbability = probability;
            return model;
        }

        /// <summary>
        /// Create an Auracast transmitter
        /// </summary>
        /// <param name="band">Frequency band</param>
        /// <returns>TransmitterModel representing an Auracast transmitter</returns>
        public static TransmitterModel CreateAuracastTransmitter(string band)
        {
            var random = new Random();
            return new TransmitterModel(
                $"Auracast Transmitter ({band})",
                "auracast",
                band,
                18000 + (random.NextDouble() * 4000),
                0.7 + (random.NextDouble() * 0.3),
                false
            );
        }

        #region Properties

        /// <summary>
        /// Unique identifier
        /// </summary>
        [JsonPropertyName("id")]
        public string Id
        {
            get => _id;
            set => SetProperty(ref _id, value);
        }

        /// <summary>
        /// Display name
        /// </summary>
        [JsonPropertyName("name")]
        public string Name
        {
            get => _name;
            set => SetProperty(ref _name, value);
        }

        /// <summary>
        /// Transmitter type
        /// </summary>
        [JsonPropertyName("type")]
        public string Type
        {
            get => _type;
            set => SetProperty(ref _type, value);
        }

        /// <summary>
        /// Frequency band
        /// </summary>
        [JsonPropertyName("band")]
        public string Band
        {
            get => _band;
            set => SetProperty(ref _band, value);
        }

        /// <summary>
        /// Center frequency in Hz
        /// </summary>
        [JsonPropertyName("frequency")]
        public double Frequency
        {
            get => _frequency;
            set => SetProperty(ref _frequency, value);
        }

        /// <summary>
        /// Signal strength (0.0-1.0)
        /// </summary>
        [JsonPropertyName("signal_strength")]
        public double SignalStrength
        {
            get => _signalStrength;
            set => SetProperty(ref _signalStrength, value);
        }

        /// <summary>
        /// Whether this is a sound cannon
        /// </summary>
        [JsonPropertyName("is_sound_cannon")]
        public bool IsSoundCannon
        {
            get => _isSoundCannon;
            set => SetProperty(ref _isSoundCannon, value);
        }

        /// <summary>
        /// Sound cannon detection probability
        /// </summary>
        [JsonPropertyName("sound_cannon_probability")]
        public double SoundCannonProbability
        {
            get => _soundCannonProbability;
            set => SetProperty(ref _soundCannonProbability, value);
        }

        /// <summary>
        /// Whether this transmitter is disabled
        /// </summary>
        [JsonPropertyName("disabled")]
        public bool Disabled
        {
            get => _disabled;
            set => SetProperty(ref _disabled, value);
        }

        /// <summary>
        /// Unix timestamp of first detection
        /// </summary>
        [JsonPropertyName("first_detected")]
        public long FirstDetected
        {
            get => _firstDetected;
            set => SetProperty(ref _firstDetected, value);
        }

        /// <summary>
        /// Unix timestamp of last detection
        /// </summary>
        [JsonPropertyName("last_detected")]
        public long LastDetected
        {
            get => _lastDetected;
            set => SetProperty(ref _lastDetected, value);
        }

        /// <summary>
        /// Additional metadata
        /// </summary>
        [JsonPropertyName("metadata")]
        public Dictionary<string, object> Metadata
        {
            get => _metadata;
            set => SetProperty(ref _metadata, value);
        }

        #endregion

        /// <summary>
        /// Update the last detected timestamp to now
        /// </summary>
        public void UpdateLastDetected()
        {
            LastDetected = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
        }

        /// <summary>
        /// Add metadata key-value pair
        /// </summary>
        /// <param name="key">Key</param>
        /// <param name="value">Value</param>
        public void AddMetadata(string key, object value)
        {
            if (Metadata == null)
            {
                Metadata = new Dictionary<string, object>();
            }
            Metadata[key] = value;
            OnPropertyChanged(nameof(Metadata));
        }

        /// <summary>
        /// Set property value and raise PropertyChanged event
        /// </summary>
        /// <typeparam name="T">Property type</typeparam>
        /// <param name="field">Field reference</param>
        /// <param name="value">New value</param>
        /// <param name="propertyName">Property name (auto-detected)</param>
        /// <returns>Whether the property changed</returns>
        protected bool SetProperty<T>(ref T field, T value, [CallerMemberName] string propertyName = null)
        {
            if (EqualityComparer<T>.Default.Equals(field, value))
            {
                return false;
            }
            
            field = value;
            OnPropertyChanged(propertyName);
            return true;
        }

        /// <summary>
        /// Raise the PropertyChanged event
        /// </summary>
        /// <param name="propertyName">Property name</param>
        protected void OnPropertyChanged([CallerMemberName] string propertyName = null)
        {
            PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(propertyName));
        }

        /// <summary>
        /// String representation
        /// </summary>
        /// <returns>String representation</returns>
        public override string ToString()
        {
            return $"TransmitterModel{{" +
                   $"id='{Id}', " +
                   $"name='{Name}', " +
                   $"type='{Type}', " +
                   $"band='{Band}', " +
                   $"frequency={Frequency}, " +
                   $"signalStrength={SignalStrength}, " +
                   $"isSoundCannon={IsSoundCannon}, " +
                   $"disabled={Disabled}" +
                   $"}}";
        }
    }
}
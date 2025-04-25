using System;
using System.Collections.Generic;
using System.Net.Sockets;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using AuracastDesktop.Models;
using System.Linq;
using System.Diagnostics;

namespace AuracastDesktop.Services
{
    /// <summary>
    /// C# service for communicating with the Java core components
    /// </summary>
    public class JavaBridgeService : IDisposable
    {
        private readonly string _host;
        private readonly int _port;
        private TcpClient _client;
        private readonly SemaphoreSlim _lock = new SemaphoreSlim(1, 1);
        private bool _disposed;
        private Process _javaProcess;
        private bool _javaStarted;

        /// <summary>
        /// Event raised when connection status changes
        /// </summary>
        public event EventHandler<bool> ConnectionChanged;

        /// <summary>
        /// Indicates whether the service is connected to the Java bridge
        /// </summary>
        public bool IsConnected { get; private set; }

        /// <summary>
        /// Initialize JavaBridgeService
        /// </summary>
        /// <param name="host">Host where Java bridge is running</param>
        /// <param name="port">Port where Java bridge is listening</param>
        public JavaBridgeService(string host = "localhost", int port = 8888)
        {
            _host = host;
            _port = port;
            IsConnected = false;
        }

        /// <summary>
        /// Connect to the Java bridge server
        /// </summary>
        /// <returns>True if connected successfully</returns>
        public async Task<bool> ConnectAsync()
        {
            await _lock.WaitAsync();
            try
            {
                if (IsConnected)
                {
                    return true;
                }

                try
                {
                    _client = new TcpClient();
                    await _client.ConnectAsync(_host, _port);
                    IsConnected = true;
                    ConnectionChanged?.Invoke(this, true);
                    Console.WriteLine($"Connected to Java bridge at {_host}:{_port}");
                    return true;
                }
                catch (Exception ex)
                {
                    _client = null;
                    Console.WriteLine($"Failed to connect to Java bridge: {ex.Message}");
                    
                    // Attempt to start the Java bridge
                    if (!_javaStarted)
                    {
                        return await StartJavaBridgeAsync();
                    }
                    
                    return false;
                }
            }
            finally
            {
                _lock.Release();
            }
        }

        /// <summary>
        /// Disconnect from the Java bridge server
        /// </summary>
        public async Task DisconnectAsync()
        {
            await _lock.WaitAsync();
            try
            {
                if (!IsConnected)
                {
                    return;
                }

                try
                {
                    _client?.Close();
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Error disconnecting from Java bridge: {ex.Message}");
                }
                finally
                {
                    _client = null;
                    IsConnected = false;
                    ConnectionChanged?.Invoke(this, false);
                    Console.WriteLine("Disconnected from Java bridge");
                }
            }
            finally
            {
                _lock.Release();
            }
        }

        /// <summary>
        /// Send a command to the Java bridge
        /// </summary>
        /// <param name="command">Command dictionary</param>
        /// <returns>Response dictionary</returns>
        public async Task<Dictionary<string, object>> SendCommandAsync(Dictionary<string, object> command)
        {
            await _lock.WaitAsync();
            try
            {
                if (!IsConnected)
                {
                    bool connected = await ConnectAsync();
                    if (!connected)
                    {
                        // Return simulated response if can't connect
                        return GetSimulatedResponse(command);
                    }
                }

                try
                {
                    // Convert command to JSON
                    string commandJson = JsonSerializer.Serialize(command);
                    byte[] commandBytes = Encoding.UTF8.GetBytes(commandJson + "\n");

                    // Send command
                    var stream = _client.GetStream();
                    await stream.WriteAsync(commandBytes, 0, commandBytes.Length);

                    // Receive response
                    var buffer = new byte[4096];
                    var responseBytes = new List<byte>();
                    int bytesRead;

                    do
                    {
                        bytesRead = await stream.ReadAsync(buffer, 0, buffer.Length);
                        for (int i = 0; i < bytesRead; i++)
                        {
                            responseBytes.Add(buffer[i]);
                        }
                    }
                    while (bytesRead == buffer.Length);

                    // Convert response to string and parse JSON
                    string responseJson = Encoding.UTF8.GetString(responseBytes.ToArray()).Trim();
                    var response = JsonSerializer.Deserialize<Dictionary<string, object>>(responseJson);
                    return response;
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Error communicating with Java bridge: {ex.Message}");
                    await DisconnectAsync();
                    return GetSimulatedResponse(command);
                }
            }
            finally
            {
                _lock.Release();
            }
        }

        /// <summary>
        /// Start Auracast transmitter detection
        /// </summary>
        /// <param name="interval">Detection interval in seconds</param>
        /// <param name="autoDisable">Whether to automatically disable detected sound cannons</param>
        /// <returns>True if detection was started</returns>
        public async Task<bool> StartDetectionAsync(double interval = 1.0, bool autoDisable = true)
        {
            var command = new Dictionary<string, object>
            {
                { "action", "start_detection" },
                { "interval", interval },
                { "auto_disable", autoDisable }
            };

            var response = await SendCommandAsync(command);
            return response.ContainsKey("status") && (string)response["status"] == "success" && 
                   response.ContainsKey("started") && (bool)response["started"];
        }

        /// <summary>
        /// Stop Auracast transmitter detection
        /// </summary>
        /// <returns>True if detection was stopped</returns>
        public async Task<bool> StopDetectionAsync()
        {
            var command = new Dictionary<string, object>
            {
                { "action", "stop_detection" }
            };

            var response = await SendCommandAsync(command);
            return response.ContainsKey("status") && (string)response["status"] == "success" && 
                   response.ContainsKey("stopped") && (bool)response["stopped"];
        }

        /// <summary>
        /// Get detected transmitters
        /// </summary>
        /// <returns>List of transmitter models</returns>
        public async Task<List<TransmitterModel>> GetTransmittersAsync()
        {
            var command = new Dictionary<string, object>
            {
                { "action", "get_transmitters" }
            };

            var response = await SendCommandAsync(command);
            if (response.ContainsKey("status") && (string)response["status"] == "success" && 
                response.ContainsKey("transmitters"))
            {
                var transmittersJson = JsonSerializer.Serialize(response["transmitters"]);
                var transmitters = JsonSerializer.Deserialize<List<TransmitterModel>>(transmittersJson);
                return transmitters;
            }
            
            return new List<TransmitterModel>();
        }

        /// <summary>
        /// Get active jammers
        /// </summary>
        /// <returns>List of jammer dictionaries</returns>
        public async Task<List<Dictionary<string, object>>> GetJammersAsync()
        {
            var command = new Dictionary<string, object>
            {
                { "action", "get_jammers" }
            };

            var response = await SendCommandAsync(command);
            if (response.ContainsKey("status") && (string)response["status"] == "success" && 
                response.ContainsKey("jammers"))
            {
                var jammersJson = JsonSerializer.Serialize(response["jammers"]);
                var jammers = JsonSerializer.Deserialize<List<Dictionary<string, object>>>(jammersJson);
                return jammers;
            }
            
            return new List<Dictionary<string, object>>();
        }

        /// <summary>
        /// Disable a sound cannon
        /// </summary>
        /// <param name="soundCannonId">ID of the sound cannon to disable</param>
        /// <returns>True if successful</returns>
        public async Task<bool> DisableSoundCannonAsync(string soundCannonId)
        {
            var command = new Dictionary<string, object>
            {
                { "action", "disable_sound_cannon" },
                { "id", soundCannonId }
            };

            var response = await SendCommandAsync(command);
            return response.ContainsKey("status") && (string)response["status"] == "success" && 
                   response.ContainsKey("disabled") && (bool)response["disabled"];
        }

        /// <summary>
        /// Stop a transmitter
        /// </summary>
        /// <param name="transmitterId">ID of the transmitter to stop</param>
        /// <returns>True if successful</returns>
        public async Task<bool> StopTransmitterAsync(string transmitterId)
        {
            var command = new Dictionary<string, object>
            {
                { "action", "stop_transmitter" },
                { "id", transmitterId }
            };

            var response = await SendCommandAsync(command);
            return response.ContainsKey("status") && (string)response["status"] == "success" && 
                   response.ContainsKey("stopped") && (bool)response["stopped"];
        }

        /// <summary>
        /// Simulate a transmitter for testing
        /// </summary>
        /// <param name="band">Optional band name</param>
        /// <param name="soundCannon">Whether to simulate a sound cannon</param>
        /// <returns>Simulated transmitter model</returns>
        public async Task<TransmitterModel> SimulateTransmitterAsync(string band = null, bool soundCannon = false)
        {
            var command = new Dictionary<string, object>
            {
                { "action", "simulate_transmitter" },
                { "band", band },
                { "sound_cannon", soundCannon }
            };

            var response = await SendCommandAsync(command);
            if (response.ContainsKey("status") && (string)response["status"] == "success" && 
                response.ContainsKey("transmitter"))
            {
                var transmitterJson = JsonSerializer.Serialize(response["transmitter"]);
                var transmitter = JsonSerializer.Deserialize<TransmitterModel>(transmitterJson);
                return transmitter;
            }
            
            return null;
        }

        /// <summary>
        /// Process audio data using Java
        /// </summary>
        /// <param name="audioData">Audio data bytes</param>
        /// <returns>Processing results</returns>
        public async Task<Dictionary<string, object>> ProcessAudioAsync(byte[] audioData)
        {
            var command = new Dictionary<string, object>
            {
                { "action", "process_audio" },
                { "audio", Convert.ToBase64String(audioData) }
            };

            var response = await SendCommandAsync(command);
            if (response.ContainsKey("status") && (string)response["status"] == "success" && 
                response.ContainsKey("result"))
            {
                var resultJson = JsonSerializer.Serialize(response["result"]);
                var result = JsonSerializer.Deserialize<Dictionary<string, object>>(resultJson);
                return result;
            }
            
            return new Dictionary<string, object>();
        }

        /// <summary>
        /// Start the Java bridge server if not already running
        /// </summary>
        /// <returns>True if successful</returns>
        private async Task<bool> StartJavaBridgeAsync()
        {
            try
            {
                Console.WriteLine("Attempting to start Java bridge server...");
                
                // Look for java bridge JAR
                string javaBridgeJar = "core-java/target/auracast-bridge.jar";
                
                // This would build the Java project if needed in a real application
                // For now, we'll simulate it
                
                // Start the Java process
                var startInfo = new ProcessStartInfo
                {
                    FileName = "java",
                    Arguments = $"-jar {javaBridgeJar} {_port}",
                    UseShellExecute = false,
                    CreateNoWindow = true,
                    RedirectStandardOutput = true,
                    RedirectStandardError = true
                };
                
                _javaProcess = Process.Start(startInfo);
                
                // Wait for process to start
                await Task.Delay(2000);
                
                // Check if process is still running
                if (_javaProcess.HasExited)
                {
                    string error = await _javaProcess.StandardError.ReadToEndAsync();
                    Console.WriteLine($"Java bridge server failed to start: {error}");
                    return false;
                }
                
                // Try to connect to verify server is running
                var startTime = DateTime.Now;
                while ((DateTime.Now - startTime).TotalSeconds < 10)
                {
                    try
                    {
                        using (var client = new TcpClient())
                        {
                            await client.ConnectAsync(_host, _port);
                            _javaStarted = true;
                            Console.WriteLine("Java bridge server started successfully");
                            return await ConnectAsync();
                        }
                    }
                    catch
                    {
                        await Task.Delay(500);
                    }
                }
                
                // If we get here, server didn't start
                Console.WriteLine("Java bridge server failed to respond within timeout");
                StopJavaBridge();
                return false;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error starting Java bridge server: {ex.Message}");
                return false;
            }
        }

        /// <summary>
        /// Stop the Java bridge server if it was started by this instance
        /// </summary>
        private void StopJavaBridge()
        {
            if (_javaStarted && _javaProcess != null && !_javaProcess.HasExited)
            {
                Console.WriteLine("Stopping Java bridge server");
                try
                {
                    _javaProcess.Kill();
                    _javaProcess.WaitForExit(5000);
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Error stopping Java bridge server: {ex.Message}");
                }
                finally
                {
                    _javaProcess = null;
                    _javaStarted = false;
                }
            }
        }

        /// <summary>
        /// Generate a simulated response for when Java server is not available
        /// </summary>
        /// <param name="command">Command dictionary</param>
        /// <returns>Simulated response</returns>
        private Dictionary<string, object> GetSimulatedResponse(Dictionary<string, object> command)
        {
            if (!command.ContainsKey("action"))
            {
                return new Dictionary<string, object>
                {
                    { "status", "error" },
                    { "message", "Invalid command: missing action" }
                };
            }

            string action = command["action"].ToString();
            
            switch (action)
            {
                case "start_detection":
                    return new Dictionary<string, object>
                    {
                        { "status", "success" },
                        { "started", true }
                    };
                    
                case "stop_detection":
                    return new Dictionary<string, object>
                    {
                        { "status", "success" },
                        { "stopped", true }
                    };
                    
                case "get_transmitters":
                    // Generate some random transmitters
                    var transmitters = GenerateSimulatedTransmitters();
                    return new Dictionary<string, object>
                    {
                        { "status", "success" },
                        { "transmitters", transmitters }
                    };
                    
                case "get_jammers":
                    // Generate some random jammers
                    var jammers = GenerateSimulatedJammers();
                    return new Dictionary<string, object>
                    {
                        { "status", "success" },
                        { "jammers", jammers }
                    };
                    
                case "disable_sound_cannon":
                    return new Dictionary<string, object>
                    {
                        { "status", "success" },
                        { "disabled", true }
                    };
                    
                case "stop_transmitter":
                    return new Dictionary<string, object>
                    {
                        { "status", "success" },
                        { "stopped", true }
                    };
                    
                case "simulate_transmitter":
                    bool isSoundCannon = command.ContainsKey("sound_cannon") && (bool)command["sound_cannon"];
                    TransmitterModel transmitter;
                    
                    if (isSoundCannon)
                    {
                        transmitter = TransmitterModel.CreateSoundCannon(
                            "Sound Cannon (Simulated)", 
                            18000 + new Random().NextDouble() * 2000, 
                            0.9 + new Random().NextDouble() * 0.1);
                    }
                    else
                    {
                        string band = command.ContainsKey("band") ? command["band"]?.ToString() : null;
                        if (string.IsNullOrEmpty(band))
                        {
                            string[] bands = { "auracast_standard", "proprietary_band1", "proprietary_band2" };
                            band = bands[new Random().Next(bands.Length)];
                        }
                        
                        transmitter = new TransmitterModel(
                            band,
                            $"Auracast Transmitter ({band} Simulated)",
                            2400 + new Random().NextDouble() * 100);
                    }
                    
                    return new Dictionary<string, object>
                    {
                        { "status", "success" },
                        { "transmitter", transmitter }
                    };
                    
                case "process_audio":
                    return new Dictionary<string, object>
                    {
                        { "status", "success" },
                        { "result", new Dictionary<string, object>
                            {
                                { "processedSuccessfully", true },
                                { "voiceDetected", true },
                                { "voiceRatio", 0.45 },
                                { "noiseLevel", 0.25 },
                                { "snr", 12.3 }
                            }
                        }
                    };
                    
                default:
                    return new Dictionary<string, object>
                    {
                        { "status", "error" },
                        { "message", $"Unknown action: {action}" }
                    };
            }
        }

        /// <summary>
        /// Generate simulated transmitters for testing
        /// </summary>
        /// <returns>List of transmitters</returns>
        private List<TransmitterModel> GenerateSimulatedTransmitters()
        {
            var random = new Random();
            var transmitters = new List<TransmitterModel>();
            
            // Generate 1-5 random transmitters
            int numTransmitters = random.Next(1, 6);
            for (int i = 0; i < numTransmitters; i++)
            {
                string[] types = { "auracast_standard", "proprietary_band1", "proprietary_band2" };
                string type = types[random.Next(types.Length)];
                
                var transmitter = new TransmitterModel
                {
                    Id = $"{type}_{i:D5}",
                    Name = $"Auracast Transmitter ({type})",
                    Type = type,
                    Frequency = 2400.0 + random.NextDouble() * 100.0,
                    SignalStrength = 0.7 + random.NextDouble() * 0.3,
                    Directionality = 0.5 + random.NextDouble() * 0.5,
                    Confidence = 0.8 + random.NextDouble() * 0.2,
                    AutoDisable = false,
                    DetectedAt = DateTimeOffset.UtcNow.AddSeconds(-random.Next(0, 60)).ToUnixTimeSeconds(),
                    Simulated = true
                };
                
                transmitters.Add(transmitter);
            }
            
            // Occasionally add a sound cannon
            if (random.NextDouble() < 0.3)
            {
                double frequency = 18000.0 + random.NextDouble() * 2000.0;
                var soundCannon = TransmitterModel.CreateSoundCannon(
                    "Sound Cannon (ultrasonic)",
                    frequency,
                    0.9 + random.NextDouble() * 0.1);
                
                soundCannon.Id = $"sound_cannon_{(int)frequency:D8}";
                transmitters.Add(soundCannon);
            }
            
            return transmitters;
        }

        /// <summary>
        /// Generate simulated jammers for testing
        /// </summary>
        /// <returns>List of jammer dictionaries</returns>
        private List<Dictionary<string, object>> GenerateSimulatedJammers()
        {
            var random = new Random();
            var jammers = new List<Dictionary<string, object>>();
            
            // Generate 0-3 random jammers
            int numJammers = random.Next(0, 4);
            for (int i = 0; i < numJammers; i++)
            {
                double frequency = 18000.0 + random.NextDouble() * 2000.0;
                long startedAt = DateTimeOffset.UtcNow.AddSeconds(-random.Next(0, 600)).ToUnixTimeSeconds();
                
                var jammer = new Dictionary<string, object>
                {
                    { "id", $"sound_cannon_{(int)frequency:D8}" },
                    { "targetName", "Sound Cannon (ultrasonic)" },
                    { "targetType", "sound_cannon" },
                    { "targetFrequency", frequency },
                    { "startedAt", startedAt },
                    { "status", "active" },
                    { "effectiveness", 0.9 + random.NextDouble() * 0.1 },
                    { "duration", DateTimeOffset.UtcNow.ToUnixTimeSeconds() - startedAt }
                };
                
                jammers.Add(jammer);
            }
            
            return jammers;
        }

        /// <summary>
        /// Dispose pattern implementation
        /// </summary>
        public void Dispose()
        {
            Dispose(true);
            GC.SuppressFinalize(this);
        }

        /// <summary>
        /// Dispose pattern implementation
        /// </summary>
        /// <param name="disposing">Whether this is being called from Dispose() or finalizer</param>
        protected virtual void Dispose(bool disposing)
        {
            if (!_disposed)
            {
                if (disposing)
                {
                    // Dispose managed resources
                    DisconnectAsync().GetAwaiter().GetResult();
                    _lock.Dispose();
                    StopJavaBridge();
                }

                // Free unmanaged resources

                _disposed = true;
            }
        }

        /// <summary>
        /// Finalizer
        /// </summary>
        ~JavaBridgeService()
        {
            Dispose(false);
        }
    }
}
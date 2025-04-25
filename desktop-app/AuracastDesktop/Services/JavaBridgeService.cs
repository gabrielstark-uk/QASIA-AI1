using System;
using System.Collections.Generic;
using System.Net.Sockets;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using AuracastDesktop.Models;
using Microsoft.Extensions.Logging;

namespace AuracastDesktop.Services
{
    /// <summary>
    /// Service for communicating with the Java core components
    /// This service provides a bridge between C# and Java using socket communication
    /// </summary>
    public class JavaBridgeService : IDisposable
    {
        private readonly ILogger<JavaBridgeService> _logger;
        private readonly string _host;
        private readonly int _port;
        private TcpClient _client;
        private NetworkStream _stream;
        private readonly SemaphoreSlim _semaphore = new SemaphoreSlim(1, 1);
        private bool _isConnected;
        private CancellationTokenSource _reconnectCts;
        
        /// <summary>
        /// Event raised when the connection status changes
        /// </summary>
        public event EventHandler<bool> ConnectionStatusChanged;
        
        /// <summary>
        /// Create a new JavaBridgeService
        /// </summary>
        /// <param name="logger">Logger</param>
        /// <param name="host">Host where Java bridge is running</param>
        /// <param name="port">Port on which Java bridge is listening</param>
        public JavaBridgeService(ILogger<JavaBridgeService> logger, string host = "localhost", int port = 8765)
        {
            _logger = logger;
            _host = host;
            _port = port;
            _reconnectCts = new CancellationTokenSource();
        }
        
        /// <summary>
        /// Initialize the bridge
        /// </summary>
        /// <returns>Task representing the asynchronous operation</returns>
        public async Task InitializeAsync()
        {
            try
            {
                await ConnectAsync();
                
                // Start automatic reconnection
                _ = Task.Run(ReconnectLoopAsync);
                
                _logger.LogInformation("Java bridge initialized");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to initialize Java bridge");
                throw;
            }
        }
        
        /// <summary>
        /// Connect to the Java bridge
        /// </summary>
        /// <returns>Task representing the asynchronous operation</returns>
        private async Task ConnectAsync()
        {
            await _semaphore.WaitAsync();
            try
            {
                if (_isConnected)
                {
                    return;
                }
                
                _client = new TcpClient();
                await _client.ConnectAsync(_host, _port);
                _stream = _client.GetStream();
                _isConnected = true;
                
                _logger.LogInformation("Connected to Java bridge at {Host}:{Port}", _host, _port);
                ConnectionStatusChanged?.Invoke(this, true);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to connect to Java bridge at {Host}:{Port}", _host, _port);
                _isConnected = false;
                ConnectionStatusChanged?.Invoke(this, false);
                throw;
            }
            finally
            {
                _semaphore.Release();
            }
        }
        
        /// <summary>
        /// Automatic reconnection loop
        /// </summary>
        /// <returns>Task representing the asynchronous operation</returns>
        private async Task ReconnectLoopAsync()
        {
            while (!_reconnectCts.IsCancellationRequested)
            {
                if (!_isConnected)
                {
                    try
                    {
                        await ConnectAsync();
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "Reconnection attempt failed");
                    }
                }
                
                await Task.Delay(5000, _reconnectCts.Token);
            }
        }
        
        /// <summary>
        /// Send a command to the Java bridge
        /// </summary>
        /// <typeparam name="T">Response type</typeparam>
        /// <param name="command">Command to send</param>
        /// <param name="data">Command data</param>
        /// <returns>Response from Java bridge</returns>
        public async Task<T> SendCommandAsync<T>(string command, object data = null)
        {
            await _semaphore.WaitAsync();
            try
            {
                if (!_isConnected)
                {
                    await ConnectAsync();
                }
                
                // Create command object
                var cmdObj = new
                {
                    command,
                    data = data ?? new { }
                };
                
                // Serialize command
                string cmdJson = JsonSerializer.Serialize(cmdObj);
                byte[] cmdBytes = Encoding.UTF8.GetBytes(cmdJson + "\n");
                
                // Send command
                await _stream.WriteAsync(cmdBytes, 0, cmdBytes.Length);
                
                // Receive response
                var responseBytes = new List<byte>();
                var buffer = new byte[4096];
                int bytesRead;
                
                do
                {
                    bytesRead = await _stream.ReadAsync(buffer, 0, buffer.Length);
                    
                    for (int i = 0; i < bytesRead; i++)
                    {
                        responseBytes.Add(buffer[i]);
                        
                        // Stop when newline is reached
                        if (buffer[i] == '\n')
                        {
                            bytesRead = 0;
                            break;
                        }
                    }
                } while (bytesRead > 0);
                
                // Parse response
                string responseJson = Encoding.UTF8.GetString(responseBytes.ToArray()).Trim();
                var response = JsonSerializer.Deserialize<Dictionary<string, JsonElement>>(responseJson);
                
                // Check for error
                if (response.ContainsKey("error"))
                {
                    string errorMessage = response["error"].GetString();
                    _logger.LogError("Error from Java bridge: {Error}", errorMessage);
                    throw new Exception($"Java bridge error: {errorMessage}");
                }
                
                // Extract result based on expected type
                if (typeof(T) == typeof(List<TransmitterModel>) && response.ContainsKey("transmitters"))
                {
                    return JsonSerializer.Deserialize<T>(response["transmitters"].GetRawText());
                }
                else if (typeof(T) == typeof(List<object>) && response.ContainsKey("jammers"))
                {
                    return JsonSerializer.Deserialize<T>(response["jammers"].GetRawText());
                }
                else if (typeof(T) == typeof(bool) && response.ContainsKey("success"))
                {
                    bool success = response["success"].GetBoolean();
                    return (T)(object)success;
                }
                else if (typeof(T) == typeof(TransmitterModel) && response.ContainsKey("transmitter"))
                {
                    return JsonSerializer.Deserialize<T>(response["transmitter"].GetRawText());
                }
                else if (typeof(T) == typeof(Dictionary<string, object>) && response.ContainsKey("result"))
                {
                    return JsonSerializer.Deserialize<T>(response["result"].GetRawText());
                }
                else
                {
                    // Default deserialization
                    return JsonSerializer.Deserialize<T>(responseJson);
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error sending command {Command} to Java bridge", command);
                _isConnected = false;
                ConnectionStatusChanged?.Invoke(this, false);
                throw;
            }
            finally
            {
                _semaphore.Release();
            }
        }
        
        #region API Methods
        
        /// <summary>
        /// Get all detected transmitters
        /// </summary>
        /// <returns>List of transmitters</returns>
        public Task<List<TransmitterModel>> GetTransmittersAsync()
        {
            return SendCommandAsync<List<TransmitterModel>>("get_transmitters");
        }
        
        /// <summary>
        /// Get all active jammers
        /// </summary>
        /// <returns>List of jammers</returns>
        public Task<List<object>> GetJammersAsync()
        {
            return SendCommandAsync<List<object>>("get_jammers");
        }
        
        /// <summary>
        /// Start Auracast transmitter detection
        /// </summary>
        /// <param name="interval">Detection interval in seconds</param>
        /// <param name="autoDisable">Whether to auto-disable sound cannons</param>
        /// <returns>Success status</returns>
        public Task<bool> StartDetectionAsync(double interval = 1.0, bool autoDisable = true)
        {
            return SendCommandAsync<bool>("start_detection", new
            {
                interval,
                auto_disable = autoDisable
            });
        }
        
        /// <summary>
        /// Stop Auracast transmitter detection
        /// </summary>
        /// <returns>Success status</returns>
        public Task<bool> StopDetectionAsync()
        {
            return SendCommandAsync<bool>("stop_detection");
        }
        
        /// <summary>
        /// Disable a sound cannon
        /// </summary>
        /// <param name="soundCannonId">ID of the sound cannon to disable</param>
        /// <returns>Success status</returns>
        public Task<bool> DisableSoundCannonAsync(string soundCannonId)
        {
            return SendCommandAsync<bool>("disable_sound_cannon", new
            {
                sound_cannon_id = soundCannonId
            });
        }
        
        /// <summary>
        /// Stop a transmitter
        /// </summary>
        /// <param name="transmitterId">ID of the transmitter to stop</param>
        /// <returns>Success status</returns>
        public Task<bool> StopTransmitterAsync(string transmitterId)
        {
            return SendCommandAsync<bool>("stop_transmitter", new
            {
                transmitter_id = transmitterId
            });
        }
        
        /// <summary>
        /// Simulate a transmitter
        /// </summary>
        /// <param name="band">Optional band name</param>
        /// <param name="soundCannon">Whether to simulate a sound cannon</param>
        /// <returns>Simulated transmitter</returns>
        public Task<TransmitterModel> SimulateTransmitterAsync(string band = null, bool soundCannon = false)
        {
            return SendCommandAsync<TransmitterModel>("simulate_transmitter", new
            {
                band,
                sound_cannon = soundCannon
            });
        }
        
        /// <summary>
        /// Process audio data
        /// </summary>
        /// <param name="audioData">Audio data to process</param>
        /// <returns>Processing results</returns>
        public Task<Dictionary<string, object>> ProcessAudioAsync(byte[] audioData)
        {
            return SendCommandAsync<Dictionary<string, object>>("process_audio", new
            {
                audio_data = Convert.ToBase64String(audioData)
            });
        }
        
        #endregion
        
        /// <summary>
        /// Dispose of resources
        /// </summary>
        public void Dispose()
        {
            _reconnectCts?.Cancel();
            _reconnectCts?.Dispose();
            _stream?.Dispose();
            _client?.Dispose();
            _semaphore?.Dispose();
        }
    }
}
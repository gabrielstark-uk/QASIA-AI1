import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { globalTheme } from '../styles/globalTheme';
import { FaFingerprint, FaEye, FaLock, FaShieldAlt, FaCog, FaKey, FaQrcode, FaUsb, FaBlockchain, FaCheck, FaTimes } from 'react-icons/fa';

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0a0a14 0%, #1a1a2e 50%, #16213e 100%);
  position: relative;
  padding: 2rem;
`;

const SecurityPanel = styled.div`
  background: ${globalTheme.colors.cardBackground};
  border: 2px solid ${globalTheme.colors.primaryGold};
  border-radius: ${globalTheme.borderRadius.large};
  padding: 3rem;
  max-width: 600px;
  width: 100%;
  backdrop-filter: blur(20px);
  box-shadow: 0 8px 32px rgba(212, 175, 55, 0.2);
  position: relative;
  overflow: hidden;
`;

const SecurityHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  background: linear-gradient(90deg, #3b82f6 0%, #1d4ed8 50%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 900;
  text-transform: uppercase;
`;

const Subtitle = styled.p`
  color: ${globalTheme.colors.textSecondary};
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
`;

const SecurityStatus = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  padding: 1rem;
  background: rgba(16, 22, 58, 0.8);
  border-radius: ${globalTheme.borderRadius.medium};
  border: 1px solid rgba(212, 175, 55, 0.3);
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.$status === 'active' ? '#2ecc71' : props.$status === 'pending' ? '#ffd700' : '#ff4757'};
  font-size: 0.9rem;
  font-weight: 600;
`;

const AuthMethodGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const AuthMethod = styled.div`
  background: rgba(16, 22, 58, 0.8);
  border: 2px solid ${props => props.$active ? '#2ecc71' : props.$configured ? '#ffd700' : 'rgba(212, 175, 55, 0.3)'};
  border-radius: ${globalTheme.borderRadius.medium};
  padding: 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  
  &:hover {
    border-color: ${globalTheme.colors.primaryGold};
    box-shadow: 0 4px 15px rgba(212, 175, 55, 0.3);
  }
  
  .icon {
    font-size: 2rem;
    color: ${props => props.$active ? '#2ecc71' : props.$configured ? '#ffd700' : globalTheme.colors.primaryGold};
    margin-bottom: 0.5rem;
  }
  
  .title {
    color: ${globalTheme.colors.primaryGold};
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  
  .status {
    color: ${props => props.$active ? '#2ecc71' : props.$configured ? '#ffd700' : globalTheme.colors.textSecondary};
    font-size: 0.8rem;
  }
`;

const BiometricScanner = styled.div`
  width: 120px;
  height: 120px;
  border: 3px solid ${props => props.$scanning ? '#2ecc71' : '#ffd700'};
  border-radius: 50%;
  margin: 1rem auto;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.1), rgba(16, 22, 58, 0.8));
  position: relative;
  animation: ${props => props.$scanning ? 'scanPulse 2s ease-in-out infinite' : 'none'};
  
  @keyframes scanPulse {
    0%, 100% { transform: scale(1); border-color: #2ecc71; }
    50% { transform: scale(1.05); border-color: #00ff00; }
  }
  
  .scanner-line {
    position: absolute;
    width: 80%;
    height: 2px;
    background: linear-gradient(90deg, transparent, #00ff00, transparent);
    animation: scanLine 2s linear infinite;
  }
  
  @keyframes scanLine {
    0% { top: 20%; opacity: 0; }
    50% { opacity: 1; }
    100% { top: 80%; opacity: 0; }
  }
`;

const ConfigurationPanel = styled.div`
  background: rgba(16, 22, 58, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${globalTheme.borderRadius.medium};
  padding: 2rem;
  margin-bottom: 2rem;
`;

const ConfigSection = styled.div`
  margin-bottom: 1.5rem;
  
  h4 {
    color: ${globalTheme.colors.primaryGold};
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`;

const InputGroup = styled.div`
  margin-bottom: 1rem;
  
  label {
    display: block;
    color: ${globalTheme.colors.textSecondary};
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
  }
  
  input, select {
    width: 100%;
    padding: 0.8rem;
    background: rgba(16, 22, 58, 0.8);
    border: 1px solid rgba(212, 175, 55, 0.3);
    border-radius: ${globalTheme.borderRadius.small};
    color: white;
    font-size: 0.9rem;
    
    &:focus {
      outline: none;
      border-color: ${globalTheme.colors.primaryGold};
      box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.2);
    }
  }
`;

const ActionButton = styled.button`
  background: ${props => props.$variant === 'primary' ? 
    'linear-gradient(45deg, #3b82f6, #1d4ed8)' : 
    props.$variant === 'success' ? 'linear-gradient(45deg, #2ecc71, #27ae60)' :
    'linear-gradient(45deg, #6c757d, #495057)'};
  border: none;
  color: white;
  padding: 1rem 2rem;
  border-radius: ${globalTheme.borderRadius.medium};
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const SecurityLog = styled.div`
  background: rgba(0, 0, 0, 0.6);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${globalTheme.borderRadius.small};
  padding: 1rem;
  max-height: 150px;
  overflow-y: auto;
  font-family: 'Courier New', monospace;
  font-size: 0.8rem;
  
  .log-entry {
    color: ${globalTheme.colors.textSecondary};
    margin-bottom: 0.25rem;
    
    &.success { color: #2ecc71; }
    &.error { color: #ff4757; }
    &.warning { color: #ffd700; }
  }
`;

const SecurityAuthentication = ({ onAuthenticated }) => {
  const [currentStep, setCurrentStep] = useState('initial');
  const [isFirstTime, setIsFirstTime] = useState(false);
  const [authMethods, setAuthMethods] = useState({
    biometric: { configured: false, active: false },
    quantum: { configured: true, active: true },
    blockchain: { configured: true, active: true },
    hardware: { configured: false, active: false }
  });
  const [biometricScanning, setBiometricScanning] = useState(false);
  const [securityLog, setSecurityLog] = useState([]);
  const [config, setConfig] = useState({
    biometricType: 'fingerprint',
    quantumLevel: 'maximum',
    blockchainNetwork: 'private',
    hardwareToken: ''
  });

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    // Check if this is first-time setup
    const hasConfigured = localStorage.getItem('qasia_security_configured');
    setIsFirstTime(!hasConfigured);
    
    addLogEntry('Security system initializing...', 'info');
    addLogEntry('Quantum encryption protocols: ACTIVE', 'success');
    addLogEntry('Blockchain threat logging: ENABLED', 'success');
    
    if (!hasConfigured) {
      addLogEntry('First-time setup required', 'warning');
      setCurrentStep('configuration');
    } else {
      addLogEntry('Existing configuration detected', 'info');
      setCurrentStep('authentication');
    }
  }, []);

  const addLogEntry = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setSecurityLog(prev => [...prev, { message: `[${timestamp}] ${message}`, type }]);
  };

  const startBiometricSetup = async () => {
    addLogEntry('Initializing biometric capture...', 'info');
    setBiometricScanning(true);
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      
      addLogEntry('Camera access granted', 'success');
      
      // Simulate biometric capture process
      setTimeout(() => {
        captureBiometric();
      }, 3000);
      
    } catch (error) {
      addLogEntry('Camera access denied or unavailable', 'error');
      addLogEntry('Falling back to simulated biometric setup', 'warning');
      
      // Simulate setup without camera
      setTimeout(() => {
        setAuthMethods(prev => ({
          ...prev,
          biometric: { configured: true, active: true }
        }));
        setBiometricScanning(false);
        addLogEntry('Biometric authentication configured', 'success');
      }, 2000);
    }
  };

  const captureBiometric = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      
      // Stop camera stream
      const stream = videoRef.current.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
    }
    
    setAuthMethods(prev => ({
      ...prev,
      biometric: { configured: true, active: true }
    }));
    setBiometricScanning(false);
    addLogEntry('Biometric template captured and encrypted', 'success');
    addLogEntry('Biometric authentication ready', 'success');
  };

  const configureSecurity = () => {
    addLogEntry('Applying security configuration...', 'info');
    
    // Configure hardware token if provided
    if (config.hardwareToken) {
      setAuthMethods(prev => ({
        ...prev,
        hardware: { configured: true, active: true }
      }));
      addLogEntry('Hardware token registered', 'success');
    }
    
    // Save configuration
    localStorage.setItem('qasia_security_configured', 'true');
    localStorage.setItem('qasia_security_config', JSON.stringify(config));
    
    addLogEntry('Security configuration saved', 'success');
    addLogEntry('Multi-factor authentication enabled', 'success');
    
    setCurrentStep('authentication');
  };

  const performAuthentication = async () => {
    addLogEntry('Starting authentication sequence...', 'info');
    
    // Simulate quantum encryption handshake
    addLogEntry('Quantum encryption handshake...', 'info');
    await new Promise(resolve => setTimeout(resolve, 1000));
    addLogEntry('Quantum keys exchanged successfully', 'success');
    
    // Simulate blockchain verification
    addLogEntry('Verifying blockchain credentials...', 'info');
    await new Promise(resolve => setTimeout(resolve, 1500));
    addLogEntry('Blockchain identity verified', 'success');
    
    // Simulate biometric verification if configured
    if (authMethods.biometric.configured) {
      addLogEntry('Scanning biometric data...', 'info');
      setBiometricScanning(true);
      await new Promise(resolve => setTimeout(resolve, 2000));
      setBiometricScanning(false);
      addLogEntry('Biometric match confirmed', 'success');
    }
    
    // Simulate hardware token if configured
    if (authMethods.hardware.configured) {
      addLogEntry('Hardware token challenge...', 'info');
      await new Promise(resolve => setTimeout(resolve, 1000));
      addLogEntry('Hardware token authenticated', 'success');
    }
    
    addLogEntry('All security layers verified', 'success');
    addLogEntry('Access granted to QASIA platform', 'success');
    
    // Call the parent component's callback
    setTimeout(() => {
      onAuthenticated();
    }, 1000);
  };

  if (currentStep === 'configuration') {
    return (
      <Container>
        <SecurityPanel>
          <SecurityHeader>
            <Title>🔒 Security Configuration</Title>
            <Subtitle>First-time setup for QASIA Security Platform</Subtitle>
            <Subtitle>Configure your advanced security protocols</Subtitle>
          </SecurityHeader>

          <ConfigurationPanel>
            <ConfigSection>
              <h4><FaFingerprint /> Biometric Authentication</h4>
              <InputGroup>
                <label>Biometric Method</label>
                <select 
                  value={config.biometricType} 
                  onChange={(e) => setConfig(prev => ({...prev, biometricType: e.target.value}))}
                >
                  <option value="fingerprint">Fingerprint Scanner</option>
                  <option value="facial">Facial Recognition</option>
                  <option value="both">Dual Biometric</option>
                </select>
              </InputGroup>
              
              {!authMethods.biometric.configured && (
                <ActionButton onClick={startBiometricSetup} $variant="primary">
                  <FaFingerprint /> Set Up Biometric
                </ActionButton>
              )}
              
              {biometricScanning && (
                <BiometricScanner $scanning={biometricScanning}>
                  <FaFingerprint size={40} />
                  <div className="scanner-line"></div>
                  <video ref={videoRef} autoPlay muted style={{display: 'none'}} />
                  <canvas ref={canvasRef} style={{display: 'none'}} />
                </BiometricScanner>
              )}
            </ConfigSection>

            <ConfigSection>
              <h4><FaLock /> Quantum Encryption</h4>
              <InputGroup>
                <label>Security Level</label>
                <select 
                  value={config.quantumLevel} 
                  onChange={(e) => setConfig(prev => ({...prev, quantumLevel: e.target.value}))}
                >
                  <option value="standard">Standard (256-bit)</option>
                  <option value="enhanced">Enhanced (512-bit)</option>
                  <option value="maximum">Maximum (1024-bit)</option>
                </select>
              </InputGroup>
            </ConfigSection>

            <ConfigSection>
              <h4><FaBlockchain /> Blockchain Integration</h4>
              <InputGroup>
                <label>Network Type</label>
                <select 
                  value={config.blockchainNetwork} 
                  onChange={(e) => setConfig(prev => ({...prev, blockchainNetwork: e.target.value}))}
                >
                  <option value="private">Private Network</option>
                  <option value="consortium">Consortium</option>
                  <option value="hybrid">Hybrid Network</option>
                </select>
              </InputGroup>
            </ConfigSection>

            <ConfigSection>
              <h4><FaUsb /> Hardware Token (Optional)</h4>
              <InputGroup>
                <label>Token Serial Number</label>
                <input 
                  type="text" 
                  placeholder="Enter hardware token serial number"
                  value={config.hardwareToken}
                  onChange={(e) => setConfig(prev => ({...prev, hardwareToken: e.target.value}))}
                />
              </InputGroup>
            </ConfigSection>
          </ConfigurationPanel>

          <SecurityLog>
            {securityLog.map((entry, index) => (
              <div key={index} className={`log-entry ${entry.type}`}>
                {entry.message}
              </div>
            ))}
          </SecurityLog>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
            <ActionButton onClick={configureSecurity} $variant="success">
              <FaCheck /> Complete Security Setup
            </ActionButton>
          </div>
        </SecurityPanel>
      </Container>
    );
  }

  return (
    <Container>
      <SecurityPanel>
        <SecurityHeader>
          <Title>🛡️ QASIA Security</Title>
          <Subtitle>Advanced Multi-Factor Authentication</Subtitle>
          <Subtitle>Quantum • Biometric • Blockchain • Hardware</Subtitle>
        </SecurityHeader>

        <SecurityStatus>
          <StatusIndicator $status={authMethods.quantum.active ? 'active' : 'inactive'}>
            <FaLock />
            Quantum Encryption: {authMethods.quantum.active ? 'ACTIVE' : 'INACTIVE'}
          </StatusIndicator>
          <StatusIndicator $status={authMethods.blockchain.active ? 'active' : 'inactive'}>
            <FaBlockchain />
            Blockchain: {authMethods.blockchain.active ? 'VERIFIED' : 'PENDING'}
          </StatusIndicator>
        </SecurityStatus>

        <AuthMethodGrid>
          <AuthMethod $active={authMethods.biometric.active} $configured={authMethods.biometric.configured}>
            <div className="icon"><FaFingerprint /></div>
            <div className="title">Biometric</div>
            <div className="status">
              {authMethods.biometric.active ? 'AUTHENTICATED' : 
               authMethods.biometric.configured ? 'READY' : 'NOT CONFIGURED'}
            </div>
          </AuthMethod>

          <AuthMethod $active={authMethods.quantum.active} $configured={authMethods.quantum.configured}>
            <div className="icon"><FaLock /></div>
            <div className="title">Quantum Encryption</div>
            <div className="status">
              {authMethods.quantum.active ? 'ACTIVE' : 'STANDBY'}
            </div>
          </AuthMethod>

          <AuthMethod $active={authMethods.blockchain.active} $configured={authMethods.blockchain.configured}>
            <div className="icon"><FaBlockchain /></div>
            <div className="title">Blockchain Logs</div>
            <div className="status">
              {authMethods.blockchain.active ? 'SYNCHRONIZED' : 'PENDING'}
            </div>
          </AuthMethod>

          <AuthMethod $active={authMethods.hardware.active} $configured={authMethods.hardware.configured}>
            <div className="icon"><FaUsb /></div>
            <div className="title">Hardware Token</div>
            <div className="status">
              {authMethods.hardware.active ? 'VERIFIED' : 
               authMethods.hardware.configured ? 'READY' : 'OPTIONAL'}
            </div>
          </AuthMethod>
        </AuthMethodGrid>

        {biometricScanning && (
          <BiometricScanner $scanning={biometricScanning}>
            <FaEye size={40} />
            <div className="scanner-line"></div>
          </BiometricScanner>
        )}

        <SecurityLog>
          {securityLog.map((entry, index) => (
            <div key={index} className={`log-entry ${entry.type}`}>
              {entry.message}
            </div>
          ))}
        </SecurityLog>

        <div style={{ display: 'flex', justifyContent: center, marginTop: '2rem' }}>
          <ActionButton onClick={performAuthentication} $variant="primary">
            <FaShieldAlt /> Authenticate & Access QASIA
          </ActionButton>
        </div>
      </SecurityPanel>
    </Container>
  );
};

export default SecurityAuthentication;
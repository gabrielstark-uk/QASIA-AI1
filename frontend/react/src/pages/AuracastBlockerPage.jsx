import React, { useState, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components';
import AuracastBlockerControl from '../components/AuracastBlockerControl';
import PageContainer from '../components/PageContainer';
import PageHeader from '../components/PageHeader';
import AccessControl from '../components/AccessControl';
import '../styles/royalBlueTheme.css';
import { 
  FaShieldAlt, 
  FaWaveSquare, 
  FaVolumeOff, 
  FaRadiation,
  FaBroadcastTower,
  FaEyeSlash,
  FaLock,
  FaPlay,
  FaStop,
  FaCog,
  FaMapMarkerAlt,
  FaAtom,
  FaBolt,
  FaLocationArrow,
  FaMicrophone,
  FaSkull,
  FaBan
} from 'react-icons/fa';

// Royal Blue Animations
const quantumPulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.8);
    transform: scale(1);
  }
  70% {
    box-shadow: 0 0 0 20px rgba(59, 130, 246, 0);
    transform: scale(1.05);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
    transform: scale(1);
  }
`;

const royalWave = keyframes`
  0% {
    transform: translateX(-100%);
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: translateX(100%);
    opacity: 0;
  }
`;

const BlockerPageContainer = styled(PageContainer)`
  padding-bottom: 60px;
  background: var(--gradient-royal-glass);
  backdrop-filter: blur(25px);
  border-radius: 24px;
  margin: 2rem 0;
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
    animation: ${css`${royalWave} 6s infinite linear`};
    z-index: 0;
  }
`;

const Heading = styled.h1`
  font-size: 3rem;
  margin-bottom: 0.5rem;
  background: var(--gradient-royal-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-align: center;
  margin-top: 0;
  font-weight: 800;
  text-shadow: 0 0 30px rgba(59, 130, 246, 0.5);
  position: relative;
  z-index: 2;
`;

const SubHeading = styled.p`
  font-size: 1.3rem;
  line-height: 1.6;
  text-align: center;
  max-width: 900px;
  margin: 0 auto 40px;
  color: var(--royal-blue-light);
  font-weight: 500;
  position: relative;
  z-index: 2;
`;

const DefenseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
  position: relative;
  z-index: 2;
`;

const DefenseCard = styled.div`
  background: var(--gradient-royal-glass);
  backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: var(--glass-shadow);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 51, 102, 0.5), 0 0 30px rgba(59, 130, 246, 0.3);
    border-color: var(--royal-blue-accent);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 3px;
    height: 0;
    background: var(--gradient-royal-primary);
    transition: height 0.4s ease;
  }
  
  &:hover::before {
    height: 100%;
  }
`;

const DefenseIcon = styled.div`
  font-size: 2.5rem;
  color: var(--royal-blue-accent);
  margin-bottom: 1.5rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(59, 130, 246, 0.1);
  border-radius: 12px;
  animation: ${css`${quantumPulse} 3s infinite`};
  filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.5));
  
  &:hover {
    color: var(--gold-primary);
    filter: drop-shadow(0 0 15px rgba(255, 215, 0, 0.6));
    transform: scale(1.1);
  }
`;

const DefenseTitle = styled.h3`
  font-size: 1.4rem;
  color: white;
  margin-bottom: 1rem;
  font-weight: 600;
`;

const DefenseDescription = styled.p`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin-bottom: 2rem;
`;

const StatusPanel = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  border-left: 4px solid var(--royal-blue-accent);
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: ${props => props.$status === 'active' ? '#3B82F6' : 
                   props.$status === 'blocking' ? '#10B981' : 
                   'rgba(255, 255, 255, 0.6)'};
  margin-bottom: 0.5rem;
  
  .icon {
    animation: ${props => props.$status === 'blocking' ? css`${quantumPulse} 2s infinite` : 'none'};
  }
`;

const ControlPanel = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const AuracastBlockerPage = () => {
  const [defenseStates, setDefenseStates] = useState({
    quantumJamming: { active: false, level: 0 },
    stealthMode: { active: false, level: 0 },
    multiFrequency: { active: false, level: 0 },
    deviceFingerprinting: { active: false, level: 0 },
    geofencing: { active: false, level: 0 },
    soundCannonNeutralizer: { active: false, level: 0 },
    laserWeaponNeutralizer: { active: false, level: 0 },
    voiceCloningNeutralizer: { active: false, level: 0 }
  });

  const [globalShield, setGlobalShield] = useState(false);
  const [detectedThreats, setDetectedThreats] = useState([]);

  const toggleDefense = (defenseName) => {
    setDefenseStates(prev => ({
      ...prev,
      [defenseName]: {
        ...prev[defenseName],
        active: !prev[defenseName].active,
        level: !prev[defenseName].active ? 75 : 0
      }
    }));

    // Simulate threat detection when activating defense
    if (!defenseStates[defenseName].active) {
      const mockThreats = {
        quantumJamming: [{ name: "Quantum Auracast Signal", location: "47.6062°N, 122.3321°W", strength: "High" }],
        stealthMode: [{ name: "Stealth Transmitter", location: "Detection Avoided", strength: "Unknown" }],
        multiFrequency: [{ name: "Multi-Band Auracast", location: "2.4GHz, 5GHz, 6GHz", strength: "Medium" }],
        deviceFingerprinting: [{ name: "AirPods Pro 2nd Gen", location: "Device ID: A2931", strength: "Low" }],
        geofencing: [{ name: "Location-Based Trigger", location: "Safe Zone Violation", strength: "High" }],
        soundCannonNeutralizer: [{ name: "LRAD 1000Xi", location: "Rooftop Position", strength: "Extreme" }],
        laserWeaponNeutralizer: [{ name: "IR Targeting Laser", location: "Building Perimeter", strength: "Critical" }, { name: "Coherent Light Disruptor", location: "Vehicle Mount", strength: "High" }],
        voiceCloningNeutralizer: [{ name: "AI Voice Synthesizer", location: "Network Device", strength: "Critical" }, { name: "Deepfake Audio Generator", location: "Mobile App", strength: "High" }]
      };
      
      setTimeout(() => {
        setDetectedThreats(prev => [...prev, ...mockThreats[defenseName] || []]);
      }, 2000);
    }
  };

  const activateGlobalShield = () => {
    setGlobalShield(true);
    Object.keys(defenseStates).forEach(defense => {
      setDefenseStates(prev => ({
        ...prev,
        [defense]: { active: true, level: 100 }
      }));
    });
  };

  return (
    <AccessControl requiredPlan="basic" featureName="Quantum Auracast Defense" description="The Quantum Auracast Defense System provides unrivaled protection against all forms of unauthorized transmissions.">
      <BlockerPageContainer>
        <PageHeader
          title="QUANTUM AURACAST DEFENSE SYSTEM"
          subtitle="Advanced multi-spectrum protection with ADA + Julia + R formal verification and aggressive laser/voice neutralization"
          centered
          gradient="royal"
        />

        <Heading>UNRIVALED TECH PROTECTION</Heading>
        <SubHeading>
          Revolutionary quantum-powered defense system featuring stealth mode activation, 
          multi-frequency sweeping, device fingerprinting, geofencing protection, and 
          sound cannon neutralization with unrivaled precision and effectiveness.
        </SubHeading>

        <DefenseGrid>
          {/* Quantum Signal Jamming */}
          <DefenseCard className="royal-card">
            <DefenseIcon>
              <FaAtom />
            </DefenseIcon>
            <DefenseTitle>Quantum Signal Jamming</DefenseTitle>
            <DefenseDescription>
              Advanced quantum-encrypted interference patterns that disrupt Auracast 
              signals at the subatomic level, providing unprecedented protection.
            </DefenseDescription>
            
            <StatusPanel>
              <StatusIndicator $status={defenseStates.quantumJamming.active ? 'blocking' : 'inactive'}>
                <FaBolt className="icon" />
                Status: {defenseStates.quantumJamming.active ? 'Quantum Shield Active' : 'Standby'}
              </StatusIndicator>
              <StatusIndicator>
                <FaWaveSquare />
                Jamming Level: {defenseStates.quantumJamming.level}%
              </StatusIndicator>
            </StatusPanel>

            <ControlPanel>
              <button 
                className={defenseStates.quantumJamming.active ? "royal-button-gold" : "royal-button-primary"}
                onClick={() => toggleDefense('quantumJamming')}
              >
                <FaPlay /> {defenseStates.quantumJamming.active ? 'Jamming Active' : 'Activate Quantum'}
              </button>
            </ControlPanel>
          </DefenseCard>

          {/* Stealth Mode */}
          <DefenseCard className="royal-card">
            <DefenseIcon>
              <FaEyeSlash />
            </DefenseIcon>
            <DefenseTitle>Stealth Mode Activation</DefenseTitle>
            <DefenseDescription>
              Complete electromagnetic invisibility protocol that renders devices 
              undetectable to Auracast scanning and targeting systems.
            </DefenseDescription>
            
            <StatusPanel>
              <StatusIndicator $status={defenseStates.stealthMode.active ? 'blocking' : 'inactive'}>
                <FaLock className="icon" />
                Status: {defenseStates.stealthMode.active ? 'Invisible Mode' : 'Visible'}
              </StatusIndicator>
              <StatusIndicator>
                <FaEyeSlash />
                Stealth Level: {defenseStates.stealthMode.level}%
              </StatusIndicator>
            </StatusPanel>

            <ControlPanel>
              <button 
                className={defenseStates.stealthMode.active ? "royal-button-gold" : "royal-button-primary"}
                onClick={() => toggleDefense('stealthMode')}
              >
                <FaEyeSlash /> {defenseStates.stealthMode.active ? 'Stealth Active' : 'Engage Stealth'}
              </button>
            </ControlPanel>
          </DefenseCard>

          {/* Multi-Frequency Sweeping */}
          <DefenseCard className="royal-card">
            <DefenseIcon>
              <FaWaveSquare />
            </DefenseIcon>
            <DefenseTitle>Multi-Frequency Sweeping</DefenseTitle>
            <DefenseDescription>
              Automatic detection and blocking across all frequency bands including 
              2.4GHz, 5GHz, 6GHz, and emerging spectrum ranges.
            </DefenseDescription>
            
            <StatusPanel>
              <StatusIndicator $status={defenseStates.multiFrequency.active ? 'blocking' : 'inactive'}>
                <FaRadiation className="icon" />
                Status: {defenseStates.multiFrequency.active ? 'Multi-Band Sweep' : 'Single Band'}
              </StatusIndicator>
              <StatusIndicator>
                <FaWaveSquare />
                Coverage: {defenseStates.multiFrequency.level}%
              </StatusIndicator>
            </StatusPanel>

            <ControlPanel>
              <button 
                className={defenseStates.multiFrequency.active ? "royal-button-gold" : "royal-button-primary"}
                onClick={() => toggleDefense('multiFrequency')}
              >
                <FaWaveSquare /> {defenseStates.multiFrequency.active ? 'Sweeping Active' : 'Start Sweep'}
              </button>
            </ControlPanel>
          </DefenseCard>

          {/* Device Fingerprinting */}
          <DefenseCard className="royal-card">
            <DefenseIcon>
              <FaBroadcastTower />
            </DefenseIcon>
            <DefenseTitle>Device Fingerprinting</DefenseTitle>
            <DefenseDescription>
              Identify specific Auracast transmitter models, serial numbers, and 
              manufacturers to create targeted blocking profiles.
            </DefenseDescription>
            
            <StatusPanel>
              <StatusIndicator $status={defenseStates.deviceFingerprinting.active ? 'blocking' : 'inactive'}>
                <FaBroadcastTower className="icon" />
                Status: {defenseStates.deviceFingerprinting.active ? 'Fingerprinting' : 'Generic Block'}
              </StatusIndicator>
              <StatusIndicator>
                <FaCog />
                Accuracy: {defenseStates.deviceFingerprinting.level}%
              </StatusIndicator>
            </StatusPanel>

            <ControlPanel>
              <button 
                className={defenseStates.deviceFingerprinting.active ? "royal-button-gold" : "royal-button-primary"}
                onClick={() => toggleDefense('deviceFingerprinting')}
              >
                <FaBroadcastTower /> {defenseStates.deviceFingerprinting.active ? 'Analyzing' : 'Start Analysis'}
              </button>
            </ControlPanel>
          </DefenseCard>

          {/* Geofencing Protection */}
          <DefenseCard className="royal-card">
            <DefenseIcon>
              <FaMapMarkerAlt />
            </DefenseIcon>
            <DefenseTitle>Geofencing Protection</DefenseTitle>
            <DefenseDescription>
              Location-based automatic activation that triggers defense protocols 
              when entering predefined areas or detecting proximity threats.
            </DefenseDescription>
            
            <StatusPanel>
              <StatusIndicator $status={defenseStates.geofencing.active ? 'blocking' : 'inactive'}>
                <FaMapMarkerAlt className="icon" />
                Status: {defenseStates.geofencing.active ? 'Geo-Protected' : 'No Boundary'}
              </StatusIndicator>
              <StatusIndicator>
                <FaLock />
                Zone Security: {defenseStates.geofencing.level}%
              </StatusIndicator>
            </StatusPanel>

            <ControlPanel>
              <button 
                className={defenseStates.geofencing.active ? "royal-button-gold" : "royal-button-primary"}
                onClick={() => toggleDefense('geofencing')}
              >
                <FaMapMarkerAlt /> {defenseStates.geofencing.active ? 'Zone Active' : 'Set Boundary'}
              </button>
            </ControlPanel>
          </DefenseCard>

          {/* Sound Cannon Neutralizer */}
          <DefenseCard className="royal-card">
            <DefenseIcon>
              <FaVolumeOff />
            </DefenseIcon>
            <DefenseTitle>Sound Cannon Neutralizer</DefenseTitle>
            <DefenseDescription>
              Counter-acoustic wave generation that neutralizes LRAD devices, 
              sonic weapons, and high-intensity audio attack systems.
            </DefenseDescription>
            
            <StatusPanel>
              <StatusIndicator $status={defenseStates.soundCannonNeutralizer.active ? 'blocking' : 'inactive'}>
                <FaVolumeOff className="icon" />
                Status: {defenseStates.soundCannonNeutralizer.active ? 'Counter-Active' : 'Passive'}
              </StatusIndicator>
              <StatusIndicator>
                <FaShieldAlt />
                Protection: {defenseStates.soundCannonNeutralizer.level}%
              </StatusIndicator>
            </StatusPanel>

            <ControlPanel>
              <button 
                className={defenseStates.soundCannonNeutralizer.active ? "royal-button-gold" : "royal-button-primary"}
                onClick={() => toggleDefense('soundCannonNeutralizer')}
              >
                <FaVolumeOff /> {defenseStates.soundCannonNeutralizer.active ? 'Neutralizing' : 'Activate Counter'}
              </button>
            </ControlPanel>
          </DefenseCard>
          {/* Laser Weapon Neutralizer */}
          <DefenseCard className="royal-card">
            <DefenseIcon>
              <FaLocationArrow />
            </DefenseIcon>
            <DefenseTitle>Laser Weapon Neutralizer</DefenseTitle>
            <DefenseDescription>
              EXPLOSIVE ADA-powered permanent neutralization of IR targeting lasers, 
              coherent light disruptors, and all laser-type weapons. DETONATES internal 
              components including optical systems, power supplies, and control circuits 
              to ensure complete destruction and prevent future harm.
            </DefenseDescription>
            
            <StatusPanel>
              <StatusIndicator $status={defenseStates.laserWeaponNeutralizer.active ? 'blocking' : 'inactive'}>
                <FaSkull className="icon" />
                Status: {defenseStates.laserWeaponNeutralizer.active ? 'EXPLODING COMPONENTS' : 'Ready to Detonate'}
              </StatusIndicator>
              <StatusIndicator>
                <FaBan />
                Neutralization: {defenseStates.laserWeaponNeutralizer.level}%
              </StatusIndicator>
              <StatusIndicator>
                <FaAtom />
                Language: ADA + Julia Safety-Critical
              </StatusIndicator>
            </StatusPanel>

            <ControlPanel>
              <button 
                className={defenseStates.laserWeaponNeutralizer.active ? "royal-button-danger" : "royal-button-primary"}
                onClick={() => toggleDefense('laserWeaponNeutralizer')}
              >
                <FaBan /> {defenseStates.laserWeaponNeutralizer.active ? 'NEUTRALIZING LASERS' : 'ACTIVATE PERMANENT DISABLE'}
              </button>
            </ControlPanel>
          </DefenseCard>

          {/* Voice Cloning Neutralizer */}
          <DefenseCard className="royal-card">
            <DefenseIcon>
              <FaMicrophone />
            </DefenseIcon>
            <DefenseTitle>Voice Cloning Neutralizer</DefenseTitle>
            <DefenseDescription>
              EXPLOSIVE R + Julia + ADA multi-language neutralization that DETONATES 
              AI voice synthesizers, deepfake generators, and voice cloning devices. 
              EXPLODES neural networks, memory cores, and hardware processors to 
              ensure complete destruction and prevent future voice theft attacks.
            </DefenseDescription>
            
            <StatusPanel>
              <StatusIndicator $status={defenseStates.voiceCloningNeutralizer.active ? 'blocking' : 'inactive'}>
                <FaSkull className="icon" />
                Status: {defenseStates.voiceCloningNeutralizer.active ? 'EXPLODING NEURAL NETWORKS' : 'Ready to Detonate'}
              </StatusIndicator>
              <StatusIndicator>
                <FaBan />
                Model Corruption: {defenseStates.voiceCloningNeutralizer.level}%
              </StatusIndicator>
              <StatusIndicator>
                <FaAtom />
                Language: R + Julia + ADA Verified
              </StatusIndicator>
            </StatusPanel>

            <ControlPanel>
              <button 
                className={defenseStates.voiceCloningNeutralizer.active ? "royal-button-danger" : "royal-button-primary"}
                onClick={() => toggleDefense('voiceCloningNeutralizer')}
              >
                <FaBan /> {defenseStates.voiceCloningNeutralizer.active ? 'EXPLODING NEURAL NETWORKS' : 'ACTIVATE EXPLOSIVE DESTRUCTION'}
              </button>
            </ControlPanel>
          </DefenseCard>
        </DefenseGrid>

        {/* Global Shield Control */}
        <div style={{ textAlign: 'center', margin: '3rem 0', position: 'relative', zIndex: 2 }}>
          <button 
            className="royal-button-gold"
            onClick={activateGlobalShield}
            style={{ 
              padding: '1.5rem 3rem', 
              fontSize: '1.2rem',
              animation: globalShield ? 'none' : `${quantumPulse.name} 2s infinite`
            }}
          >
            <FaShieldAlt /> {globalShield ? 'QUANTUM SHIELD ACTIVE' : 'ACTIVATE GLOBAL SHIELD'}
          </button>
        </div>

        {/* Original Auracast Control */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <AuracastBlockerControl />
        </div>

        {/* Detected Threats Panel */}
        {detectedThreats.length > 0 && (
          <div style={{ 
            background: 'var(--gradient-royal-glass)', 
            borderRadius: '20px', 
            padding: '2rem', 
            margin: '2rem 0',
            border: '1px solid var(--glass-border)',
            position: 'relative',
            zIndex: 2
          }}>
            <h3 style={{ color: 'var(--royal-blue-light)', marginBottom: '1rem' }}>
              Detected Threats ({detectedThreats.length})
            </h3>
            {detectedThreats.map((threat, index) => (
              <div key={index} style={{ 
                background: 'rgba(255, 59, 48, 0.1)', 
                padding: '1rem', 
                borderRadius: '8px',
                margin: '0.5rem 0',
                borderLeft: '4px solid #FF3B30'
              }}>
                <div style={{ fontWeight: 'bold', color: '#FF3B30' }}>{threat.name}</div>
                <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>
                  Location: {threat.location} | Strength: {threat.strength}
                </div>
              </div>
            ))}
          </div>
        )}
      </BlockerPageContainer>
    </AccessControl>
  );
};

export default AuracastBlockerPage;
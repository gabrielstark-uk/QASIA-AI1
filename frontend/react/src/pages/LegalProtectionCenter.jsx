import React, { useState } from 'react';
import styled from 'styled-components';
import PageContainer from '../components/common/PageContainer';
import PageHeader from '../components/PageHeader';
import AccessControl from '../components/AccessControl';
import { 
  FaShieldAlt, 
  FaGavel, 
  FaExclamationTriangle, 
  FaFileContract,
  FaPhone,
  FaLock,
  FaEye,
  FaUserShield,
  FaClipboardList,
  FaDownload,
  FaBroadcastTower,
  FaSearch
} from 'react-icons/fa';
import '../styles/royalBlueTheme.css';

const LegalPageContainer = styled(PageContainer)`
  padding-bottom: 60px;
  background: var(--gradient-royal-glass);
  backdrop-filter: blur(25px);
  border-radius: 24px;
  margin: 2rem 0;
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
`;

const TabNavigation = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin: 2rem 0;
  flex-wrap: wrap;
  
  .tab-button {
    padding: 1rem 1.5rem;
    border: none;
    border-radius: 12px;
    background: ${props => props.active ? 'var(--gradient-royal-primary)' : 'rgba(0,0,0,0.3)'};
    color: ${props => props.active ? 'white' : 'rgba(255,255,255,0.7)'};
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 2px solid ${props => props.active ? 'var(--royal-blue-accent)' : 'transparent'};
    
    &:hover {
      background: var(--gradient-royal-primary);
      color: white;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
    }
  }
`;

const ContentSection = styled.div`
  opacity: ${props => props.visible ? 1 : 0};
  transform: translateY(${props => props.visible ? '0' : '20px'});
  transition: all 0.3s ease;
  display: ${props => props.visible ? 'block' : 'none'};
`;

const InfoCard = styled.div`
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 16px;
  padding: 2rem;
  margin: 1.5rem 0;
  
  .card-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
    
    .icon {
      font-size: 1.8rem;
      color: var(--royal-blue-accent);
    }
    
    .title {
      color: white;
      font-size: 1.3rem;
      font-weight: 700;
    }
  }
  
  .card-content {
    color: rgba(255, 255, 255, 0.9);
    line-height: 1.6;
    
    h4 {
      color: var(--royal-blue-light);
      margin: 1.5rem 0 0.8rem 0;
      font-size: 1.1rem;
    }
    
    ul {
      margin: 1rem 0;
      padding-left: 1.5rem;
      
      li {
        margin: 0.5rem 0;
        color: rgba(255, 255, 255, 0.8);
      }
    }
    
    .warning {
      background: rgba(255, 193, 7, 0.2);
      border: 1px solid #FFC107;
      border-radius: 8px;
      padding: 1rem;
      margin: 1rem 0;
      color: #FFC107;
      font-weight: 600;
    }
    
    .legal-note {
      background: rgba(220, 53, 69, 0.2);
      border: 1px solid #DC3545;
      border-radius: 8px;
      padding: 1rem;
      margin: 1rem 0;
      color: #DC3545;
      font-weight: 600;
    }
  }
`;

const ActionButton = styled.button`
  padding: 1rem 2rem;
  border: none;
  border-radius: 12px;
  background: ${props => props.emergency ? 'linear-gradient(135deg, #DC3545, #C82333)' : 'var(--gradient-royal-primary)'};
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1rem 0.5rem 1rem 0;
  border: 2px solid ${props => props.emergency ? '#DC3545' : 'var(--royal-blue-accent)'};
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px ${props => props.emergency ? 'rgba(220, 53, 69, 0.4)' : 'rgba(59, 130, 246, 0.4)'};
  }
`;

const PoliceCommChannel = styled.div`
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.1));
  border: 2px solid #10B981;
  border-radius: 16px;
  padding: 2rem;
  margin: 2rem 0;
  
  .secure-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #10B981;
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: 1rem;
  }
  
  .channel-info {
    color: white;
    font-size: 1.1rem;
    margin: 1rem 0;
  }
`;

const LegalProtectionCenter = () => {
  const [activeTab, setActiveTab] = useState('false-allegations');

  const handleEmergencyContact = () => {
    alert('Emergency police communication channel activated. This would connect to secure law enforcement networks in a real implementation.');
  };

  const handleDownloadTemplate = (type) => {
    alert(`Downloading ${type} template. This would provide official legal document templates in a real implementation.`);
  };

  return (
    <AccessControl 
      requiredPlan="pro" 
      featureName="Legal Protection Center" 
      description="Comprehensive legal protection resources and secure police communication channels."
    >
      <LegalPageContainer>
        <PageHeader
          title="LEGAL PROTECTION CENTER"
          subtitle="Combat false allegations and establish secure communication with law enforcement"
          centered
          gradient="royal"
        />

        <TabNavigation>
          <button 
            className="tab-button"
            active={activeTab === 'false-allegations'}
            onClick={() => setActiveTab('false-allegations')}
          >
            <FaShieldAlt /> False Allegations
          </button>
          <button 
            className="tab-button"
            active={activeTab === 'smearing-campaigns'}
            onClick={() => setActiveTab('smearing-campaigns')}
          >
            <FaExclamationTriangle /> Smearing Campaigns
          </button>
          <button 
            className="tab-button"
            active={activeTab === 'anchoring-tactics'}
            onClick={() => setActiveTab('anchoring-tactics')}
          >
            <FaEye /> Anchoring Tactics
          </button>
          <button 
            className="tab-button"
            active={activeTab === 'legal-consequences'}
            onClick={() => setActiveTab('legal-consequences')}
          >
            <FaGavel /> Legal Consequences
          </button>
          <button 
            className="tab-button"
            active={activeTab === 'police-communication'}
            onClick={() => setActiveTab('police-communication')}
          >
            <FaPhone /> Police Communication
          </button>
        </TabNavigation>

        <ContentSection visible={activeTab === 'false-allegations'}>
          <InfoCard>
            <div className="card-header">
              <FaShieldAlt className="icon" />
              <div className="title">Combating False Allegations</div>
            </div>
            <div className="card-content">
              <p>False allegations can cause severe personal, professional, and legal damage. Our system provides comprehensive protection strategies and evidence collection tools.</p>
              
              <h4>Immediate Protection Steps:</h4>
              <ul>
                <li>Document all interactions and communications immediately</li>
                <li>Preserve digital evidence using forensic-grade methods</li>
                <li>Establish timeline of events with verifiable proof</li>
                <li>Secure witness statements and corroborating evidence</li>
                <li>Activate legal representation immediately</li>
              </ul>

              <h4>Evidence Collection Protocol:</h4>
              <ul>
                <li>Audio/video recordings with timestamp verification</li>
                <li>Digital communication logs and metadata analysis</li>
                <li>Location data and movement tracking</li>
                <li>Financial transaction records</li>
                <li>Social media activity and digital footprint analysis</li>
              </ul>

              <div className="warning">
                ⚠️ CRITICAL: Never delay in responding to false allegations. The first 48 hours are crucial for evidence preservation and legal strategy.
              </div>

              <ActionButton onClick={() => handleDownloadTemplate('false-allegation-response')}>
                <FaDownload /> Download Response Template
              </ActionButton>
              <ActionButton onClick={() => handleDownloadTemplate('evidence-collection-checklist')}>
                <FaClipboardList /> Evidence Collection Checklist
              </ActionButton>
            </div>
          </InfoCard>
        </ContentSection>

        <ContentSection visible={activeTab === 'smearing-campaigns'}>
          <InfoCard>
            <div className="card-header">
              <FaExclamationTriangle className="icon" />
              <div className="title">Understanding Smearing Campaigns</div>
            </div>
            <div className="card-content">
              <p>Smearing campaigns are coordinated efforts to damage reputation through systematic dissemination of false, misleading, or harmful information.</p>
              
              <h4>Common Smearing Tactics:</h4>
              <ul>
                <li><strong>Character Assassination:</strong> Spreading false narratives about personal character</li>
                <li><strong>Professional Sabotage:</strong> Targeting career and business relationships</li>
                <li><strong>Social Isolation:</strong> Turning friends, family, and colleagues against the target</li>
                <li><strong>Digital Harassment:</strong> Online attacks, fake reviews, and social media manipulation</li>
                <li><strong>Legal Weaponization:</strong> Frivolous lawsuits and false police reports</li>
              </ul>

              <h4>Detection Methods:</h4>
              <ul>
                <li>Pattern analysis of coordinated messaging</li>
                <li>Identification of sock puppet accounts and bots</li>
                <li>Timeline correlation of attacks across platforms</li>
                <li>Source tracing and network analysis</li>
                <li>Behavioral profiling of attackers</li>
              </ul>

              <h4>Counter-Strategies:</h4>
              <ul>
                <li>Immediate factual response with evidence</li>
                <li>Legal action against primary orchestrators</li>
                <li>Platform reporting and content removal requests</li>
                <li>Positive reputation building campaigns</li>
                <li>Support network mobilization</li>
              </ul>

              <div className="legal-note">
                🚨 LEGAL WARNING: Participating in smearing campaigns can result in civil liability for defamation, harassment, and intentional infliction of emotional distress.
              </div>

              <ActionButton onClick={() => handleDownloadTemplate('smearing-campaign-analysis')}>
                <FaSearch /> Campaign Analysis Tools
              </ActionButton>
            </div>
          </InfoCard>
        </ContentSection>

        <ContentSection visible={activeTab === 'anchoring-tactics'}>
          <InfoCard>
            <div className="card-header">
              <FaEye className="icon" />
              <div className="title">Anchoring Tactics and Psychological Manipulation</div>
            </div>
            <div className="card-content">
              <p>Anchoring is a cognitive bias exploitation technique where the first piece of information presented heavily influences all subsequent judgments.</p>
              
              <h4>How Anchoring Works in Smearing:</h4>
              <ul>
                <li><strong>Initial False Narrative:</strong> Plant a dramatic, memorable false story first</li>
                <li><strong>Repetition Reinforcement:</strong> Repeat the narrative across multiple channels</li>
                <li><strong>Authority Exploitation:</strong> Use perceived authority figures to legitimize claims</li>
                <li><strong>Emotional Triggers:</strong> Attach strong emotional responses to the anchor</li>
                <li><strong>Confirmation Bias:</strong> Present selective information that supports the anchor</li>
              </ul>

              <h4>Common Anchoring Scenarios:</h4>
              <ul>
                <li>Workplace rumors spread before performance reviews</li>
                <li>Social media posts timed before important events</li>
                <li>False allegations made during legal proceedings</li>
                <li>Character attacks during competitive situations</li>
                <li>Reputation damage before business deals</li>
              </ul>

              <h4>Defense Against Anchoring:</h4>
              <ul>
                <li><strong>Pre-emptive Narrative Control:</strong> Establish your story first</li>
                <li><strong>Immediate Counter-Evidence:</strong> Respond quickly with facts</li>
                <li><strong>Source Credibility Attack:</strong> Expose the credibility of attackers</li>
                <li><strong>Reframing Strategy:</strong> Change the context and perspective</li>
                <li><strong>Multiple Channel Response:</strong> Use all available platforms</li>
              </ul>

              <div className="warning">
                ⚠️ PSYCHOLOGICAL IMPACT: Anchoring can cause lasting damage even when proven false. Immediate and comprehensive response is essential.
              </div>

              <ActionButton onClick={() => handleDownloadTemplate('anchoring-defense-strategy')}>
                <FaUserShield /> Defense Strategy Guide
              </ActionButton>
            </div>
          </InfoCard>
        </ContentSection>

        <ContentSection visible={activeTab === 'legal-consequences'}>
          <InfoCard>
            <div className="card-header">
              <FaGavel className="icon" />
              <div className="title">Legal Consequences for Perpetrators</div>
            </div>
            <div className="card-content">
              <p>Those who participate in false allegations and smearing campaigns face serious legal consequences under various laws.</p>
              
              <h4>Criminal Charges:</h4>
              <ul>
                <li><strong>Filing False Police Reports:</strong> Felony charges, fines up to $10,000, imprisonment up to 3 years</li>
                <li><strong>Perjury:</strong> Felony charges, significant fines, imprisonment up to 5 years</li>
                <li><strong>Criminal Harassment:</strong> Misdemeanor to felony, restraining orders, imprisonment</li>
                <li><strong>Cyberstalking/Cyberbullying:</strong> Federal charges, up to 5 years imprisonment</li>
                <li><strong>Conspiracy:</strong> Additional charges when multiple parties coordinate</li>
              </ul>

              <h4>Civil Liability:</h4>
              <ul>
                <li><strong>Defamation (Libel/Slander):</strong> Monetary damages, injunctive relief</li>
                <li><strong>Intentional Infliction of Emotional Distress:</strong> Compensatory and punitive damages</li>
                <li><strong>Interference with Business Relations:</strong> Lost profits, reputation damages</li>
                <li><strong>Invasion of Privacy:</strong> Damages for privacy violations</li>
                <li><strong>RICO Violations:</strong> Triple damages for organized campaigns</li>
              </ul>

              <h4>Professional Consequences:</h4>
              <ul>
                <li>Professional license suspension or revocation</li>
                <li>Employment termination and unemployment ineligibility</li>
                <li>Security clearance loss</li>
                <li>Professional reputation damage</li>
                <li>Industry blacklisting</li>
              </ul>

              <h4>Financial Penalties:</h4>
              <ul>
                <li>Compensatory damages for actual losses</li>
                <li>Punitive damages for malicious conduct</li>
                <li>Attorney fees and court costs</li>
                <li>Restitution for investigation costs</li>
                <li>Ongoing monitoring and compliance costs</li>
              </ul>

              <div className="legal-note">
                🚨 SERIOUS CONSEQUENCES: Courts are increasingly imposing maximum penalties for false allegations and coordinated harassment campaigns. Perpetrators face life-altering consequences.
              </div>

              <ActionButton onClick={() => handleDownloadTemplate('legal-action-guide')}>
                <FaFileContract /> Legal Action Guide
              </ActionButton>
            </div>
          </InfoCard>
        </ContentSection>

        <ContentSection visible={activeTab === 'police-communication'}>
          <PoliceCommChannel>
            <div className="secure-badge">
              <FaLock /> SECURE CHANNEL
            </div>
            <div className="channel-info">
              Encrypted communication channel for direct contact with law enforcement agencies. This system provides secure, logged communication for reporting incidents and coordinating protection measures.
            </div>
          </PoliceCommChannel>

          <InfoCard>
            <div className="card-header">
              <FaPhone className="icon" />
              <div className="title">Police Communication System</div>
            </div>
            <div className="card-content">
              <p>Our secure communication system enables direct, encrypted contact with law enforcement for immediate response to threats and false allegations.</p>
              
              <h4>Communication Features:</h4>
              <ul>
                <li><strong>Encrypted Messaging:</strong> End-to-end encrypted communication</li>
                <li><strong>Evidence Upload:</strong> Secure transmission of digital evidence</li>
                <li><strong>Priority Flagging:</strong> Mark urgent situations for immediate attention</li>
                <li><strong>Case Tracking:</strong> Monitor progress of investigations</li>
                <li><strong>Multi-Agency Coordination:</strong> Connect with relevant departments</li>
              </ul>

              <h4>When to Use Emergency Contact:</h4>
              <ul>
                <li>Immediate physical threats or safety concerns</li>
                <li>False police reports filed against you</li>
                <li>Coordinated harassment campaigns</li>
                <li>Stalking or surveillance activities</li>
                <li>Workplace or educational institution targeting</li>
              </ul>

              <h4>Information to Provide:</h4>
              <ul>
                <li>Complete timeline of events with evidence</li>
                <li>Identity of known perpetrators</li>
                <li>Documentation of threats or harassment</li>
                <li>Witness contact information</li>
                <li>Previous incidents and patterns</li>
              </ul>

              <div className="warning">
                ⚠️ EMERGENCY SITUATIONS: For immediate danger, call 911 first, then use this secure channel for follow-up and evidence submission.
              </div>

              <ActionButton emergency onClick={handleEmergencyContact}>
                <FaBroadcastTower /> EMERGENCY POLICE CONTACT
              </ActionButton>
              <ActionButton onClick={() => handleDownloadTemplate('police-report-template')}>
                <FaFileContract /> Report Template
              </ActionButton>
            </div>
          </InfoCard>
        </ContentSection>

      </LegalPageContainer>
    </AccessControl>
  );
};

export default LegalProtectionCenter;
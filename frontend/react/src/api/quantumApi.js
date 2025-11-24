import { API_URL } from './apiConfig';

const QUANTUM_BASE = `${API_URL}/api`;

class QuantumApi {
  async getSystemStatus() {
    const response = await fetch(`${QUANTUM_BASE}/security/system-status`);
    return response.json();
  }

  async activateSecurity() {
    const response = await fetch(`${QUANTUM_BASE}/security/activate`, {
      method: 'POST'
    });
    return response.json();
  }

  async performSecurityScan(data = {}) {
    const response = await fetch(`${QUANTUM_BASE}/security/scan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async getThreatHistory(limit = 50) {
    const response = await fetch(`${QUANTUM_BASE}/security/threat-history?limit=${limit}`);
    return response.json();
  }

  async detectAllThreats(data = {}) {
    const response = await fetch(`${QUANTUM_BASE}/precision/detect-all-threats`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async detectDazzlers(data = {}) {
    const response = await fetch(`${QUANTUM_BASE}/precision/detect-dazzlers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async detectElectromagnetic(data = {}) {
    const response = await fetch(`${QUANTUM_BASE}/precision/detect-electromagnetic`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async neutralizeThreat(data) {
    const response = await fetch(`${QUANTUM_BASE}/neutralize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async getQuantumMatrix() {
    const response = await fetch(`${QUANTUM_BASE}/quantum/matrix`);
    return response.json();
  }

  async getDefenseStatus() {
    const response = await fetch(`${QUANTUM_BASE}/defense/system-status`);
    return response.json();
  }

  async getDefenseThreatHistory(limit = 50) {
    const response = await fetch(`${QUANTUM_BASE}/defense/threat-history?limit=${limit}`);
    return response.json();
  }

  async activateDefenseMonitoring() {
    const response = await fetch(`${QUANTUM_BASE}/defense/activate-monitoring`, {
      method: 'POST'
    });
    return response.json();
  }

  async getAuracastStatus() {
    const response = await fetch(`${QUANTUM_BASE}/auracast/status`);
    return response.json();
  }

  async getAuracastTransmitters() {
    const response = await fetch(`${QUANTUM_BASE}/auracast/transmitters`);
    return response.json();
  }

  async getAuracastBlocks() {
    const response = await fetch(`${QUANTUM_BASE}/auracast/blocks`);
    return response.json();
  }

  async startAuracastDetection() {
    const response = await fetch(`${QUANTUM_BASE}/auracast/start-detection`, {
      method: 'POST'
    });
    return response.json();
  }

  async stopAuracastDetection() {
    const response = await fetch(`${QUANTUM_BASE}/auracast/stop-detection`, {
      method: 'POST'
    });
    return response.json();
  }

  async blockAuracastTransmitter(transmitterId, data = {}) {
    const response = await fetch(`${QUANTUM_BASE}/auracast/block-transmitter/${transmitterId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async deleteAuracastBlock(blockId) {
    const response = await fetch(`${QUANTUM_BASE}/auracast/blocks/${blockId}`, {
      method: 'DELETE'
    });
    return response.json();
  }

  async getRealTimeThreats() {
    const response = await fetch(`${QUANTUM_BASE}/threats/real-time`);
    return response.json();
  }

  async getRealTimeAuracast() {
    const response = await fetch(`${QUANTUM_BASE}/auracast/real-time`);
    return response.json();
  }

  async getRealTimeQuantum() {
    const response = await fetch(`${QUANTUM_BASE}/quantum/real-time`);
    return response.json();
  }

  async performWirelessScan(data = {}) {
    const response = await fetch(`${QUANTUM_BASE}/wireless/scan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async getWirelessStatus() {
    const response = await fetch(`${QUANTUM_BASE}/wireless/status`);
    return response.json();
  }

  async neutralizeWirelessThreat(data) {
    const response = await fetch(`${QUANTUM_BASE}/wireless/neutralize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async activateMaximumProtection() {
    const response = await fetch(`${QUANTUM_BASE}/wireless/activate-maximum-protection`, {
      method: 'POST'
    });
    return response.json();
  }

  async getSentinelStatus() {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/status`);
    return response.json();
  }

  async detectSentinelThreat(data) {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/detect-threat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async triggerAutonomousResponse(data) {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/autonomous-response`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async investigatePurpleAI(data) {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/purple-ai/investigate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async scanCloud(data) {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/cloud/scan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async detectRansomware(data) {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/ransomware/detect`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async discoverRanger(data) {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/ranger/discover`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async analyzeUEBA(data) {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/ueba/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async getIntercomStatus() {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/intercom/status`);
    return response.json();
  }

  async broadcastIntercom(data) {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/intercom/broadcast`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async activateIntercom() {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/intercom/activate`, {
      method: 'POST'
    });
    return response.json();
  }

  async getTsunamiStatus() {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/tsunami/status`);
    return response.json();
  }

  async monitorTsunami() {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/tsunami/monitor`);
    return response.json();
  }

  async sendTsunamiAlert(data) {
    const response = await fetch(`${QUANTUM_BASE}/sentinel/tsunami/alert`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }
}

export default new QuantumApi();

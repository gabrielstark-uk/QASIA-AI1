import { API_URL } from './apiConfig';

const HARDWARE_BASE = `${API_URL}/api`;

class HardwareApi {
  async getSystemStatus() {
    const response = await fetch(`${HARDWARE_BASE}/security/system-status`);
    return response.json();
  }

  async performWirelessScan() {
    const response = await fetch(`${HARDWARE_BASE}/wireless/scan`);
    return response.json();
  }

  async getWirelessThreats() {
    const response = await fetch(`${HARDWARE_BASE}/wireless/threats`);
    return response.json();
  }

  async getAdaLaserStatus() {
    const response = await fetch(`${HARDWARE_BASE}/ada-laser/status`);
    return response.json();
  }

  async performAdaLaserScan() {
    const response = await fetch(`${HARDWARE_BASE}/ada-laser/scan`);
    return response.json();
  }

  async getAdaLaserLog() {
    const response = await fetch(`${HARDWARE_BASE}/ada-laser/log`);
    return response.json();
  }

  async destroyTarget(data) {
    const response = await fetch(`${HARDWARE_BASE}/ada-laser/destroy-target`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async areaSweep(data) {
    const response = await fetch(`${HARDWARE_BASE}/ada-laser/area-sweep`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async sendDistressSignal(data) {
    const response = await fetch(`${HARDWARE_BASE}/ada-laser/distress-signal`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async getPhoneTrackerStatus() {
    const response = await fetch(`${HARDWARE_BASE}/phone-tracker/status`);
    return response.json();
  }

  async trackPhone(data) {
    const response = await fetch(`${HARDWARE_BASE}/phone-tracker/track`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async startPhoneTrackingSession(data) {
    const response = await fetch(`${HARDWARE_BASE}/phone-tracker/start-session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async stopPhoneTrackingSession(data) {
    const response = await fetch(`${HARDWARE_BASE}/phone-tracker/stop-session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async getPhoneTrackerHistory(phoneNumber) {
    const response = await fetch(`${HARDWARE_BASE}/phone-tracker/history/${phoneNumber}`);
    return response.json();
  }
}

export default new HardwareApi();

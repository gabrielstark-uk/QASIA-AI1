import { API_URL } from './apiConfig';

const TRANSMISSION_BASE = `${API_URL}/api/transmissions`;

class TransmissionApi {
  async getDevices(radius = 10000) {
    const response = await fetch(`${TRANSMISSION_BASE}/devices?radius=${radius}`);
    return response.json();
  }

  async getSessions(status = 'all') {
    const response = await fetch(`${TRANSMISSION_BASE}/sessions?status=${status}`);
    return response.json();
  }

  async getSessionDetails(sessionId) {
    const response = await fetch(`${TRANSMISSION_BASE}/sessions/${sessionId}`);
    return response.json();
  }

  async startBroadcast(data) {
    const response = await fetch(`${TRANSMISSION_BASE}/broadcast`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async stopBroadcast(sessionId) {
    const response = await fetch(`${TRANSMISSION_BASE}/broadcast/${sessionId}`, {
      method: 'DELETE'
    });
    return response.json();
  }

  async getTelemetry(sessionId) {
    const response = await fetch(`${TRANSMISSION_BASE}/telemetry/${sessionId}`);
    return response.json();
  }

  async sendTsunamiAlert(data) {
    const response = await fetch(`${TRANSMISSION_BASE}/tsunami`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async sendIntercomBroadcast(data) {
    const response = await fetch(`${TRANSMISSION_BASE}/intercom`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async getDeviceCapabilities(deviceId) {
    const response = await fetch(`${TRANSMISSION_BASE}/devices/${deviceId}/capabilities`);
    return response.json();
  }

  async updateDeviceStatus(deviceId, data) {
    const response = await fetch(`${TRANSMISSION_BASE}/devices/${deviceId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }
}

export default new TransmissionApi();

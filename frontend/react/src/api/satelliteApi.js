import { API_URL } from './apiConfig';

const SATELLITE_BASE = `${API_URL}/api`;

class SatelliteApi {
  async trackDevice(data) {
    const response = await fetch(`${SATELLITE_BASE}/satellite/track-device`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async activateLostMode(data) {
    const response = await fetch(`${SATELLITE_BASE}/satellite/activate-lost-mode`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async getDeviceStatus(deviceId) {
    const response = await fetch(`${SATELLITE_BASE}/satellite/device-status/${deviceId}`);
    return response.json();
  }

  async addKnownFace(data) {
    const response = await fetch(`${SATELLITE_BASE}/facial/add-known-face`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async detectFaces(data) {
    const response = await fetch(`${SATELLITE_BASE}/facial/detect-faces`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async getDetectionHistory(limit = 50) {
    const response = await fetch(`${SATELLITE_BASE}/satellite/detection-history?limit=${limit}`);
    return response.json();
  }

  async getTrackingData() {
    const response = await fetch(`${SATELLITE_BASE}/satellites/tracking`);
    return response.json();
  }

  async getSatelliteData() {
    const response = await fetch(`${SATELLITE_BASE}/satellites/data`);
    return response.json();
  }

  async getSystemStatus() {
    const response = await fetch(`${SATELLITE_BASE}/satellite/system-status`);
    return response.json();
  }
}

export default new SatelliteApi();

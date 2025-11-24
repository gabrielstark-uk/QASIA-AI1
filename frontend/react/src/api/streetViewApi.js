import { API_URL } from './apiConfig';

const STREET_BASE = `${API_URL}/api/street`;

class StreetViewApi {
  async getFeeds() {
    const response = await fetch(`${STREET_BASE}/feeds`);
    return response.json();
  }

  async getFeed(feedId) {
    const response = await fetch(`${STREET_BASE}/feed/${feedId}`);
    return response.json();
  }

  async getDevices() {
    const response = await fetch(`${STREET_BASE}/devices`);
    return response.json();
  }

  async triggerEmergency(deviceId, data) {
    const response = await fetch(`${STREET_BASE}/emergency/${deviceId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async getLiveFrame(feedId) {
    const response = await fetch(`${STREET_BASE}/live-frame/${feedId}`);
    return response.blob();
  }

  async getSnapshot(feedId) {
    const response = await fetch(`${STREET_BASE}/snapshot/${feedId}`);
    return response.blob();
  }

  async getSystemStatus() {
    const response = await fetch(`${STREET_BASE}/system-status`);
    return response.json();
  }

  getLiveStreamUrl(feedId) {
    return `${STREET_BASE}/live-frame/${feedId}`;
  }
}

export default new StreetViewApi();

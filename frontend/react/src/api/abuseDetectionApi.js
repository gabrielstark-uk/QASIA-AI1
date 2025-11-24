import { API_URL } from './apiConfig';

const ABUSE_BASE = `${API_URL}/api/abuse-detection`;

class AbuseDetectionApi {
  async analyzeAudio(data) {
    const response = await fetch(`${ABUSE_BASE}/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async getStatus() {
    const response = await fetch(`${ABUSE_BASE}/status`);
    return response.json();
  }

  async getRecentDetections(limit = 50) {
    const response = await fetch(`${ABUSE_BASE}/recent?limit=${limit}`);
    return response.json();
  }

  async getReports(filters = {}) {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${ABUSE_BASE}/reports?${params}`);
    return response.json();
  }

  async monitorAudio(data) {
    const response = await fetch(`${ABUSE_BASE}/monitor-audio`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async sendEmergencyAlert(data) {
    const response = await fetch(`${ABUSE_BASE}/emergency-alert`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async getStatistics(timeRange = '24h') {
    const response = await fetch(`${ABUSE_BASE}/statistics?timeRange=${timeRange}`);
    return response.json();
  }

  async configure(data) {
    const response = await fetch(`${ABUSE_BASE}/configure`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }
}

export default new AbuseDetectionApi();

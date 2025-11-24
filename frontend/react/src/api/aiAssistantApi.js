import { API_URL } from './apiConfig';

const AI_BASE = `${API_URL}/api/ai`;

class AIAssistantApi {
  async processCommand(data) {
    const response = await fetch(`${AI_BASE}/process-command`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async sendCommand(data) {
    const response = await fetch(`${AI_BASE}/command`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async getStatus() {
    const response = await fetch(`${AI_BASE}/status`);
    return response.json();
  }

  async getConversationHistory(limit = 50) {
    const response = await fetch(`${AI_BASE}/conversation-history?limit=${limit}`);
    return response.json();
  }

  async synthesizeSpeech(data) {
    const response = await fetch(`${AI_BASE}/synthesize-speech`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.blob();
  }

  async getVoiceSettings() {
    const response = await fetch(`${AI_BASE}/voice-settings`);
    return response.json();
  }

  async updateVoiceSettings(data) {
    const response = await fetch(`${AI_BASE}/voice-settings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }
}

export default new AIAssistantApi();

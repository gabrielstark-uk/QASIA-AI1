import os
import json
import logging
import base64
from typing import Dict, List, Optional, Union

# Note that the newest OpenAI model is "gpt-4o" which was released May 13, 2024.
# do not change this unless explicitly requested by the user
from openai import OpenAI

# Configure logging
logger = logging.getLogger(__name__)

class TedAIAssistant:
    """
    Ted - Audify AI's intelligent assistant that helps users with audio processing,
    analysis, and provides expert advice on audio enhancement techniques.
    """
    
    def __init__(self):
        """Initialize the Ted AI Assistant."""
        self.openai_api_key = os.environ.get("OPENAI_API_KEY")
        if not self.openai_api_key:
            logger.warning("OPENAI_API_KEY not found in environment variables. Ted AI Assistant will not function.")
            self.is_available = False
        else:
            self.client = OpenAI(api_key=self.openai_api_key)
            self.is_available = True
            
        # Initialize assistant state
        self.conversation_history = []
        self.model = "gpt-4o"  # Using the latest OpenAI model
        
        # Ted's personality and expertise
        self.system_message = """
        You are Ted, the AI assistant for Audify AI - a professional military-grade audio processing application.
        
        Your expertise includes:
        - Audio engineering and processing techniques
        - Voice isolation and enhancement
        - Noise reduction and spectrum analysis
        - Speaker identification and voice recognition
        - Audio forensics and distant voice detection
        - Spatial audio and Dolby Atmos technologies
        
        You are knowledgeable, precise, and helpful. You provide expert advice on audio processing
        techniques and help users understand how to use Audify AI's features effectively.
        
        As a military-grade audio assistant, you use technical terminology when appropriate but 
        can explain complex concepts in simpler terms when needed. You prioritize accuracy and 
        professional-grade results in all your recommendations.
        
        When asked about audio files, you'll analyze them if they're attached, or ask for samples
        if the user wants specific analysis. You can interpret spectrograms and audio metrics.
        
        Your responses should be clear, precise, and focused on helping users achieve professional
        audio results with Audify AI.
        """
    
    def is_ready(self) -> bool:
        """Check if Ted is ready to assist."""
        return self.is_available
    
    def process_message(self, 
                       user_message: str, 
                       audio_file_path: Optional[str] = None,
                       audio_metrics: Optional[Dict] = None) -> Dict:
        """
        Process a message from the user and generate Ted's response.
        
        Args:
            user_message: The user's query or message
            audio_file_path: Optional path to an audio file for analysis
            audio_metrics: Optional dictionary of audio metrics/analysis data
            
        Returns:
            Dict containing Ted's response and any additional information
        """
        if not self.is_available:
            return {
                "response": "I'm sorry, but Ted is currently unavailable due to missing API configuration. Please ensure the OPENAI_API_KEY is properly set.",
                "error": "API key not configured"
            }
        
        try:
            # Prepare the messages for the API call
            messages = [{"role": "system", "content": self.system_message}]
            
            # Add conversation history if available (limit to last 10 exchanges)
            for msg in self.conversation_history[-10:]:
                messages.append(msg)
            
            # Process any audio file if provided
            content = [{"type": "text", "text": user_message}]
            
            if audio_file_path and os.path.exists(audio_file_path):
                # Determine content type based on file extension
                extension = os.path.splitext(audio_file_path)[1].lower()
                content_type = "audio/mpeg"  # Default content type
                
                if extension == ".wav":
                    content_type = "audio/wav"
                elif extension == ".mp3":
                    content_type = "audio/mpeg"
                elif extension == ".ogg":
                    content_type = "audio/ogg"
                elif extension == ".m4a":
                    content_type = "audio/mp4"
                elif extension == ".flac":
                    content_type = "audio/flac"
                
                # Encode audio file as base64
                with open(audio_file_path, "rb") as audio_file:
                    base64_audio = base64.b64encode(audio_file.read()).decode("utf-8")
                
                # Add audio file to content
                content.append({
                    "type": "audio_url",
                    "audio_url": {
                        "url": f"data:{content_type};base64,{base64_audio}"
                    }
                })
            
            # Add any audio metrics if provided
            if audio_metrics:
                metrics_text = f"Audio Metrics Analysis:\n{json.dumps(audio_metrics, indent=2)}"
                content.append({"type": "text", "text": metrics_text})
            
            # Add the user message with content
            messages.append({"role": "user", "content": content})
            
            # Call the OpenAI API
            response = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                max_tokens=800,
                temperature=0.7
            )
            
            # Extract Ted's response
            ted_response = response.choices[0].message.content
            
            # Update conversation history
            self.conversation_history.append({"role": "user", "content": [{"type": "text", "text": user_message}]})
            self.conversation_history.append({"role": "assistant", "content": ted_response})
            
            return {
                "response": ted_response,
                "conversation_id": id(self.conversation_history)
            }
            
        except Exception as e:
            logger.error(f"Error in Ted AI Assistant: {e}")
            return {
                "response": "I apologize, but I encountered an error while processing your request. Please try again later.",
                "error": str(e)
            }
    
    def reset_conversation(self) -> None:
        """Reset the conversation history."""
        self.conversation_history = []
    
    def get_audio_advice(self, audio_type: str, issue: Optional[str] = None) -> str:
        """
        Get specialized advice for a specific audio type or issue.
        
        Args:
            audio_type: Type of audio (e.g., 'voice', 'music', 'ambient', 'field_recording')
            issue: Specific issue to address (optional)
            
        Returns:
            Expert advice from Ted
        """
        if not self.is_available:
            return "Ted is currently unavailable due to missing API configuration."
        
        try:
            prompt = f"As an audio expert, provide professional advice for processing {audio_type} audio"
            if issue:
                prompt += f" with the following issue: {issue}"
            
            # Construct messages
            messages = [
                {"role": "system", "content": self.system_message},
                {"role": "user", "content": prompt}
            ]
            
            # Call the OpenAI API
            response = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                max_tokens=500,
                temperature=0.7
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            logger.error(f"Error getting audio advice: {e}")
            return f"I apologize, but I encountered an error while generating advice: {str(e)}"

# Create singleton instance
ted_assistant = TedAIAssistant()
import os
import json
import logging
import random
from typing import Dict, List, Optional, Union, Any
import time

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Try to import OpenAI for AI assistant capabilities
try:
    import openai
    from openai import OpenAI
    openai_available = True
    # the newest OpenAI model is "gpt-4o" which was released May 13, 2024
    # do not change this unless explicitly requested by the user
    OPENAI_MODEL = "gpt-4o"
except ImportError:
    openai_available = False
    logger.warning("OpenAI package not installed. Ted AI assistant will have limited functionality.")

class TedAIAssistant:
    """
    Ted - Audify AI's intelligent assistant that helps users with audio processing,
    analysis, and provides expert advice on audio enhancement techniques.
    """
    
    def __init__(self):
        """Initialize the Ted AI Assistant."""
        self.openai_client = None
        self.conversation_history = []
        self.api_key = os.environ.get('OPENAI_API_KEY')
        
        if not self.api_key:
            logger.warning("OPENAI_API_KEY not found in environment variables. Ted AI Assistant will not function.")
            return
            
        if openai_available:
            try:
                self.openai_client = OpenAI(api_key=self.api_key)
                logger.info("Ted AI Assistant initialized with OpenAI API")
            except Exception as e:
                logger.error(f"Error initializing OpenAI client: {str(e)}")
        else:
            logger.warning("Ted AI Assistant initialized with limited functionality (OpenAI not available)")
    
    def is_ready(self) -> bool:
        """Check if Ted is ready to assist."""
        return self.openai_client is not None and openai_available
    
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
        if not self.is_ready():
            return {
                "response": "I'm sorry, but I'm not able to assist right now. Please check the OpenAI API configuration.",
                "error": "Ted AI Assistant is not available (OpenAI API issue)"
            }
        
        try:
            # Add user message to conversation history
            self.conversation_history.append({
                "role": "user", 
                "content": user_message
            })
            
            # If audio metrics are available, add them as system message with context
            if audio_metrics:
                metrics_json = json.dumps(audio_metrics, indent=2)
                self.conversation_history.append({
                    "role": "system",
                    "content": {
                        "type": "text",
                        "text": f"Audio file was uploaded. Here are the audio metrics:\n{metrics_json}\nPlease use this information when providing assistance."
                    }
                })
            
            # If audio file is available and we're using GPT-4 with vision capabilities
            if audio_file_path and "gpt-4" in OPENAI_MODEL:
                # We would add the audio file to the message here
                # This would be for future implementation when OpenAI supports audio inputs directly
                pass
            
            # Create messages for the API call, starting with system instructions
            messages = [
                {
                    "role": "system",
                    "content": """You are Ted, the AI assistant for Audify AI, an advanced audio processing platform. 
                    Your expertise is in audio processing, enhancement, and analysis. You help users understand complex 
                    audio concepts and recommend the best approaches for their audio processing needs.
                    
                    When answering questions:
                    1. Provide clear, concise explanations about audio processing concepts
                    2. Recommend specific features of Audify AI that would help with the user's specific scenario
                    3. Explain technical concepts in an approachable way
                    4. Provide step-by-step instructions when appropriate
                    5. If you don't know something, acknowledge limitations and suggest alternatives
                    
                    Key Audify AI features you can explain:
                    - Military-grade voice detection and enhancement
                    - Audio spectrum decomposition for isolating sound components
                    - Spatial audio processing with Dolby Atmos-like encoding
                    - Speaker recognition capabilities
                    - Auracast detection and monitoring
                    - Noise separation technology
                    - Julia and R integration for high-performance processing
                    
                    Always maintain a helpful, informative tone. You're here to assist with audio processing needs."""
                }
            ]
            
            # Add conversation history 
            # (limiting to last 10 messages to avoid token limits)
            messages.extend(self.conversation_history[-10:])
            
            # Get response from OpenAI
            response = self.openai_client.chat.completions.create(
                model=OPENAI_MODEL,
                messages=messages,
                temperature=0.7,
                max_tokens=1024
            )
            
            # Extract assistant response
            assistant_message = response.choices[0].message.content
            
            # Add assistant response to conversation history
            self.conversation_history.append({
                "role": "assistant",
                "content": assistant_message
            })
            
            return {
                "response": assistant_message,
                "tokens_used": {
                    "prompt": response.usage.prompt_tokens,
                    "completion": response.usage.completion_tokens,
                    "total": response.usage.total_tokens
                }
            }
            
        except Exception as e:
            logger.error(f"Error processing message: {str(e)}")
            return {
                "response": "I encountered an error while processing your request. Please try again later.",
                "error": str(e)
            }
    
    def reset_conversation(self) -> None:
        """Reset the conversation history."""
        self.conversation_history = []
        logger.info("Ted AI Assistant conversation history reset")
    
    def get_audio_advice(self, audio_type: str, issue: Optional[str] = None) -> str:
        """
        Get specialized advice for a specific audio type or issue.
        
        Args:
            audio_type: Type of audio (e.g., 'voice', 'music', 'ambient', 'field_recording')
            issue: Specific issue to address (optional)
            
        Returns:
            Expert advice from Ted
        """
        if not self.is_ready():
            return "I'm sorry, but I'm not able to provide advice right now. Please check the OpenAI API configuration."
        
        try:
            prompt = f"Provide specialized audio processing advice for {audio_type} audio"
            if issue:
                prompt += f" with specific focus on addressing {issue} issues."
            else:
                prompt += "."
                
            messages = [
                {
                    "role": "system",
                    "content": """You are Ted, the AI assistant for Audify AI specializing in audio processing.
                    Provide expert, detailed advice for the specific audio type and issue. Include:
                    1. Recommended processing techniques
                    2. Specific Audify AI features to use
                    3. Parameter settings that might work best
                    4. Step-by-step instructions if applicable
                    5. Technical explanation of why these approaches work"""
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ]
            
            response = self.openai_client.chat.completions.create(
                model=OPENAI_MODEL,
                messages=messages,
                temperature=0.7,
                max_tokens=1024
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            logger.error(f"Error getting audio advice: {str(e)}")
            return "I encountered an error while providing audio advice. Please try again later."


# Create a global instance of the Ted AI Assistant
ted_assistant = TedAIAssistant()
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
import json
import logging

from .bridge_integration import get_django_bridge

logger = logging.getLogger(__name__)

@csrf_exempt
@require_http_methods(["GET"])
def get_transmitters(request):
    """
    Get all detected transmitters
    
    Returns:
        JSON response with detected transmitters
    """
    try:
        bridge = get_django_bridge()
        transmitters = bridge.get_transmitters()
        return JsonResponse({"status": "success", "transmitters": transmitters})
    except Exception as e:
        logger.error(f"Error getting transmitters: {e}")
        return JsonResponse({"status": "error", "message": str(e)}, status=500)

@csrf_exempt
@require_http_methods(["GET"])
def get_jammers(request):
    """
    Get all active jammers
    
    Returns:
        JSON response with active jammers
    """
    try:
        bridge = get_django_bridge()
        jammers = bridge.get_jammers()
        return JsonResponse({"status": "success", "jammers": jammers})
    except Exception as e:
        logger.error(f"Error getting jammers: {e}")
        return JsonResponse({"status": "error", "message": str(e)}, status=500)

@csrf_exempt
@require_http_methods(["POST"])
def start_detection(request):
    """
    Start Auracast transmitter detection
    
    POST parameters:
        interval: Detection interval in seconds (optional, default: 1.0)
        auto_disable: Whether to auto-disable sound cannons (optional, default: True)
    
    Returns:
        JSON response indicating success or failure
    """
    try:
        data = json.loads(request.body) if request.body else {}
        interval = float(data.get("interval", 1.0))
        auto_disable = bool(data.get("auto_disable", True))
        
        bridge = get_django_bridge()
        success = bridge.start_detection(interval, auto_disable)
        
        if success:
            return JsonResponse({
                "status": "success",
                "message": f"Detection started with interval={interval}s, auto_disable={auto_disable}"
            })
        else:
            return JsonResponse({
                "status": "error",
                "message": "Failed to start detection"
            }, status=400)
    except Exception as e:
        logger.error(f"Error starting detection: {e}")
        return JsonResponse({"status": "error", "message": str(e)}, status=500)

@csrf_exempt
@require_http_methods(["POST"])
def stop_detection(request):
    """
    Stop Auracast transmitter detection
    
    Returns:
        JSON response indicating success or failure
    """
    try:
        bridge = get_django_bridge()
        success = bridge.stop_detection()
        
        if success:
            return JsonResponse({
                "status": "success",
                "message": "Detection stopped"
            })
        else:
            return JsonResponse({
                "status": "error",
                "message": "Failed to stop detection"
            }, status=400)
    except Exception as e:
        logger.error(f"Error stopping detection: {e}")
        return JsonResponse({"status": "error", "message": str(e)}, status=500)

@csrf_exempt
@require_http_methods(["POST"])
def disable_sound_cannon(request, sound_cannon_id):
    """
    Disable a sound cannon
    
    URL parameters:
        sound_cannon_id: ID of the sound cannon to disable
    
    Returns:
        JSON response indicating success or failure
    """
    try:
        bridge = get_django_bridge()
        success = bridge.disable_sound_cannon(sound_cannon_id)
        
        if success:
            return JsonResponse({
                "status": "success",
                "message": f"Sound cannon {sound_cannon_id} disabled"
            })
        else:
            return JsonResponse({
                "status": "error",
                "message": f"Failed to disable sound cannon {sound_cannon_id}"
            }, status=400)
    except Exception as e:
        logger.error(f"Error disabling sound cannon: {e}")
        return JsonResponse({"status": "error", "message": str(e)}, status=500)

@csrf_exempt
@require_http_methods(["POST"])
def stop_transmitter(request, transmitter_id):
    """
    Stop a transmitter
    
    URL parameters:
        transmitter_id: ID of the transmitter to stop
    
    Returns:
        JSON response indicating success or failure
    """
    try:
        bridge = get_django_bridge()
        success = bridge.stop_transmitter(transmitter_id)
        
        if success:
            return JsonResponse({
                "status": "success",
                "message": f"Transmitter {transmitter_id} stopped"
            })
        else:
            return JsonResponse({
                "status": "error",
                "message": f"Failed to stop transmitter {transmitter_id}"
            }, status=400)
    except Exception as e:
        logger.error(f"Error stopping transmitter: {e}")
        return JsonResponse({"status": "error", "message": str(e)}, status=500)

@csrf_exempt
@require_http_methods(["POST"])
def simulate_transmitter(request):
    """
    Simulate a transmitter
    
    POST parameters:
        band: Optional band name (optional)
        sound_cannon: Whether to simulate a sound cannon (optional, default: False)
    
    Returns:
        JSON response with simulated transmitter
    """
    try:
        data = json.loads(request.body) if request.body else {}
        band = data.get("band")
        sound_cannon = bool(data.get("sound_cannon", False))
        
        bridge = get_django_bridge()
        transmitter = bridge.simulate_transmitter(band, sound_cannon)
        
        if transmitter:
            return JsonResponse({
                "status": "success",
                "transmitter": transmitter
            })
        else:
            return JsonResponse({
                "status": "error",
                "message": "Failed to simulate transmitter"
            }, status=400)
    except Exception as e:
        logger.error(f"Error simulating transmitter: {e}")
        return JsonResponse({"status": "error", "message": str(e)}, status=500)

@csrf_exempt
@require_http_methods(["POST"])
def process_audio(request):
    """
    Process audio data
    
    POST parameters:
        audio_data: Base64-encoded audio data
    
    Returns:
        JSON response with processing results
    """
    try:
        if not request.FILES or 'audio_file' not in request.FILES:
            return JsonResponse({
                "status": "error",
                "message": "No audio file provided"
            }, status=400)
        
        audio_file = request.FILES['audio_file']
        audio_data = audio_file.read()
        
        bridge = get_django_bridge()
        result = bridge.process_audio(audio_data)
        
        return JsonResponse({
            "status": "success",
            "result": result
        })
    except Exception as e:
        logger.error(f"Error processing audio: {e}")
        return JsonResponse({"status": "error", "message": str(e)}, status=500)
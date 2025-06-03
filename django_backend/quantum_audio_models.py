"""
Django Models for Quantum Audio Master
Real-time audio processing with quantum algorithms backed by Ada and Julia
"""

from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid
import os


class AudioProcessingSession(models.Model):
    """Track audio processing sessions with quantum parameters"""
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # Audio file information
    original_filename = models.CharField(max_length=255)
    file_size_bytes = models.BigIntegerField()
    duration_seconds = models.FloatField()
    sample_rate = models.IntegerField()
    channels = models.IntegerField(default=1)
    
    # Processing parameters
    voice_amplification = models.FloatField(
        validators=[MinValueValidator(0.1), MaxValueValidator(10.0)],
        default=2.0
    )
    noise_reduction_level = models.FloatField(
        validators=[MinValueValidator(0.0), MaxValueValidator(1.0)],
        default=0.7
    )
    spatial_enhancement = models.FloatField(
        validators=[MinValueValidator(0.0), MaxValueValidator(1.0)],
        default=0.5
    )
    quantum_precision = models.FloatField(
        validators=[MinValueValidator(0.0), MaxValueValidator(1.0)],
        default=0.8
    )
    
    # Processing results
    processing_status = models.CharField(
        max_length=20,
        choices=[
            ('pending', 'Pending'),
            ('processing', 'Processing'),
            ('completed', 'Completed'),
            ('failed', 'Failed'),
        ],
        default='pending'
    )
    processing_time_ms = models.FloatField(null=True, blank=True)
    quantum_confidence = models.FloatField(null=True, blank=True)
    noise_reduction_db = models.FloatField(null=True, blank=True)
    voice_enhancement_factor = models.FloatField(null=True, blank=True)
    
    # File paths
    original_file_path = models.CharField(max_length=500)
    processed_file_path = models.CharField(max_length=500, null=True, blank=True)
    
    class Meta:
        ordering = ['-created_at']
        
    def __str__(self):
        return f"Audio Session {self.id} - {self.original_filename}"


class QuantumProcessingMetrics(models.Model):
    """Detailed metrics from quantum audio processing"""
    
    session = models.OneToOneField(AudioProcessingSession, on_delete=models.CASCADE)
    
    # Ada processing metrics
    ada_processing_time_ms = models.FloatField(null=True, blank=True)
    ada_validation_status = models.BooleanField(default=False)
    ada_safety_checks_passed = models.IntegerField(default=0)
    ada_formal_verification_passed = models.BooleanField(default=False)
    
    # Julia computing metrics
    julia_processing_time_ms = models.FloatField(null=True, blank=True)
    julia_fft_operations = models.IntegerField(default=0)
    julia_parallel_threads = models.IntegerField(default=1)
    julia_memory_usage_mb = models.FloatField(null=True, blank=True)
    julia_gpu_acceleration_used = models.BooleanField(default=False)
    
    # Frequency analysis
    frequency_response_data = models.JSONField(default=dict)
    voice_frequency_enhancement = models.JSONField(default=dict)
    noise_spectrum_analysis = models.JSONField(default=dict)
    
    # Quality metrics
    signal_to_noise_ratio_db = models.FloatField(null=True, blank=True)
    dynamic_range_db = models.FloatField(null=True, blank=True)
    harmonic_distortion_percent = models.FloatField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Metrics for {self.session.original_filename}"


class FaustStreamProcessingConfig(models.Model):
    """Configuration for Faust real-time stream processing"""
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=100)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    
    # Stream configuration
    kafka_topic_input = models.CharField(max_length=100, default='audio-input-stream')
    kafka_topic_output = models.CharField(max_length=100, default='audio-output-stream')
    kafka_broker_url = models.CharField(max_length=255, default='localhost:9092')
    
    # Processing parameters
    buffer_size = models.IntegerField(default=4096)
    sample_rate = models.IntegerField(default=44100)
    processing_window_ms = models.FloatField(default=100.0)
    
    # Quantum processing settings
    quantum_processing_enabled = models.BooleanField(default=True)
    ada_safety_checks_enabled = models.BooleanField(default=True)
    julia_gpu_acceleration = models.BooleanField(default=False)
    
    # Performance settings
    max_latency_ms = models.FloatField(default=50.0)
    worker_concurrency = models.IntegerField(default=4)
    
    is_active = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"Faust Config: {self.name}"
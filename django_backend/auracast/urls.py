from django.urls import path
from . import views

app_name = 'auracast'

urlpatterns = [
    # Transmitter APIs
    path('transmitters/', views.get_transmitters, name='get_transmitters'),
    path('jammers/', views.get_jammers, name='get_jammers'),
    path('start/', views.start_detection, name='start_detection'),
    path('stop/', views.stop_detection, name='stop_detection'),
    path('disable-sound-cannon/<str:sound_cannon_id>/', views.disable_sound_cannon, name='disable_sound_cannon'),
    path('stop-transmitter/<str:transmitter_id>/', views.stop_transmitter, name='stop_transmitter'),
    path('simulate/', views.simulate_transmitter, name='simulate_transmitter'),
    path('process-audio/', views.process_audio, name='process_audio'),
]
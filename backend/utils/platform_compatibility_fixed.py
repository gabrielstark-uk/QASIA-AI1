"""
Platform Compatibility Module for Audify AI

This module provides utilities to detect platform architecture and optimize
performance for different CPU architectures, particularly:
- Apple Silicon (M1/M2/M3 chips)
- x86/x64 Intel/AMD processors
- ARM-based devices

The module helps ensure consistent performance across platforms by:
1. Detecting the current architecture
2. Adjusting processing parameters based on architecture
3. Providing fallback mechanisms for unsupported features
4. Optimizing memory usage for platform-specific constraints
"""

import os
import platform
import sys
import logging
import subprocess
import multiprocessing
from typing import Dict, Tuple, Optional, List, Union

# Configure logging
logger = logging.getLogger(__name__)

# Constants for platform types
PLATFORM_WINDOWS = "windows"
PLATFORM_MACOS = "macos"
PLATFORM_LINUX = "linux"
PLATFORM_OTHER = "other"

# Constants for architecture types
ARCH_X86 = "x86"
ARCH_X64 = "x64"
ARCH_ARM = "arm"
ARCH_ARM64 = "arm64"
ARCH_APPLE_SILICON = "apple_silicon"
ARCH_OTHER = "other"

# Cache for platform detection results
_platform_cache = None
_architecture_cache = None
_capability_cache = {}
_cpu_info_cache = None


def detect_platform() -> str:
    """
    Detect the current operating system platform.
    
    Returns:
        str: One of PLATFORM_* constants
    """
    global _platform_cache
    
    if _platform_cache is not None:
        return _platform_cache
    
    system = platform.system().lower()
    
    if system == "windows":
        _platform_cache = PLATFORM_WINDOWS
    elif system == "darwin":
        _platform_cache = PLATFORM_MACOS
    elif system == "linux":
        _platform_cache = PLATFORM_LINUX
    else:
        _platform_cache = PLATFORM_OTHER
        
    logger.info(f"Detected platform: {_platform_cache}")
    return _platform_cache


def detect_architecture() -> str:
    """
    Detect the CPU architecture of the current system.
    
    Returns:
        str: One of ARCH_* constants
    """
    global _architecture_cache
    
    if _architecture_cache is not None:
        return _architecture_cache
    
    machine = platform.machine().lower()
    system = platform.system().lower()
    
    # Detect Apple Silicon specifically
    if system == "darwin" and machine in ["arm64", "aarch64"]:
        try:
            # Check if Rosetta is being used
            output = subprocess.check_output(["sysctl", "-n", "sysctl.proc_translated"]).decode().strip()
            if output == "0":
                _architecture_cache = ARCH_APPLE_SILICON
            else:
                _architecture_cache = ARCH_X64  # Running under Rosetta
        except (subprocess.SubprocessError, FileNotFoundError):
            # If we can't determine, assume native
            _architecture_cache = ARCH_APPLE_SILICON
    
    # Standard architecture detection
    elif machine in ["x86_64", "amd64"]:
        _architecture_cache = ARCH_X64
    elif machine in ["i386", "i686", "x86"]:
        _architecture_cache = ARCH_X86
    elif machine in ["arm64", "aarch64"]:
        _architecture_cache = ARCH_ARM64
    elif machine.startswith("arm"):
        _architecture_cache = ARCH_ARM
    else:
        _architecture_cache = ARCH_OTHER
    
    logger.info(f"Detected architecture: {_architecture_cache}")
    return _architecture_cache


def get_cpu_info() -> Dict[str, Union[str, int, float]]:
    """
    Get detailed CPU information.
    
    Returns:
        dict: CPU information including cores, threads, and model
    """
    global _cpu_info_cache
    
    if _cpu_info_cache is not None:
        return _cpu_info_cache
    
    info = {
        "physical_cores": multiprocessing.cpu_count(),
        "logical_cores": os.cpu_count() or multiprocessing.cpu_count(),
        "model": "Unknown",
        "vendor": "Unknown",
        "frequency_mhz": 0,
    }
    
    try:
        if detect_platform() == PLATFORM_MACOS:
            # MacOS CPU info
            try:
                model = subprocess.check_output(["sysctl", "-n", "machdep.cpu.brand_string"]).decode().strip()
                vendor = subprocess.check_output(["sysctl", "-n", "machdep.cpu.vendor"]).decode().strip()
                freq = subprocess.check_output(["sysctl", "-n", "hw.cpufrequency"]).decode().strip()
                
                info["model"] = model
                info["vendor"] = vendor
                try:
                    info["frequency_mhz"] = int(freq) / 1000000
                except ValueError:
                    pass
            except Exception as e:
                logger.warning(f"Error getting MacOS CPU info: {e}")
            
        elif detect_platform() == PLATFORM_LINUX:
            # Linux CPU info from /proc/cpuinfo
            try:
                with open("/proc/cpuinfo", "r") as f:
                    cpuinfo = f.read()
                
                for line in cpuinfo.split("\n"):
                    if "model name" in line:
                        info["model"] = line.split(":")[1].strip()
                        break
                
                # For ARM processors, the format might be different
                if info["model"] == "Unknown" and detect_architecture() in [ARCH_ARM, ARCH_ARM64]:
                    for line in cpuinfo.split("\n"):
                        if "Processor" in line:
                            info["model"] = line.split(":")[1].strip()
                            break
            except Exception as e:
                logger.warning(f"Error getting Linux CPU info: {e}")
    except Exception as e:
        logger.warning(f"Error getting CPU info: {e}")
    
    _cpu_info_cache = info
    return info


def check_capability(capability_name: str) -> bool:
    """
    Check if a specific capability is available on the current system.
    
    Args:
        capability_name: Name of the capability to check
        
    Returns:
        bool: True if the capability is supported, False otherwise
    """
    if capability_name in _capability_cache:
        return _capability_cache[capability_name]
    
    # Default result is False
    result = False
    
    # CPU-specific capabilities
    if capability_name == "avx":
        result = _check_avx_support()
    elif capability_name == "avx2":
        result = _check_avx2_support()
    elif capability_name == "neon":
        result = _check_neon_support()
    elif capability_name == "sse4":
        result = _check_sse4_support()
    # Memory capabilities
    elif capability_name == "high_memory":
        result = _check_high_memory_support()
    # Parallel processing
    elif capability_name == "multicore":
        result = multiprocessing.cpu_count() > 1
    
    _capability_cache[capability_name] = result
    return result


def _check_avx_support() -> bool:
    """
    Check if the CPU supports AVX instructions (x86/x64 specific).
    
    Returns:
        bool: True if AVX is supported
    """
    if detect_architecture() not in [ARCH_X86, ARCH_X64]:
        return False
    
    try:
        if detect_platform() == PLATFORM_LINUX:
            # Linux check using /proc/cpuinfo
            try:
                with open("/proc/cpuinfo", "r") as f:
                    for line in f:
                        if line.startswith("flags"):
                            return "avx" in line.split()
                return False
            except Exception as e:
                logger.warning(f"Error checking Linux AVX support: {e}")
                return False
            
        elif detect_platform() == PLATFORM_MACOS:
            # macOS check using sysctl
            try:
                output = subprocess.check_output(["sysctl", "-n", "machdep.cpu.features"]).decode()
                return "AVX" in output.split()
            except Exception as e:
                logger.warning(f"Error checking MacOS AVX support: {e}")
                return False
                
        # For Windows, assume newer processors support AVX
        # This is a fallback when we can't properly detect
        if detect_platform() == PLATFORM_WINDOWS:
            try:
                cpu_info = platform.processor()
                # Most Intel CPUs from Sandy Bridge (2011) onwards support AVX
                if "Intel" in cpu_info and any(x in cpu_info for x in ["i5", "i7", "i9", "Xeon"]):
                    # Rough heuristic for modern enough Intel CPU
                    return True
                elif "AMD" in cpu_info and ("Ryzen" in cpu_info or "FX" in cpu_info):
                    # Rough heuristic for modern enough AMD CPU
                    return True
                return False
            except Exception as e:
                logger.warning(f"Error checking Windows AVX support: {e}")
                return False
    except Exception as e:
        logger.warning(f"Error checking AVX support: {e}")
    
    return False


def _check_avx2_support() -> bool:
    """Check if the CPU supports AVX2 instructions"""
    if detect_architecture() not in [ARCH_X86, ARCH_X64]:
        return False
    
    try:
        if detect_platform() == PLATFORM_LINUX:
            try:
                with open("/proc/cpuinfo", "r") as f:
                    for line in f:
                        if line.startswith("flags"):
                            return "avx2" in line.split()
                return False
            except Exception as e:
                logger.warning(f"Error checking Linux AVX2 support: {e}")
                return False
                
        elif detect_platform() == PLATFORM_MACOS:
            try:
                output = subprocess.check_output(["sysctl", "-n", "machdep.cpu.features"]).decode()
                return "AVX2" in output.split()
            except Exception as e:
                logger.warning(f"Error checking MacOS AVX2 support: {e}")
                return False
                
        # For Windows, use a rough heuristic based on CPU model
        elif detect_platform() == PLATFORM_WINDOWS:
            try:
                cpu_info = platform.processor()
                # AVX2 is available in Haswell (2013) and newer Intel CPUs
                # or Excavator and newer AMD CPUs
                if "Intel" in cpu_info and any(x in cpu_info for x in ["i5", "i7", "i9", "Xeon"]):
                    # This is a rough estimate - not all i5/i7 CPUs have AVX2
                    return True
                elif "AMD" in cpu_info and "Ryzen" in cpu_info:
                    # All Ryzen CPUs have AVX2
                    return True
                return False
            except Exception as e:
                logger.warning(f"Error checking Windows AVX2 support: {e}")
                return False
    except Exception as e:
        logger.warning(f"Error checking AVX2 support: {e}")
        
    return False


def _check_neon_support() -> bool:
    """Check if the CPU supports ARM NEON instructions"""
    arch = detect_architecture()
    if arch not in [ARCH_ARM, ARCH_ARM64, ARCH_APPLE_SILICON]:
        return False
    
    # All ARM64 and Apple Silicon have NEON
    if arch in [ARCH_ARM64, ARCH_APPLE_SILICON]:
        return True
    
    # For 32-bit ARM, we need to check
    try:
        if detect_platform() == PLATFORM_LINUX:
            try:
                with open("/proc/cpuinfo", "r") as f:
                    for line in f:
                        if line.startswith("Features"):
                            return "neon" in line.lower().split()
                return False
            except Exception as e:
                logger.warning(f"Error checking Linux NEON support: {e}")
                return False
    except Exception as e:
        logger.warning(f"Error checking NEON support: {e}")
    
    return False


def _check_sse4_support() -> bool:
    """Check if the CPU supports SSE4 instructions"""
    if detect_architecture() not in [ARCH_X86, ARCH_X64]:
        return False
    
    try:
        if detect_platform() == PLATFORM_LINUX:
            try:
                with open("/proc/cpuinfo", "r") as f:
                    for line in f:
                        if line.startswith("flags"):
                            return "sse4_1" in line.split() and "sse4_2" in line.split()
                return False
            except Exception as e:
                logger.warning(f"Error checking Linux SSE4 support: {e}")
                return False
                
        elif detect_platform() == PLATFORM_MACOS:
            try:
                output = subprocess.check_output(["sysctl", "-n", "machdep.cpu.features"]).decode()
                return "SSE4.1" in output.split() and "SSE4.2" in output.split()
            except Exception as e:
                logger.warning(f"Error checking MacOS SSE4 support: {e}")
                return False
                
        # For Windows, most x64 CPUs support SSE4
        elif detect_platform() == PLATFORM_WINDOWS and detect_architecture() == ARCH_X64:
            return True
    except Exception as e:
        logger.warning(f"Error checking SSE4 support: {e}")
        
    return False


def _check_high_memory_support() -> bool:
    """Check if the system has sufficient memory for high-memory operations"""
    try:
        # Attempt to determine system memory
        total_memory_gb = 4  # Default assumption
        
        if detect_platform() == PLATFORM_LINUX:
            try:
                with open("/proc/meminfo", "r") as f:
                    for line in f:
                        if line.startswith("MemTotal"):
                            kb = int(line.split()[1])
                            total_memory_gb = kb / (1024 * 1024)  # Convert KB to GB
                            break
            except Exception as e:
                logger.warning(f"Error checking Linux memory: {e}")
                
        elif detect_platform() == PLATFORM_MACOS:
            try:
                output = subprocess.check_output(["sysctl", "-n", "hw.memsize"]).decode().strip()
                total_memory_gb = int(output) / (1024 * 1024 * 1024)  # Convert bytes to GB
            except Exception as e:
                logger.warning(f"Error checking MacOS memory: {e}")
                
        # Consider 8GB+ as high memory
        return total_memory_gb >= 8
    except Exception as e:
        logger.warning(f"Error checking memory: {e}")
        return False


def get_optimal_worker_count() -> int:
    """
    Get the optimal number of worker processes/threads for the current system.
    
    Takes into account:
    - CPU core count
    - Architecture specifics (e.g., efficiency cores on Apple Silicon)
    - Available memory
    
    Returns:
        int: Recommended number of worker processes
    """
    cpu_count = os.cpu_count() or 2
    
    # For Apple Silicon, be more conservative as some cores are efficiency cores
    if detect_architecture() == ARCH_APPLE_SILICON:
        # M1/M2/M3 typically have 4-8 performance cores
        return max(2, cpu_count // 2)
    
    # For other architectures, use N-1 cores (leaving one for the OS)
    return max(1, cpu_count - 1)


def get_optimized_parameters() -> Dict[str, Dict[str, Union[int, float, bool, str]]]:
    """
    Get optimized processing parameters based on the detected platform and architecture.
    
    Returns:
        dict: Optimized parameters for audio processing, ML models, etc.
    """
    platform_type = detect_platform()
    arch_type = detect_architecture()
    cpu_info = get_cpu_info()
    
    # Base parameters that work on all platforms
    params = {
        "audio_processing": {
            "chunk_size_seconds": 10.0,
            "max_frequency": 20000,
            "sample_rate": 44100,
            "use_high_precision": True,
            "parallel_processing": True,
            "worker_count": get_optimal_worker_count(),
        },
        "ml_models": {
            "precision": "float32",
            "batch_size": 16,
            "use_gpu": False,
            "model_size": "medium",
            "quantize": False,
        },
        "memory_management": {
            "max_cache_size_mb": 1024,
            "preload_models": True,
            "garbage_collection_threshold": 0.8,
        }
    }
    
    # Platform-specific optimizations
    if platform_type == PLATFORM_MACOS:
        if arch_type == ARCH_APPLE_SILICON:
            # Apple Silicon optimizations
            params["audio_processing"]["worker_count"] = max(2, cpu_info["logical_cores"] // 2)
            params["ml_models"]["precision"] = "float16"  # M chips perform well with float16
            params["ml_models"]["use_gpu"] = True  # Use the integrated GPU
            params["ml_models"]["model_size"] = "medium"  # M chips can handle medium models well
            
            # Optimize for Neural Engine if available
            if check_capability("high_memory"):
                params["memory_management"]["max_cache_size_mb"] = 2048
                params["ml_models"]["batch_size"] = 32
        else:
            # Intel Mac optimizations
            params["audio_processing"]["worker_count"] = max(2, cpu_info["logical_cores"] - 1)
            params["ml_models"]["use_gpu"] = check_capability("high_memory")
            params["ml_models"]["batch_size"] = 8
            
    elif platform_type == PLATFORM_WINDOWS:
        if arch_type in [ARCH_X64, ARCH_X86]:
            # Windows Intel optimizations
            if check_capability("avx2"):
                # Modern Intel CPUs with AVX2
                params["audio_processing"]["chunk_size_seconds"] = 15.0
                params["ml_models"]["batch_size"] = 24 if check_capability("high_memory") else 16
            elif check_capability("avx"):
                # Older Intel CPUs with AVX
                params["audio_processing"]["chunk_size_seconds"] = 12.0
                params["ml_models"]["batch_size"] = 16
            else:
                # Very old Intel CPUs
                params["audio_processing"]["chunk_size_seconds"] = 8.0
                params["ml_models"]["batch_size"] = 8
                params["ml_models"]["model_size"] = "small"
                params["ml_models"]["quantize"] = True
                
            # Adjust for memory constraints
            if not check_capability("high_memory"):
                params["memory_management"]["max_cache_size_mb"] = 512
                params["memory_management"]["preload_models"] = False
                
        elif arch_type in [ARCH_ARM64, ARCH_ARM]:
            # Windows on ARM optimizations
            params["audio_processing"]["chunk_size_seconds"] = 10.0
            params["ml_models"]["precision"] = "float16"
            params["ml_models"]["model_size"] = "small"
            params["ml_models"]["batch_size"] = 8
            
    elif platform_type == PLATFORM_LINUX:
        # Linux optimizations
        if arch_type in [ARCH_X64, ARCH_X86]:
            # Intel/AMD on Linux
            if check_capability("avx2"):
                params["audio_processing"]["chunk_size_seconds"] = 15.0
                params["ml_models"]["batch_size"] = 24 if check_capability("high_memory") else 16
            else:
                params["audio_processing"]["chunk_size_seconds"] = 10.0
                params["ml_models"]["batch_size"] = 12
                
        elif arch_type in [ARCH_ARM64, ARCH_ARM]:
            # ARM on Linux (e.g., Raspberry Pi)
            params["audio_processing"]["chunk_size_seconds"] = 8.0
            params["ml_models"]["precision"] = "float16"
            params["ml_models"]["model_size"] = "small"
            params["ml_models"]["batch_size"] = 4
            params["ml_models"]["quantize"] = True
            params["memory_management"]["max_cache_size_mb"] = 256
            params["memory_management"]["preload_models"] = False
    
    # Log optimized parameters
    logger.info(f"Using optimized parameters for {platform_type}/{arch_type}")
    
    return params


def get_fallback_features() -> Dict[str, bool]:
    """
    Get a dictionary of features that should fall back to simpler implementations
    based on the current platform and architecture.
    
    Returns:
        dict: Feature names and whether they should use fallback implementations
    """
    fallbacks = {
        "use_simple_fft": False,
        "use_simple_filters": False,
        "skip_visualization": False,
        "disable_realtime_processing": False,
        "use_smaller_models": False,
        "use_cpu_only": True,  # Default to CPU for compatibility
        "reduce_precision": False,
    }
    
    platform_type = detect_platform()
    arch_type = detect_architecture()
    
    # Apply fallbacks based on platform/architecture combinations
    
    # Older Intel CPUs or low-memory systems
    if ((arch_type in [ARCH_X86, ARCH_X64] and not check_capability("avx")) or 
            not check_capability("high_memory")):
        fallbacks["use_simple_fft"] = True
        fallbacks["use_simple_filters"] = True
        fallbacks["use_smaller_models"] = True
        
    # ARM devices that aren't Apple Silicon
    if arch_type in [ARCH_ARM, ARCH_ARM64] and arch_type != ARCH_APPLE_SILICON:
        fallbacks["use_simple_filters"] = True
        fallbacks["skip_visualization"] = True
        fallbacks["reduce_precision"] = True
        
    # Very old systems
    if (not check_capability("multicore") or
            (arch_type == ARCH_X86 and not check_capability("sse4"))):
        fallbacks["disable_realtime_processing"] = True
        fallbacks["use_simple_fft"] = True
        fallbacks["use_simple_filters"] = True
        fallbacks["skip_visualization"] = True
        fallbacks["use_smaller_models"] = True
        fallbacks["reduce_precision"] = True
        
    # GPU availability check
    if platform_type == PLATFORM_MACOS and arch_type == ARCH_APPLE_SILICON:
        # Apple Silicon can use its integrated GPU effectively
        fallbacks["use_cpu_only"] = False
    elif check_capability("high_memory") and check_capability("avx2"):
        # Higher-end Intel systems might have usable GPUs
        # But still default to CPU for reliability
        fallbacks["use_cpu_only"] = True
        
    return fallbacks


def report_system_info() -> Dict[str, str]:
    """
    Generate a detailed report about the current system.
    
    Returns:
        dict: System information report
    """
    platform_type = detect_platform()
    arch_type = detect_architecture()
    cpu_info = get_cpu_info()
    
    # Determine optimal parameters
    params = get_optimized_parameters()
    fallbacks = get_fallback_features()
    
    # Check capabilities
    capabilities = {
        "avx": check_capability("avx"),
        "avx2": check_capability("avx2"),
        "neon": check_capability("neon"),
        "sse4": check_capability("sse4"),
        "high_memory": check_capability("high_memory"),
        "multicore": check_capability("multicore"),
    }
    
    # Generate report
    report = {
        "platform": platform_type,
        "architecture": arch_type,
        "cpu_model": cpu_info.get("model", "Unknown"),
        "cpu_cores": f"{cpu_info.get('physical_cores', 0)} physical, {cpu_info.get('logical_cores', 0)} logical",
        "capabilities": ", ".join([cap for cap, enabled in capabilities.items() if enabled]),
        "missing_capabilities": ", ".join([cap for cap, enabled in capabilities.items() if not enabled]),
        "optimal_worker_count": str(params["audio_processing"]["worker_count"]),
        "recommended_model_size": params["ml_models"]["model_size"],
        "fallbacks_required": ", ".join([fb for fb, enabled in fallbacks.items() if enabled]),
    }
    
    return report


# Initialize by detecting platform and architecture
platform_type = detect_platform()
arch_type = detect_architecture()
cpu_info = get_cpu_info()

# Log the system information at module load time
logger.info(f"Initialized platform compatibility module: {platform_type}/{arch_type}")
logger.info(f"CPU: {cpu_info.get('model', 'Unknown')} with {cpu_info.get('logical_cores', 0)} logical cores")

# Print capabilities
capabilities = {
    "avx": check_capability("avx"),
    "avx2": check_capability("avx2"),
    "neon": check_capability("neon"),
    "sse4": check_capability("sse4"),
    "high_memory": check_capability("high_memory"),
    "multicore": check_capability("multicore"),
}

enabled_caps = [cap for cap, enabled in capabilities.items() if enabled]
if enabled_caps:
    logger.info(f"Capabilities: {', '.join(enabled_caps)}")
else:
    logger.info("No specific CPU capabilities detected, using safe defaults")

disabled_caps = [cap for cap, enabled in capabilities.items() if not enabled]
if disabled_caps:
    logger.info(f"Missing capabilities: {', '.join(disabled_caps)}")

# Get optimized parameters
params = get_optimized_parameters()
logger.info(f"Worker count: {params['audio_processing']['worker_count']}")
logger.info(f"Model size: {params['ml_models']['model_size']}")
logger.info(f"Using GPU: {params['ml_models']['use_gpu']}")

# Get fallback features
fallbacks = get_fallback_features()
if any(fallbacks.values()):
    logger.info(f"Using fallbacks: {', '.join([fb for fb, enabled in fallbacks.items() if enabled])}")
#!/usr/bin/env python3
"""
R Bridge for Quantum Security Platform
Statistical analysis and predictive modeling using R
"""

import subprocess
import json
import logging
import time
import tempfile
import os
from typing import Dict, List, Any, Optional
import numpy as np

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class RBridge:
    """Bridge for interfacing with R statistical analysis modules"""
    
    def __init__(self):
        """Initialize R bridge with statistical analysis parameters"""
        self.r_available = self._check_r_availability()
        self.temp_dir = tempfile.mkdtemp(prefix="r_security_")
        logger.info(f"R bridge initialized - Available: {self.r_available}")
        
    def _check_r_availability(self) -> bool:
        """Check if R is available on the system"""
        try:
            result = subprocess.run(['R', '--version'], capture_output=True, text=True, timeout=10)
            if result.returncode == 0:
                stdout_lines = result.stdout.split('\n')
                logger.info(f"R available: {stdout_lines[0]}")
                return True
            return False
        except (subprocess.TimeoutExpired, FileNotFoundError):
            logger.warning("R not available - using Python statistical fallback")
            return False
    
    def compile_r_security_module(self, r_source: str, module_name: str) -> bool:
        """
        Compile R security module for statistical analysis
        
        Args:
            r_source: R source code
            module_name: Name of the module
            
        Returns:
            bool: True if compilation successful
        """
        if not self.r_available:
            return False
            
        try:
            # Write R source to temporary file
            r_file = os.path.join(self.temp_dir, f"{module_name}.R")
            with open(r_file, 'w') as f:
                f.write(r_source)
            
            # Test R script compilation
            result = subprocess.run(['R', '--slave', '--vanilla', '-f', r_file], 
                                  capture_output=True, text=True, timeout=30)
            
            if result.returncode == 0:
                logger.info(f"R module {module_name} compiled successfully")
                return True
            else:
                logger.error(f"R compilation failed: {result.stderr}")
                return False
                
        except Exception as e:
            logger.error(f"R compilation error: {e}")
            return False
    
    def process_statistical_analysis(self, threat_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Statistical threat analysis using R
        
        Args:
            threat_data: Threat data for statistical analysis
            
        Returns:
            Statistical analysis results with predictive insights
        """
        if not self.r_available:
            return self._python_statistical_fallback(threat_data)
        
        try:
            # Generate R source for statistical analysis
            r_source = self._generate_statistical_analysis_r(threat_data)
            module_name = f"statistical_analyzer_{int(time.time())}"
            
            if self.compile_r_security_module(r_source, module_name):
                # Execute R statistical analysis
                result = self._execute_r_analysis(module_name, threat_data)
                return result
            else:
                logger.warning("R compilation failed, using Python fallback")
                return self._python_statistical_fallback(threat_data)
                
        except Exception as e:
            logger.error(f"R statistical processing error: {e}")
            return self._python_statistical_fallback(threat_data)
    
    def _generate_statistical_analysis_r(self, threat_data: Dict[str, Any]) -> str:
        """Generate R source code for comprehensive statistical analysis"""
        
        r_code = '''
# Statistical Security Analysis Module
# R implementation for quantum security platform

library(forecast)
library(changepoint)
library(signal)
library(randomForest)
library(cluster)

# Threat pattern analysis
analyze_threat_patterns <- function(frequency_data, amplitude_data, time_stamps) {
  cat("Starting R statistical threat pattern analysis\\n")
  
  # Create data frame for analysis
  threat_df <- data.frame(
    frequency = frequency_data,
    amplitude = amplitude_data,
    time = time_stamps,
    stringsAsFactors = FALSE
  )
  
  # Statistical summary
  freq_stats <- list(
    mean = mean(frequency_data, na.rm = TRUE),
    median = median(frequency_data, na.rm = TRUE),
    sd = sd(frequency_data, na.rm = TRUE),
    min = min(frequency_data, na.rm = TRUE),
    max = max(frequency_data, na.rm = TRUE),
    q25 = quantile(frequency_data, 0.25, na.rm = TRUE),
    q75 = quantile(frequency_data, 0.75, na.rm = TRUE)
  )
  
  amplitude_stats <- list(
    mean = mean(amplitude_data, na.rm = TRUE),
    median = median(amplitude_data, na.rm = TRUE),
    sd = sd(amplitude_data, na.rm = TRUE),
    min = min(amplitude_data, na.rm = TRUE),
    max = max(amplitude_data, na.rm = TRUE),
    q25 = quantile(amplitude_data, 0.25, na.rm = TRUE),
    q75 = quantile(amplitude_data, 0.75, na.rm = TRUE)
  )
  
  # Anomaly detection using statistical methods
  freq_outliers <- boxplot.stats(frequency_data)$out
  amp_outliers <- boxplot.stats(amplitude_data)$out
  
  # Change point detection
  tryCatch({
    freq_cpt <- cpt.mean(frequency_data, method="PELT")
    freq_changepoints <- cpts(freq_cpt)
  }, error = function(e) {
    freq_changepoints <- c()
  })
  
  # Clustering analysis
  if(length(frequency_data) > 10) {
    tryCatch({
      cluster_data <- cbind(frequency_data, amplitude_data)
      k_means <- kmeans(cluster_data, centers = min(3, length(frequency_data)/3))
      cluster_assignments <- k_means$cluster
      cluster_centers <- k_means$centers
    }, error = function(e) {
      cluster_assignments <- rep(1, length(frequency_data))
      cluster_centers <- matrix(c(mean(frequency_data), mean(amplitude_data)), nrow=1)
    })
  } else {
    cluster_assignments <- rep(1, length(frequency_data))
    cluster_centers <- matrix(c(mean(frequency_data), mean(amplitude_data)), nrow=1)
  }
  
  # Trend analysis
  if(length(frequency_data) > 5) {
    freq_trend <- lm(frequency_data ~ seq_along(frequency_data))
    amp_trend <- lm(amplitude_data ~ seq_along(amplitude_data))
    
    freq_trend_slope <- coef(freq_trend)[2]
    amp_trend_slope <- coef(amp_trend)[2]
    freq_trend_p <- summary(freq_trend)$coefficients[2,4]
    amp_trend_p <- summary(amp_trend)$coefficients[2,4]
  } else {
    freq_trend_slope <- 0
    amp_trend_slope <- 0
    freq_trend_p <- 1
    amp_trend_p <- 1
  }
  
  return(list(
    frequency_statistics = freq_stats,
    amplitude_statistics = amplitude_stats,
    frequency_outliers = freq_outliers,
    amplitude_outliers = amp_outliers,
    change_points = freq_changepoints,
    cluster_assignments = cluster_assignments,
    cluster_centers = cluster_centers,
    frequency_trend_slope = freq_trend_slope,
    amplitude_trend_slope = amp_trend_slope,
    frequency_trend_significant = freq_trend_p < 0.05,
    amplitude_trend_significant = amp_trend_p < 0.05
  ))
}

# Predictive threat modeling
predict_threat_evolution <- function(historical_data) {
  cat("Starting R predictive threat modeling\\n")
  
  if(length(historical_data) < 10) {
    return(list(
      prediction_confidence = 0.1,
      next_threat_probability = 0.5,
      threat_intensity_forecast = mean(historical_data, na.rm = TRUE),
      model_type = "insufficient_data"
    ))
  }
  
  # Time series forecasting
  tryCatch({
    ts_data <- ts(historical_data, frequency = 1)
    
    # Auto ARIMA model
    arima_model <- auto.arima(ts_data)
    forecast_result <- forecast(arima_model, h = 5)
    
    # Extract predictions
    next_values <- as.numeric(forecast_result$mean)
    confidence_intervals <- as.numeric(forecast_result$upper[,2] - forecast_result$lower[,2])
    
    # Calculate threat probability based on forecast
    baseline_threat_level <- mean(historical_data, na.rm = TRUE)
    predicted_threat_level <- next_values[1]
    threat_probability <- min(1.0, max(0.0, predicted_threat_level / baseline_threat_level))
    
    # Model accuracy metrics
    model_aic <- AIC(arima_model)
    prediction_confidence <- max(0.1, min(0.95, 1 / (1 + mean(confidence_intervals))))
    
    return(list(
      prediction_confidence = prediction_confidence,
      next_threat_probability = threat_probability,
      threat_intensity_forecast = predicted_threat_level,
      forecast_values = next_values,
      model_type = "ARIMA",
      model_aic = model_aic,
      confidence_intervals = confidence_intervals
    ))
    
  }, error = function(e) {
    # Fallback to simple statistical prediction
    recent_trend <- mean(tail(historical_data, 5), na.rm = TRUE)
    overall_mean <- mean(historical_data, na.rm = TRUE)
    
    return(list(
      prediction_confidence = 0.6,
      next_threat_probability = min(1.0, recent_trend / overall_mean),
      threat_intensity_forecast = recent_trend,
      model_type = "simple_trend",
      error_message = as.character(e)
    ))
  })
}

# Risk assessment modeling
assess_threat_risk <- function(threat_patterns, environmental_factors) {
  cat("Starting R risk assessment modeling\\n")
  
  # Base risk calculation
  frequency_risk <- 0
  amplitude_risk <- 0
  temporal_risk <- 0
  
  # Frequency-based risk (higher frequencies often indicate active threats)
  if(length(threat_patterns$frequency_outliers) > 0) {
    frequency_risk <- min(1.0, length(threat_patterns$frequency_outliers) / 10)
  }
  
  # Amplitude-based risk (higher amplitudes indicate stronger threats)
  if(length(threat_patterns$amplitude_outliers) > 0) {
    amplitude_risk <- min(1.0, length(threat_patterns$amplitude_outliers) / 5)
  }
  
  # Temporal clustering risk (multiple threats in short time = higher risk)
  if(length(threat_patterns$change_points) > 0) {
    temporal_risk <- min(1.0, length(threat_patterns$change_points) / 3)
  }
  
  # Trend-based risk assessment
  trend_risk <- 0
  if(threat_patterns$frequency_trend_significant || threat_patterns$amplitude_trend_significant) {
    if(threat_patterns$frequency_trend_slope > 0 || threat_patterns$amplitude_trend_slope > 0) {
      trend_risk <- 0.7  # Increasing trends indicate escalating threats
    }
  }
  
  # Combined risk score
  combined_risk <- mean(c(frequency_risk, amplitude_risk, temporal_risk, trend_risk))
  
  # Risk classification
  if(combined_risk < 0.3) {
    risk_level <- "LOW"
  } else if(combined_risk < 0.6) {
    risk_level <- "MEDIUM"
  } else if(combined_risk < 0.8) {
    risk_level <- "HIGH"
  } else {
    risk_level <- "CRITICAL"
  }
  
  return(list(
    overall_risk_score = combined_risk,
    risk_level = risk_level,
    frequency_risk_component = frequency_risk,
    amplitude_risk_component = amplitude_risk,
    temporal_risk_component = temporal_risk,
    trend_risk_component = trend_risk,
    risk_factors = list(
      frequency_anomalies = length(threat_patterns$frequency_outliers),
      amplitude_anomalies = length(threat_patterns$amplitude_outliers),
      temporal_change_points = length(threat_patterns$change_points),
      significant_trends = threat_patterns$frequency_trend_significant || threat_patterns$amplitude_trend_significant
    )
  ))
}

# Main analysis function
main_statistical_analysis <- function(frequency_data, amplitude_data, time_data, historical_data) {
  cat("Starting comprehensive R statistical analysis\\n")
  
  tryCatch({
    # Ensure we have numeric data
    freq_numeric <- as.numeric(frequency_data)
    amp_numeric <- as.numeric(amplitude_data)
    time_numeric <- as.numeric(time_data)
    hist_numeric <- as.numeric(historical_data)
    
    # Remove any NA values
    valid_indices <- !is.na(freq_numeric) & !is.na(amp_numeric)
    freq_clean <- freq_numeric[valid_indices]
    amp_clean <- amp_numeric[valid_indices]
    time_clean <- time_numeric[valid_indices]
    
    if(length(freq_clean) == 0) {
      return(list(
        error = "No valid data points for analysis",
        processing_language = "R"
      ))
    }
    
    # Perform pattern analysis
    threat_patterns <- analyze_threat_patterns(freq_clean, amp_clean, time_clean)
    
    # Predictive modeling
    if(length(hist_numeric) > 0) {
      prediction_results <- predict_threat_evolution(hist_numeric)
    } else {
      prediction_results <- predict_threat_evolution(freq_clean)
    }
    
    # Risk assessment
    risk_assessment <- assess_threat_risk(threat_patterns, list())
    
    # Compile comprehensive results
    results <- list(
      statistical_analysis = threat_patterns,
      predictive_modeling = prediction_results,
      risk_assessment = risk_assessment,
      data_quality = list(
        total_data_points = length(frequency_data),
        valid_data_points = length(freq_clean),
        data_completeness = length(freq_clean) / length(frequency_data),
        frequency_range = range(freq_clean),
        amplitude_range = range(amp_clean)
      ),
      processing_language = "R",
      analysis_timestamp = Sys.time(),
      statistical_confidence = min(0.95, max(0.5, length(freq_clean) / 100))
    )
    
    cat("R statistical analysis completed successfully\\n")
    return(results)
    
  }, error = function(e) {
    cat("Error in R statistical analysis:", as.character(e), "\\n")
    return(list(
      error = as.character(e),
      processing_language = "R",
      analysis_timestamp = Sys.time()
    ))
  })
}

# Convert results to JSON for Python interface
cat("R statistical analysis module loaded\\n")
'''
        
        return r_code
    
    def _execute_r_analysis(self, module_name: str, threat_data: Dict[str, Any]) -> Dict[str, Any]:
        """Execute R statistical analysis module"""
        try:
            # Prepare input data for R
            frequency_data = threat_data.get('frequency_data', [2400, 2450, 2485])
            amplitude_data = threat_data.get('amplitude_data', [-30, -25, -35])
            time_data = threat_data.get('time_data', [1, 2, 3])
            historical_data = threat_data.get('historical_data', [])
            
            # Create R execution script
            execution_script = f"""
source("{self.temp_dir}/{module_name}.R")

# Input data
frequency_data <- c({', '.join(map(str, frequency_data))})
amplitude_data <- c({', '.join(map(str, amplitude_data))})
time_data <- c({', '.join(map(str, time_data))})
historical_data <- c({', '.join(map(str, historical_data)) if historical_data else '0'})

# Execute analysis
results <- main_statistical_analysis(frequency_data, amplitude_data, time_data, historical_data)

# Output results as JSON
library(jsonlite)
cat(toJSON(results, auto_unbox = TRUE, pretty = TRUE))
"""
            
            script_file = os.path.join(self.temp_dir, f"execute_{module_name}.R")
            with open(script_file, 'w') as f:
                f.write(execution_script)
            
            # Execute R script
            result = subprocess.run(['R', '--slave', '--vanilla', '-f', script_file], 
                                  capture_output=True, text=True, timeout=120)
            
            if result.returncode == 0:
                # Parse JSON output
                try:
                    analysis_results = json.loads(result.stdout)
                    logger.info("R statistical analysis completed successfully")
                    return analysis_results
                except json.JSONDecodeError:
                    logger.error("Failed to parse R output as JSON")
                    return {"error": "R output parsing failed", "raw_output": result.stdout}
            else:
                logger.error(f"R execution failed: {result.stderr}")
                return {"error": "R execution failed", "stderr": result.stderr}
                
        except Exception as e:
            logger.error(f"R execution error: {e}")
            return {"error": str(e)}
    
    def _python_statistical_fallback(self, threat_data: Dict[str, Any]) -> Dict[str, Any]:
        """Python fallback for statistical analysis"""
        logger.info("Using Python fallback for statistical analysis")
        
        try:
            frequency_data = threat_data.get('frequency_data', [2400, 2450, 2485])
            amplitude_data = threat_data.get('amplitude_data', [-30, -25, -35])
            
            # Basic statistical analysis in Python
            freq_array = np.array(frequency_data)
            amp_array = np.array(amplitude_data)
            
            # Statistical summaries
            freq_stats = {
                'mean': float(np.mean(freq_array)),
                'median': float(np.median(freq_array)),
                'std': float(np.std(freq_array)),
                'min': float(np.min(freq_array)),
                'max': float(np.max(freq_array))
            }
            
            amp_stats = {
                'mean': float(np.mean(amp_array)),
                'median': float(np.median(amp_array)),
                'std': float(np.std(amp_array)),
                'min': float(np.min(amp_array)),
                'max': float(np.max(amp_array))
            }
            
            # Simple outlier detection
            freq_outliers = freq_array[np.abs(freq_array - np.mean(freq_array)) > 2 * np.std(freq_array)]
            amp_outliers = amp_array[np.abs(amp_array - np.mean(amp_array)) > 2 * np.std(amp_array)]
            
            # Risk assessment
            risk_score = min(1.0, (len(freq_outliers) + len(amp_outliers)) / max(1, len(frequency_data)))
            
            if risk_score < 0.3:
                risk_level = "LOW"
            elif risk_score < 0.6:
                risk_level = "MEDIUM"
            else:
                risk_level = "HIGH"
            
            return {
                "statistical_analysis": {
                    "frequency_statistics": freq_stats,
                    "amplitude_statistics": amp_stats,
                    "frequency_outliers": freq_outliers.tolist(),
                    "amplitude_outliers": amp_outliers.tolist()
                },
                "risk_assessment": {
                    "overall_risk_score": risk_score,
                    "risk_level": risk_level,
                    "frequency_risk_component": len(freq_outliers) / max(1, len(frequency_data)),
                    "amplitude_risk_component": len(amp_outliers) / max(1, len(amplitude_data))
                },
                "predictive_modeling": {
                    "prediction_confidence": 0.6,
                    "next_threat_probability": risk_score,
                    "model_type": "python_fallback"
                },
                "processing_language": "python_fallback",
                "statistical_confidence": 0.7
            }
            
        except Exception as e:
            logger.error(f"Python statistical fallback error: {e}")
            return {
                "error": str(e),
                "processing_language": "python_fallback"
            }
    
    def cleanup(self):
        """Clean up temporary R files"""
        try:
            import shutil
            shutil.rmtree(self.temp_dir, ignore_errors=True)
            logger.info("R bridge cleanup completed")
        except Exception as e:
            logger.warning(f"R cleanup warning: {e}")

# Global instance
_r_bridge = None

def get_r_bridge() -> RBridge:
    """Get the global R bridge instance"""
    global _r_bridge
    if _r_bridge is None:
        _r_bridge = RBridge()
    return _r_bridge
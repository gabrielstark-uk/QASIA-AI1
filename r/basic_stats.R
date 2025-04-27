#!/usr/bin/env Rscript

# basic_stats.R - Advanced statistical analysis for audio data
# This script provides complementary R-based statistical analysis capabilities
# for the Audify AI platform

# Load required libraries
suppressMessages(library(stats))
suppressMessages(library(signal))

# Function to compute advanced statistical metrics for audio data
compute_audio_statistics <- function(audio_data, sample_rate) {
  # Ensure audio data is numeric
  audio_data <- as.numeric(audio_data)
  
  # Basic statistics
  mean_val <- mean(audio_data)
  median_val <- median(audio_data)
  std_dev <- sd(audio_data)
  skewness_val <- skewness(audio_data)
  kurtosis_val <- kurtosis(audio_data) 
  
  # RMS (Root Mean Square)
  rms <- sqrt(mean(audio_data^2))
  
  # Zero-crossing rate
  zero_crossings <- sum(diff(sign(audio_data)) != 0) / length(audio_data)
  
  # Spectral characteristics
  # Compute spectrogram
  spec <- spectrogram(audio_data, sample_rate)
  
  # Compute spectral centroid
  spectral_centroid <- compute_spectral_centroid(spec$magnitude, spec$frequency)
  
  # Compute spectral flatness
  spectral_flatness <- compute_spectral_flatness(spec$magnitude)
  
  # Return all statistics as a named list
  return(list(
    "basic" = list(
      "mean" = mean_val,
      "median" = median_val,
      "std_dev" = std_dev,
      "rms" = rms,
      "skewness" = skewness_val,
      "kurtosis" = kurtosis_val,
      "zero_crossing_rate" = zero_crossings
    ),
    "spectral" = list(
      "spectral_centroid" = spectral_centroid,
      "spectral_flatness" = spectral_flatness
    )
  ))
}

# Function to perform statistical test between two audio segments
compare_audio_segments <- function(segment1, segment2, test_type = "t.test") {
  # Ensure audio data is numeric
  segment1 <- as.numeric(segment1)
  segment2 <- as.numeric(segment2)
  
  # Perform the requested statistical test
  if (test_type == "t.test") {
    # Student's t-test
    test_result <- t.test(segment1, segment2)
    return(list(
      "test_type" = "t.test",
      "t_statistic" = test_result$statistic,
      "p_value" = test_result$p.value,
      "confidence_interval" = test_result$conf.int,
      "significantly_different" = test_result$p.value < 0.05
    ))
    
  } else if (test_type == "wilcox.test") {
    # Wilcoxon rank sum test (non-parametric)
    test_result <- wilcox.test(segment1, segment2)
    return(list(
      "test_type" = "wilcox.test",
      "statistic" = test_result$statistic,
      "p_value" = test_result$p.value,
      "significantly_different" = test_result$p.value < 0.05
    ))
    
  } else if (test_type == "ks.test") {
    # Kolmogorov-Smirnov test (distribution comparison)
    test_result <- ks.test(segment1, segment2)
    return(list(
      "test_type" = "ks.test",
      "d_statistic" = test_result$statistic,
      "p_value" = test_result$p.value,
      "significantly_different" = test_result$p.value < 0.05
    ))
    
  } else {
    stop(paste("Unsupported test type:", test_type))
  }
}

# Function to perform time series analysis on audio data
analyze_time_series <- function(audio_data, sample_rate) {
  # Ensure audio data is numeric
  audio_data <- as.numeric(audio_data)
  
  # Convert to time series object
  ts_data <- ts(audio_data, frequency = sample_rate)
  
  # Perform autocorrelation analysis
  acf_result <- acf(ts_data, plot = FALSE)
  
  # Fit ARIMA model
  tryCatch({
    arima_model <- auto.arima(ts_data)
    arima_order <- arimaorder(arima_model)
    arima_summary <- summary(arima_model)
    
    return(list(
      "autocorrelation" = list(
        "lags" = acf_result$lag,
        "values" = acf_result$acf
      ),
      "arima" = list(
        "order" = list(
          "p" = arima_order[1],
          "d" = arima_order[2],
          "q" = arima_order[3]
        ),
        "coefficients" = arima_model$coef,
        "sigma2" = arima_model$sigma2
      )
    ))
  }, error = function(e) {
    # Return just autocorrelation if ARIMA fails
    return(list(
      "autocorrelation" = list(
        "lags" = acf_result$lag,
        "values" = acf_result$acf
      ),
      "arima" = list(
        "error" = "ARIMA model could not be fitted"
      )
    ))
  })
}

# Function to detect outliers and anomalies in audio data
detect_audio_anomalies <- function(audio_data, method = "mad") {
  # Ensure audio data is numeric
  audio_data <- as.numeric(audio_data)
  
  if (method == "mad") {
    # Median Absolute Deviation method
    median_val <- median(audio_data)
    mad_val <- mad(audio_data)
    
    # Define threshold (typically 3 * MAD)
    threshold <- 3
    
    # Find outliers
    outliers <- which(abs(audio_data - median_val) / mad_val > threshold)
    
    return(list(
      "method" = "mad",
      "median" = median_val,
      "mad" = mad_val,
      "threshold" = threshold,
      "outlier_indices" = outliers,
      "outlier_count" = length(outliers),
      "outlier_percentage" = 100 * length(outliers) / length(audio_data)
    ))
    
  } else if (method == "iqr") {
    # Interquartile Range method
    q1 <- quantile(audio_data, 0.25)
    q3 <- quantile(audio_data, 0.75)
    iqr <- q3 - q1
    
    # Define threshold (typically 1.5 * IQR)
    lower_bound <- q1 - 1.5 * iqr
    upper_bound <- q3 + 1.5 * iqr
    
    # Find outliers
    outliers <- which(audio_data < lower_bound | audio_data > upper_bound)
    
    return(list(
      "method" = "iqr",
      "q1" = q1,
      "q3" = q3,
      "iqr" = iqr,
      "lower_bound" = lower_bound,
      "upper_bound" = upper_bound,
      "outlier_indices" = outliers,
      "outlier_count" = length(outliers),
      "outlier_percentage" = 100 * length(outliers) / length(audio_data)
    ))
    
  } else {
    stop(paste("Unsupported anomaly detection method:", method))
  }
}

# Function to analyze rhythmic patterns in audio
analyze_rhythm <- function(audio_data, sample_rate) {
  # Ensure audio data is numeric
  audio_data <- as.numeric(audio_data)
  
  # Compute energy function (envelope)
  # Using a simple low-pass filter approach
  window_size <- floor(0.02 * sample_rate)  # 20ms window
  
  # Compute energy
  energy <- rep(0, length(audio_data))
  for (i in 1:(length(audio_data) - window_size)) {
    window <- audio_data[i:(i + window_size - 1)]
    energy[i] <- sum(window^2) / window_size
  }
  
  # Downsample energy
  ds_factor <- floor(sample_rate / 100)  # Downsample to ~100 Hz
  energy_ds <- energy[seq(1, length(energy), by = ds_factor)]
  
  # Compute autocorrelation to find periodicity
  acf_result <- acf(energy_ds, lag.max = length(energy_ds) / 3, plot = FALSE)
  
  # Find peaks in autocorrelation
  # Simple peak finding
  is_peak <- c(FALSE, diff(diff(acf_result$acf) > 0) < 0)
  peak_indices <- which(is_peak)
  peak_values <- acf_result$acf[peak_indices]
  
  # Filter out small peaks
  threshold <- 0.1 * max(peak_values)
  significant_peaks <- peak_indices[peak_values > threshold]
  significant_values <- peak_values[peak_values > threshold]
  
  # Convert peak indices to time (seconds)
  peak_times <- acf_result$lag[significant_peaks] * ds_factor / sample_rate
  
  # Estimate tempo from peak times
  if (length(peak_times) > 0) {
    # First significant peak often relates to tempo
    first_peak_time <- peak_times[1]
    
    # Convert to BPM
    estimated_bpm <- 60 / first_peak_time
    
    # If BPM is too fast, divide by 2
    if (estimated_bpm > 300) {
      estimated_bpm <- estimated_bpm / 2
    }
    # If BPM is too slow, multiply by 2
    if (estimated_bpm < 40) {
      estimated_bpm <- estimated_bpm * 2
    }
  } else {
    estimated_bpm <- NA
  }
  
  return(list(
    "energy_envelope" = list(
      "original" = energy,
      "downsampled" = energy_ds
    ),
    "rhythm_analysis" = list(
      "significant_peaks" = list(
        "times" = peak_times,
        "values" = significant_values
      ),
      "estimated_bpm" = estimated_bpm
    )
  ))
}

# Helper function to compute spectral centroid
compute_spectral_centroid <- function(magnitude, frequency) {
  if (sum(magnitude) == 0) {
    return(0)
  }
  return(sum(magnitude * frequency) / sum(magnitude))
}

# Helper function to compute spectral flatness
compute_spectral_flatness <- function(magnitude) {
  # Add small epsilon to avoid log(0)
  magnitude <- magnitude + 1e-10
  
  # Geometric mean
  geo_mean <- exp(mean(log(magnitude)))
  
  # Arithmetic mean
  arith_mean <- mean(magnitude)
  
  # Spectral flatness
  return(geo_mean / arith_mean)
}

# Helper function to compute skewness
skewness <- function(x) {
  n <- length(x)
  m <- mean(x)
  s <- sd(x)
  if (s == 0) return(0)
  sum((x - m)^3) / (n * s^3)
}

# Helper function to compute kurtosis
kurtosis <- function(x) {
  n <- length(x)
  m <- mean(x)
  s <- sd(x)
  if (s == 0) return(0)
  (sum((x - m)^4) / (n * s^4)) - 3
}

# Helper function to compute spectrogram
spectrogram <- function(audio_data, sample_rate, window_size = 1024, overlap = 0.5) {
  # Number of samples to hop
  hop_size <- floor(window_size * (1 - overlap))
  
  # Number of frames
  num_frames <- floor((length(audio_data) - window_size) / hop_size) + 1
  
  # Initialize spectrogram
  spec <- matrix(0, nrow = floor(window_size/2 + 1), ncol = num_frames)
  
  # For each frame
  for (i in 1:num_frames) {
    # Get frame start and end indices
    start_idx <- (i-1) * hop_size + 1
    end_idx <- start_idx + window_size - 1
    
    # Extract frame
    if (end_idx <= length(audio_data)) {
      frame <- audio_data[start_idx:end_idx]
    } else {
      # Zero padding if at the end of the signal
      frame <- c(audio_data[start_idx:length(audio_data)], 
                 rep(0, end_idx - length(audio_data)))
    }
    
    # Apply window
    window <- signal::hanning(window_size)
    frame <- frame * window
    
    # Compute FFT
    fft_result <- abs(fft(frame))
    
    # Take the first half of the FFT (positive frequencies)
    spec[, i] <- fft_result[1:(window_size/2 + 1)]
  }
  
  # Compute frequency axis
  freq <- (0:(window_size/2)) * sample_rate / window_size
  
  return(list(
    "magnitude" = spec,
    "frequency" = freq,
    "time" = (0:(num_frames-1)) * hop_size / sample_rate
  ))
}

# If run as a script, print usage information
if (!interactive()) {
  cat("This R script provides statistical analysis functions for audio data.\n")
  cat("It is designed to be called from Python via the r_bridge.py module.\n")
}
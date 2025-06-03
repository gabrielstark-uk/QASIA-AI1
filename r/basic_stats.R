library(jsonlite)
library(stats)
library(signal)
library(seewave)
library(tuneR)

# Audio signal statistics
compute_audio_statistics <- function(audio_data, sample_rate) {
  # Basic statistical measures
  basic_stats <- list(
    mean = mean(audio_data),
    median = median(audio_data),
    sd = sd(audio_data),
    min = min(audio_data),
    max = max(audio_data),
    range = max(audio_data) - min(audio_data),
    rms = sqrt(mean(audio_data^2)),
    zero_crossings = sum(diff(sign(audio_data)) != 0) / length(audio_data)
  )
  
  # Add percentiles
  percentiles <- quantile(audio_data, probs = c(0.05, 0.25, 0.5, 0.75, 0.95))
  names(percentiles) <- c("p05", "p25", "p50", "p75", "p95")
  
  # Calculate spectral centroid if sample rate is available
  spectral_features <- list()
  if (!is.null(sample_rate) && sample_rate > 0) {
    # Simple spectral centroid calculation
    # In a real implementation, we would use more advanced methods
    spec <- abs(fft(audio_data))
    spec <- spec[1:(length(spec)/2)]
    freqs <- seq(0, sample_rate/2, length.out = length(spec))
    
    # Spectral centroid (weighted average of frequencies)
    if (sum(spec) > 0) {
      spectral_centroid <- sum(freqs * spec) / sum(spec)
    } else {
      spectral_centroid <- NA
    }
    
    # Spectral rolloff (frequency below which 85% of energy is contained)
    cum_energy <- cumsum(spec) / sum(spec)
    rolloff_idx <- which(cum_energy >= 0.85)[1]
    spectral_rolloff <- if (!is.na(rolloff_idx)) freqs[rolloff_idx] else NA
    
    spectral_features <- list(
      spectral_centroid = spectral_centroid,
      spectral_rolloff = spectral_rolloff
    )
  }
  
  # Combine all statistics
  result <- c(
    basic_stats,
    as.list(percentiles),
    spectral_features
  )
  
  return(result)
}

# Time series analysis of audio data
analyze_time_series <- function(audio_data, sample_rate) {
  # Calculate autocorrelation
  max_lag <- min(1000, length(audio_data) - 1)
  acf_result <- acf(audio_data, lag.max = max_lag, plot = FALSE)
  acf_values <- as.numeric(acf_result$acf)
  
  # Find peaks in autocorrelation (potential periodicities)
  # Exclude lag 0 (perfect correlation with itself)
  peaks <- which(diff(sign(diff(acf_values))) < 0) + 1
  peaks <- peaks[peaks > 1]  # Exclude first point
  
  # Get top peaks
  if (length(peaks) > 0) {
    peak_values <- acf_values[peaks]
    top_peaks <- peaks[order(peak_values, decreasing = TRUE)]
    top_peak_values <- acf_values[top_peaks]
    
    # Limit to top 5 peaks
    top_count <- min(5, length(top_peaks))
    top_peaks <- top_peaks[1:top_count]
    top_peak_values <- top_peak_values[1:top_count]
    
    # Convert peak lags to frequencies if sample rate is available
    peak_frequencies <- list()
    if (!is.null(sample_rate) && sample_rate > 0) {
      peak_freq <- sample_rate / top_peaks
      peak_frequencies <- as.list(peak_freq)
      names(peak_frequencies) <- paste0("peak_frequency_", 1:length(peak_freq))
    }
  } else {
    top_peaks <- numeric(0)
    top_peak_values <- numeric(0)
    peak_frequencies <- list()
  }
  
  # Calculate trend using simple linear regression
  time_indices <- 1:length(audio_data)
  trend_model <- lm(audio_data ~ time_indices)
  trend_slope <- coef(trend_model)[2]
  trend_intercept <- coef(trend_model)[1]
  
  # Assemble results
  result <- list(
    trend_slope = trend_slope,
    trend_intercept = trend_intercept,
    autocorrelation_peaks = as.list(top_peaks),
    autocorrelation_peak_values = as.list(top_peak_values)
  )
  
  # Add peak frequencies if available
  if (length(peak_frequencies) > 0) {
    result <- c(result, peak_frequencies)
  }
  
  return(result)
}

# Rhythm analysis 
analyze_rhythm <- function(audio_data, sample_rate) {
  # Function requires sample rate
  if (is.null(sample_rate) || sample_rate <= 0) {
    return(list(error = "Valid sample rate required for rhythm analysis"))
  }
  
  # Simplify the signal (use amplitude envelope)
  # In a real implementation, we would use more sophisticated methods
  frame_size <- floor(sample_rate / 50)  # ~20ms frames
  if (frame_size < 1) frame_size <- 1
  
  # Calculate energy of each frame
  num_frames <- floor(length(audio_data) / frame_size)
  energy <- numeric(num_frames)
  
  for (i in 1:num_frames) {
    start_idx <- (i - 1) * frame_size + 1
    end_idx <- min(i * frame_size, length(audio_data))
    frame <- audio_data[start_idx:end_idx]
    energy[i] <- mean(frame^2)
  }
  
  # Normalize energy
  energy <- energy / max(energy)
  
  # Apply lowpass filter to smooth energy curve
  lp_filter <- signal::butter(3, 0.1, type = "low")
  smooth_energy <- signal::filtfilt(lp_filter, energy)
  
  # Find peaks in energy (beat candidates)
  peaks <- which(diff(sign(diff(smooth_energy))) < 0) + 1
  
  # Filter out weak peaks
  peak_threshold <- 0.1
  strong_peaks <- peaks[smooth_energy[peaks] > peak_threshold]
  
  # Calculate inter-peak intervals
  if (length(strong_peaks) > 1) {
    intervals <- diff(strong_peaks)
    
    # Convert intervals to milliseconds
    interval_ms <- intervals * (1000 * frame_size / sample_rate)
    
    # Calculate statistics of intervals
    mean_interval <- mean(interval_ms)
    median_interval <- median(interval_ms)
    sd_interval <- sd(interval_ms)
    
    # Estimate tempo in BPM
    tempo_bpm <- 60000 / median_interval
    
    # Estimate rhythm regularity (lower SD = more regular)
    regularity <- 1 - min(1, sd_interval / mean_interval)
  } else {
    mean_interval <- NA
    median_interval <- NA
    sd_interval <- NA
    tempo_bpm <- NA
    regularity <- NA
  }
  
  # Assemble results
  result <- list(
    tempo_bpm = tempo_bpm,
    beat_regularity = regularity,
    mean_beat_interval_ms = mean_interval,
    median_beat_interval_ms = median_interval,
    sd_beat_interval_ms = sd_interval,
    strong_beat_count = length(strong_peaks)
  )
  
  return(result)
}

# Anomaly detection in audio
detect_audio_anomalies <- function(audio_data, method = "mad") {
  # Method options: "mad" (Median Absolute Deviation) or "iqr" (Interquartile Range)
  
  if (method == "mad") {
    # MAD method
    med <- median(audio_data)
    mad_value <- median(abs(audio_data - med))
    
    # Scale factor for normal distribution equivalence
    scale_factor <- 1.4826
    scaled_mad <- mad_value * scale_factor
    
    # Define threshold (typically 3-5 times MAD)
    threshold <- 3.5 * scaled_mad
    
    # Identify anomalies
    anomalies <- which(abs(audio_data - med) > threshold)
  } else if (method == "iqr") {
    # IQR method
    q <- quantile(audio_data, c(0.25, 0.75))
    iqr <- q[2] - q[1]
    
    # Define bounds
    lower_bound <- q[1] - 1.5 * iqr
    upper_bound <- q[2] + 1.5 * iqr
    
    # Identify anomalies
    anomalies <- which(audio_data < lower_bound | audio_data > upper_bound)
  } else {
    return(list(error = "Invalid method. Use 'mad' or 'iqr'."))
  }
  
  # Calculate percentage of anomalies
  anomaly_percentage <- length(anomalies) / length(audio_data) * 100
  
  # Calculate statistics of anomalies
  if (length(anomalies) > 0) {
    anomaly_values <- audio_data[anomalies]
    anomaly_mean <- mean(anomaly_values)
    anomaly_median <- median(anomaly_values)
    anomaly_min <- min(anomaly_values)
    anomaly_max <- max(anomaly_values)
    
    # Find clusters of anomalies (consecutive anomalies)
    diffs <- diff(anomalies)
    cluster_starts <- c(1, which(diffs > 1) + 1)
    cluster_ends <- c(which(diffs > 1), length(anomalies))
    cluster_lengths <- cluster_ends - cluster_starts + 1
    
    # Get statistics of clusters
    cluster_count <- length(cluster_starts)
    mean_cluster_length <- mean(cluster_lengths)
    max_cluster_length <- max(cluster_lengths)
  } else {
    anomaly_mean <- NA
    anomaly_median <- NA
    anomaly_min <- NA
    anomaly_max <- NA
    cluster_count <- 0
    mean_cluster_length <- NA
    max_cluster_length <- NA
  }
  
  # Assemble results
  result <- list(
    anomaly_indices = as.list(anomalies),
    anomaly_count = length(anomalies),
    anomaly_percentage = anomaly_percentage,
    anomaly_mean = anomaly_mean,
    anomaly_median = anomaly_median,
    anomaly_min = anomaly_min,
    anomaly_max = anomaly_max,
    cluster_count = cluster_count,
    mean_cluster_length = mean_cluster_length,
    max_cluster_length = max_cluster_length,
    method = method
  )
  
  return(result)
}

# Statistical comparison of two audio segments
compare_audio_segments <- function(segment1, segment2, test_type = "t.test") {
  # Ensure segments are of same length
  min_length <- min(length(segment1), length(segment2))
  segment1 <- segment1[1:min_length]
  segment2 <- segment2[1:min_length]
  
  # Perform statistical test
  if (test_type == "t.test") {
    # T-test for comparing means
    test_result <- t.test(segment1, segment2)
    
    result <- list(
      test_name = "t_test",
      t_statistic = test_result$statistic,
      p_value = test_result$p.value,
      confidence_interval = as.list(test_result$conf.int),
      mean_difference = test_result$estimate[1] - test_result$estimate[2],
      significant_difference = test_result$p.value < 0.05
    )
  } else if (test_type == "wilcox.test") {
    # Wilcoxon rank sum test (non-parametric alternative to t-test)
    test_result <- wilcox.test(segment1, segment2)
    
    result <- list(
      test_name = "wilcoxon_test",
      w_statistic = test_result$statistic,
      p_value = test_result$p.value,
      significant_difference = test_result$p.value < 0.05
    )
  } else if (test_type == "ks.test") {
    # Kolmogorov-Smirnov test for comparing distributions
    test_result <- ks.test(segment1, segment2)
    
    result <- list(
      test_name = "kolmogorov_smirnov_test",
      d_statistic = test_result$statistic,
      p_value = test_result$p.value,
      significant_difference = test_result$p.value < 0.05
    )
  } else {
    return(list(error = "Invalid test_type. Use 't.test', 'wilcox.test', or 'ks.test'."))
  }
  
  # Calculate correlation
  correlation <- cor(segment1, segment2)
  
  # Calculate similarity metrics
  rmse <- sqrt(mean((segment1 - segment2)^2))
  mean_abs_error <- mean(abs(segment1 - segment2))
  
  # Calculate normalized cross-correlation
  # For simplicity, use R's built-in ccf function
  ccf_result <- ccf(segment1, segment2, lag.max = min(100, min_length - 1), plot = FALSE)
  max_correlation <- max(ccf_result$acf)
  optimal_lag <- ccf_result$lag[which.max(ccf_result$acf)]
  
  # Add additional metrics to result
  result <- c(
    result,
    list(
      correlation = correlation,
      rmse = rmse,
      mean_absolute_error = mean_abs_error,
      max_cross_correlation = max_correlation,
      optimal_lag = optimal_lag
    )
  )
  
  return(result)
}
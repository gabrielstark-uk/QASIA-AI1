#!/usr/bin/env Rscript

# Audify AI - R Statistical Module for Audio Analysis
# This script provides basic statistical functions for audio processing

# Load required libraries
tryCatch({
  library(ggplot2)
  library(dplyr)
  library(jsonlite)
}, error = function(e) {
  # Install missing packages
  missing_packages <- c("ggplot2", "dplyr", "jsonlite")
  install.packages(missing_packages, repos = "http://cran.us.r-project.org")
  
  # Try loading again
  library(ggplot2)
  library(dplyr)
  library(jsonlite)
})

# Main function to compute basic stats on audio data
compute_audio_stats <- function(audio_file_path, output_path) {
  # Check if file exists
  if (!file.exists(audio_file_path)) {
    stop(paste("Error: File not found:", audio_file_path))
  }
  
  # Read audio data (assuming CSV format with time and amplitude columns)
  audio_data <- read.csv(audio_file_path)
  
  # Compute basic statistics
  basic_stats <- list(
    mean = mean(audio_data$amplitude),
    median = median(audio_data$amplitude),
    std_dev = sd(audio_data$amplitude),
    min = min(audio_data$amplitude),
    max = max(audio_data$amplitude),
    range = max(audio_data$amplitude) - min(audio_data$amplitude),
    iqr = IQR(audio_data$amplitude),
    skewness = mean((audio_data$amplitude - mean(audio_data$amplitude))^3) / sd(audio_data$amplitude)^3,
    kurtosis = mean((audio_data$amplitude - mean(audio_data$amplitude))^4) / sd(audio_data$amplitude)^4 - 3
  )
  
  # Compute zero-crossing rate
  zero_crossings <- sum(diff(sign(audio_data$amplitude)) != 0)
  zcr <- zero_crossings / (length(audio_data$amplitude) - 1)
  
  # Compute energy envelope
  frame_size <- min(100, nrow(audio_data))
  if (nrow(audio_data) >= frame_size) {
    num_frames <- floor(nrow(audio_data) / frame_size)
    energy_envelope <- numeric(num_frames)
    
    for (i in 1:num_frames) {
      start_idx <- (i - 1) * frame_size + 1
      end_idx <- min(i * frame_size, nrow(audio_data))
      frame <- audio_data$amplitude[start_idx:end_idx]
      energy_envelope[i] <- sum(frame^2) / length(frame)
    }
  } else {
    energy_envelope <- mean(audio_data$amplitude^2)
  }
  
  # Package results
  results <- list(
    basic_statistics = basic_stats,
    zero_crossing_rate = zcr,
    energy_envelope = as.numeric(energy_envelope)
  )
  
  # Write to output
  write(toJSON(results, auto_unbox = TRUE), output_path)
  
  return(TRUE)
}

# Parse command line arguments
args <- commandArgs(trailingOnly = TRUE)

if (length(args) >= 2) {
  input_path <- args[1]
  output_path <- args[2]
  
  tryCatch({
    success <- compute_audio_stats(input_path, output_path)
    if (success) {
      cat("Analysis completed successfully.\n")
      quit(status = 0)
    }
  }, error = function(e) {
    cat(paste("Error:", e$message, "\n"))
    quit(status = 1)
  })
} else {
  cat("Usage: Rscript basic_stats.R <input_csv_path> <output_json_path>\n")
  quit(status = 1)
}
import os
import tempfile
import subprocess
import json
import logging
import numpy as np
import pandas as pd
from io import StringIO

# Set up logging
logger = logging.getLogger(__name__)

class RAudioAnalytics:
    """
    Bridge to R statistical computing for advanced audio analytics.
    This provides high-precision statistical analysis capabilities for audio processing,
    focusing on pattern recognition and advanced spectral analysis.
    
    Part of Audify AI's Multi-Language Architecture, leveraging R's statistical strengths.
    """
    
    def __init__(self):
        """Initialize the R analytics bridge."""
        # Check if R is installed
        try:
            result = subprocess.run(
                ["R", "--version"], 
                capture_output=True, 
                text=True, 
                check=True
            )
            logger.info(f"R detected: {result.stdout.split('\\n')[0]}")
            self.r_available = True
        except (subprocess.SubprocessError, FileNotFoundError) as e:
            logger.warning(f"R not found or error checking version: {e}")
            self.r_available = False
        
        # Path to R script directory
        self.r_script_dir = os.path.join("r")
        if not os.path.exists(self.r_script_dir):
            os.makedirs(self.r_script_dir)
        
        # Ensure the script directory exists
        if not os.path.exists(self.r_script_dir):
            logger.warning(f"R script directory not found at {self.r_script_dir}")
    
    def is_available(self):
        """Check if R processing is available."""
        return self.r_available
    
    def _prepare_r_script(self, script_content):
        """Prepare an R script for execution."""
        with tempfile.NamedTemporaryFile(delete=False, suffix='.R', mode='w') as script_file:
            script_file.write(script_content)
            return script_file.name
    
    def analyze_frequency_distribution(self, spectrum_data, sample_rate):
        """
        Use R to perform advanced statistical analysis of frequency distribution.
        
        Args:
            spectrum_data: 2D array containing spectral data (frequency bins x time frames)
            sample_rate: Sample rate of the audio
            
        Returns:
            Dictionary with detailed statistical analysis of frequency components
        """
        if not self.is_available():
            logger.error("R analytics not available")
            raise RuntimeError("R analytics not available")
            
        # Save spectrum data to temporary CSV file
        with tempfile.NamedTemporaryFile(delete=False, suffix='.csv', mode='w') as data_file:
            data_path = data_file.name
            
            # Flatten 2D spectrum to 1D for simplified analysis
            if len(spectrum_data.shape) > 1:
                # Average across time frames to get frequency profile
                freq_profile = np.mean(np.abs(spectrum_data), axis=1)
            else:
                freq_profile = np.abs(spectrum_data)
            
            # Calculate frequency bins
            freq_bins = np.fft.rfftfreq(len(freq_profile) * 2, d=1/sample_rate)
            
            # Create a pandas DataFrame and save to CSV
            df = pd.DataFrame({
                'frequency': freq_bins,
                'magnitude': freq_profile
            })
            df.to_csv(data_path, index=False)
        
        # Create R script for frequency analysis
        r_script = f"""
        # Load necessary libraries
        if (!require('ggplot2')) install.packages('ggplot2', repos='http://cran.us.r-project.org')
        if (!require('fitdistrplus')) install.packages('fitdistrplus', repos='http://cran.us.r-project.org')
        if (!require('jsonlite')) install.packages('jsonlite', repos='http://cran.us.r-project.org')
        
        library(ggplot2)
        library(fitdistrplus)
        library(jsonlite)
        
        # Load audio spectral data
        data <- read.csv("{data_path}")
        
        # Basic statistics
        freq_stats <- list(
            mean = mean(data$magnitude),
            median = median(data$magnitude),
            sd = sd(data$magnitude),
            min = min(data$magnitude),
            max = max(data$magnitude),
            quartiles = as.numeric(quantile(data$magnitude, probs = c(0.25, 0.5, 0.75)))
        )
        
        # Identify dominant frequencies (top 5)
        sorted_data <- data[order(data$magnitude, decreasing = TRUE), ]
        dominant_freqs <- head(sorted_data, 5)
        
        # Frequency distribution analysis
        # Attempt to fit common distributions
        # Normalize magnitude values to be positive and handle any zeros
        pos_magnitudes <- data$magnitude - min(data$magnitude) + 0.000001
        
        # Try to fit various distributions
        tryCatch({{
            gamma_fit <- fitdist(pos_magnitudes, "gamma")
            gamma_params <- list(
                shape = as.numeric(gamma_fit$estimate["shape"]),
                rate = as.numeric(gamma_fit$estimate["rate"]),
                aic = as.numeric(gamma_fit$aic)
            )
        }}, error = function(e) {{
            gamma_params <<- list(error = as.character(e))
        }})
        
        tryCatch({{
            lnorm_fit <- fitdist(pos_magnitudes, "lnorm")
            lnorm_params <- list(
                meanlog = as.numeric(lnorm_fit$estimate["meanlog"]),
                sdlog = as.numeric(lnorm_fit$estimate["sdlog"]),
                aic = as.numeric(lnorm_fit$aic)
            )
        }}, error = function(e) {{
            lnorm_params <<- list(error = as.character(e))
        }})
        
        # Frequency bands analysis
        bands <- list(
            sub_bass = c(20, 60),
            bass = c(60, 250),
            low_mid = c(250, 500),
            mid = c(500, 2000),
            upper_mid = c(2000, 4000),
            presence = c(4000, 6000),
            brilliance = c(6000, 20000)
        )
        
        band_analysis <- list()
        
        for (band_name in names(bands)) {{
            range <- bands[[band_name]]
            band_data <- subset(data, frequency >= range[1] & frequency <= range[2])
            
            if (nrow(band_data) > 0) {{
                band_analysis[[band_name]] <- list(
                    mean = mean(band_data$magnitude),
                    max = max(band_data$magnitude),
                    peak_freq = band_data$frequency[which.max(band_data$magnitude)],
                    energy_ratio = sum(band_data$magnitude) / sum(data$magnitude)
                )
            }} else {{
                band_analysis[[band_name]] <- list(
                    mean = 0,
                    max = 0,
                    peak_freq = 0,
                    energy_ratio = 0
                )
            }}
        }}
        
        # Compute spectral centroid
        spectral_centroid <- sum(data$frequency * data$magnitude) / sum(data$magnitude)
        
        # Compute spectral flatness (ratio of geometric mean to arithmetic mean)
        geo_mean <- exp(mean(log(pos_magnitudes)))
        arith_mean <- mean(pos_magnitudes)
        spectral_flatness <- geo_mean / arith_mean
        
        # Compute spectral roll-off (frequency below which 85% of spectral energy is contained)
        cumulative_energy <- cumsum(data$magnitude) / sum(data$magnitude)
        roll_off_index <- which(cumulative_energy >= 0.85)[1]
        spectral_roll_off <- ifelse(!is.na(roll_off_index), data$frequency[roll_off_index], max(data$frequency))
        
        # Prepare results
        results <- list(
            basic_statistics = freq_stats,
            dominant_frequencies = list(
                frequency = as.numeric(head(dominant_freqs$frequency, 5)),
                magnitude = as.numeric(head(dominant_freqs$magnitude, 5))
            ),
            distribution_fits = list(
                gamma = gamma_params,
                lognormal = lnorm_params
            ),
            band_analysis = band_analysis,
            spectral_features = list(
                centroid = spectral_centroid,
                flatness = spectral_flatness,
                roll_off = spectral_roll_off
            )
        )
        
        # Write results to JSON file
        write(toJSON(results, auto_unbox = TRUE), "{data_path}.json")
        """
        
        script_path = self._prepare_r_script(r_script)
        
        try:
            # Execute R script
            result = subprocess.run(
                ["Rscript", script_path],
                capture_output=True,
                text=True,
                check=True
            )
            
            logger.info(f"R frequency analysis completed: {result.stdout}")
            
            # Load results from JSON file
            json_path = f"{data_path}.json"
            if os.path.exists(json_path):
                with open(json_path, 'r') as f:
                    analysis_results = json.load(f)
                
                # Clean up temporary files
                os.unlink(data_path)
                os.unlink(script_path)
                os.unlink(json_path)
                
                return analysis_results
            else:
                logger.error(f"R output JSON file not found: {json_path}")
                raise RuntimeError("R analysis failed: output file not found")
                
        except subprocess.SubprocessError as e:
            logger.error(f"Error running R script: {e}")
            if hasattr(e, 'stderr'):
                logger.error(f"R error output: {e.stderr}")
            raise RuntimeError(f"Error in R processing: {e}")
        finally:
            # Ensure all temporary files are cleaned up
            for file_path in [script_path, data_path, f"{data_path}.json"]:
                if os.path.exists(file_path):
                    try:
                        os.unlink(file_path)
                    except Exception as e:
                        logger.warning(f"Error removing temporary file {file_path}: {e}")
    
    def analyze_speaker_characteristics(self, mfcc_features):
        """
        Use R to analyze speaker characteristics from MFCC features.
        
        Args:
            mfcc_features: Array of MFCC features extracted from audio
            
        Returns:
            Dictionary with speaker characteristic analysis
        """
        if not self.is_available():
            logger.error("R analytics not available")
            raise RuntimeError("R analytics not available")
            
        # Save MFCC data to temporary CSV file
        with tempfile.NamedTemporaryFile(delete=False, suffix='.csv', mode='w') as data_file:
            data_path = data_file.name
            
            # Convert MFCC features to pandas DataFrame
            mfcc_df = pd.DataFrame(mfcc_features)
            mfcc_df.to_csv(data_path, index=False)
        
        # Create R script for speaker analysis
        r_script = f"""
        # Load necessary libraries
        if (!require('ggplot2')) install.packages('ggplot2', repos='http://cran.us.r-project.org')
        if (!require('cluster')) install.packages('cluster', repos='http://cran.us.r-project.org')
        if (!require('jsonlite')) install.packages('jsonlite', repos='http://cran.us.r-project.org')
        
        library(ggplot2)
        library(cluster)
        library(jsonlite)
        
        # Load MFCC data
        data <- read.csv("{data_path}")
        
        # Compute mean and standard deviation for each MFCC coefficient
        mfcc_means <- colMeans(data)
        mfcc_sds <- apply(data, 2, sd)
        
        # Cluster analysis to detect potential multiple speakers
        # Determine optimal number of clusters using silhouette width
        max_clusters <- min(5, nrow(data) / 10)  # Reasonable upper limit
        if (max_clusters > 2) {{
            sil_width <- rep(0, max_clusters - 1)
            
            for (k in 2:max_clusters) {{
                km <- kmeans(data, centers = k, nstart = 10)
                ss <- silhouette(km$cluster, dist(data))
                sil_width[k-1] <- mean(ss[, 3])
            }}
            
            optimal_clusters <- which.max(sil_width) + 1
        }} else {{
            optimal_clusters <- 1
        }}
        
        # Perform final clustering with optimal number
        if (optimal_clusters > 1) {{
            km_final <- kmeans(data, centers = optimal_clusters, nstart = 25)
            cluster_sizes <- as.numeric(table(km_final$cluster))
            cluster_centers <- km_final$centers
            
            # Calculate distances between cluster centers (for speaker similarity)
            center_distances <- as.matrix(dist(cluster_centers))
        }} else {{
            cluster_sizes <- c(nrow(data))
            cluster_centers <- matrix(mfcc_means, nrow=1)
            center_distances <- matrix(0, nrow=1, ncol=1)
        }}
        
        # Infer general voice characteristics
        # MFCC1 correlates with overall energy
        # MFCC2 correlates with spectral tilt (bass vs. treble balance)
        # Higher MFCCs relate to vocal tract shape
        
        voice_characteristics <- list(
            energy = mfcc_means[1],
            spectral_tilt = mfcc_means[2],
            vocal_tract_length = if (length(mfcc_means) >= 3) mfcc_means[3] else NA,
            formant_variation = if (length(mfcc_sds) >= 3) mfcc_sds[3] else NA
        )
        
        # Voice stability metrics (lower SD = more stable voice)
        stability_metrics <- list(
            energy_stability = 1 / (mfcc_sds[1] + 0.0001),
            pitch_stability = if (length(mfcc_sds) >= 2) 1 / (mfcc_sds[2] + 0.0001) else NA,
            articulation_stability = if (length(mfcc_sds) >= 4) 1 / (mean(mfcc_sds[3:4]) + 0.0001) else NA
        )
        
        # Gender probability estimation based on MFCC distributions
        # This is a simplified heuristic model, not a precise classifier
        if (length(mfcc_means) >= 3) {{
            # Lower MFCC1, higher MFCC2-4 often correlates with female voices
            # Higher MFCC1, lower MFCC2-4 often correlates with male voices
            gender_score <- mfcc_means[1] - mean(mfcc_means[2:min(4, length(mfcc_means))])
            male_prob <- 1 / (1 + exp(-gender_score))  # Sigmoid transformation
        }} else {{
            male_prob <- 0.5  # Insufficient data
        }}
        
        # Prepare results
        results <- list(
            mfcc_statistics = list(
                means = as.numeric(mfcc_means),
                standard_deviations = as.numeric(mfcc_sds)
            ),
            speaker_clustering = list(
                optimal_clusters = optimal_clusters,
                cluster_sizes = cluster_sizes,
                cluster_centers = if (optimal_clusters > 1) apply(cluster_centers, 1:2, as.numeric) else as.numeric(cluster_centers[1,])
            ),
            voice_characteristics = voice_characteristics,
            stability_metrics = stability_metrics,
            gender_estimation = list(
                male_probability = male_prob,
                female_probability = 1 - male_prob
            )
        )
        
        # Write results to JSON file
        write(toJSON(results, auto_unbox = TRUE), "{data_path}.json")
        """
        
        script_path = self._prepare_r_script(r_script)
        
        try:
            # Execute R script
            result = subprocess.run(
                ["Rscript", script_path],
                capture_output=True,
                text=True,
                check=True
            )
            
            logger.info(f"R speaker analysis completed: {result.stdout}")
            
            # Load results from JSON file
            json_path = f"{data_path}.json"
            if os.path.exists(json_path):
                with open(json_path, 'r') as f:
                    analysis_results = json.load(f)
                
                # Clean up temporary files
                os.unlink(data_path)
                os.unlink(script_path)
                os.unlink(json_path)
                
                return analysis_results
            else:
                logger.error(f"R output JSON file not found: {json_path}")
                raise RuntimeError("R analysis failed: output file not found")
                
        except subprocess.SubprocessError as e:
            logger.error(f"Error running R script: {e}")
            if hasattr(e, 'stderr'):
                logger.error(f"R error output: {e.stderr}")
            raise RuntimeError(f"Error in R processing: {e}")
        finally:
            # Ensure all temporary files are cleaned up
            for file_path in [script_path, data_path, f"{data_path}.json"]:
                if os.path.exists(file_path):
                    try:
                        os.unlink(file_path)
                    except Exception as e:
                        logger.warning(f"Error removing temporary file {file_path}: {e}")
    
    def analyze_audio_patterns(self, audio_data, sample_rate):
        """
        Use R to analyze recurring patterns and structures in audio.
        
        Args:
            audio_data: Audio signal data
            sample_rate: Sample rate of the audio
            
        Returns:
            Dictionary with pattern analysis results
        """
        if not self.is_available():
            logger.error("R analytics not available")
            raise RuntimeError("R analytics not available")
            
        # Save audio data to temporary CSV file
        with tempfile.NamedTemporaryFile(delete=False, suffix='.csv', mode='w') as data_file:
            data_path = data_file.name
            
            # Ensure audio is mono
            if len(audio_data.shape) > 1:
                audio_mono = np.mean(audio_data, axis=1)
            else:
                audio_mono = audio_data
            
            # Convert to pandas DataFrame with time index
            time_values = np.arange(len(audio_mono)) / sample_rate
            audio_df = pd.DataFrame({
                'time': time_values,
                'amplitude': audio_mono
            })
            audio_df.to_csv(data_path, index=False)
        
        # Create R script for pattern analysis
        r_script = f"""
        # Load necessary libraries
        if (!require('ggplot2')) install.packages('ggplot2', repos='http://cran.us.r-project.org')
        if (!require('forecast')) install.packages('forecast', repos='http://cran.us.r-project.org')
        if (!require('TSA')) install.packages('TSA', repos='http://cran.us.r-project.org')
        if (!require('jsonlite')) install.packages('jsonlite', repos='http://cran.us.r-project.org')
        
        library(ggplot2)
        library(forecast)
        library(TSA)
        library(jsonlite)
        
        # Load audio data
        data <- read.csv("{data_path}")
        
        # Convert to time series
        ts_data <- ts(data$amplitude, frequency = {sample_rate})
        
        # Down-sample for more efficient analysis (every 100 samples)
        ds_factor <- 100
        ds_data <- ts_data[seq(1, length(ts_data), by=ds_factor)]
        ds_frequency <- {sample_rate} / ds_factor
        
        # Create proper time series with new frequency
        ts_downsampled <- ts(ds_data, frequency = ds_frequency)
        
        # Autocorrelation analysis to find repeating patterns
        acf_result <- tryCatch({{
            acf_values <- acf(ts_downsampled, lag.max = min(1000, length(ts_downsampled) - 1), plot = FALSE)
            list(
                lags = as.numeric(acf_values$lag),
                acf = as.numeric(acf_values$acf)
            )
        }}, error = function(e) {{
            list(error = as.character(e))
        }})
        
        # Periodogram analysis to find frequency components
        periodogram_result <- tryCatch({{
            spec <- spectrum(ts_downsampled, spans = c(3, 3), plot = FALSE)
            list(
                frequencies = as.numeric(spec$freq * ds_frequency),
                spectrum = as.numeric(spec$spec)
            )
        }}, error = function(e) {{
            list(error = as.character(e))
        }})
        
        # Find dominant periods/frequencies
        if (!is.null(acf_result$acf)) {{
            # Remove lag 0 (always 1.0)
            acf_values <- acf_result$acf[-1]
            lags <- acf_result$lags[-1]
            
            # Find peaks in autocorrelation (local maxima)
            peaks <- which(diff(sign(diff(c(-Inf, acf_values, -Inf)))) == -2)
            
            if (length(peaks) > 0) {{
                # Get highest peaks
                sorted_peaks <- peaks[order(acf_values[peaks], decreasing = TRUE)]
                top_peaks <- head(sorted_peaks, 5)
                
                # Calculate periods in seconds
                dominant_periods <- lags[top_peaks] / ds_frequency
                dominant_acf_values <- acf_values[top_peaks]
            }} else {{
                dominant_periods <- numeric(0)
                dominant_acf_values <- numeric(0)
            }}
        }} else {{
            dominant_periods <- numeric(0)
            dominant_acf_values <- numeric(0)
        }}
        
        # Calculate rhythm regularity - coefficient of variation of peak distances
        rhythm_regularity <- NA
        if (length(dominant_periods) >= 2) {{
            rhythm_regularity <- 1 - (sd(dominant_periods) / mean(dominant_periods))
        }}
        
        # Extract top spectrum peaks if available
        if (!is.null(periodogram_result$spectrum)) {{
            spectrum_values <- periodogram_result$spectrum
            freq_values <- periodogram_result$frequencies
            
            # Find peaks in spectrum (local maxima)
            spec_peaks <- which(diff(sign(diff(c(-Inf, spectrum_values, -Inf)))) == -2)
            
            if (length(spec_peaks) > 0) {{
                # Get highest peaks
                sorted_spec_peaks <- spec_peaks[order(spectrum_values[spec_peaks], decreasing = TRUE)]
                top_spec_peaks <- head(sorted_spec_peaks, 5)
                
                # Get dominant frequencies
                dominant_frequencies <- freq_values[top_spec_peaks]
                dominant_spectrum_values <- spectrum_values[top_spec_peaks]
            }} else {{
                dominant_frequencies <- numeric(0)
                dominant_spectrum_values <- numeric(0)
            }}
        }} else {{
            dominant_frequencies <- numeric(0)
            dominant_spectrum_values <- numeric(0)
        }}
        
        # Calculate basic statistics for signal structure
        signal_stats <- list(
            mean = mean(data$amplitude),
            sd = sd(data$amplitude),
            skewness = mean((data$amplitude - mean(data$amplitude))^3) / sd(data$amplitude)^3,
            kurtosis = mean((data$amplitude - mean(data$amplitude))^4) / sd(data$amplitude)^4 - 3,
            zero_crossing_rate = sum(diff(sign(data$amplitude)) != 0) / length(data$amplitude)
        )
        
        # Estimate tempo if we have dominant periods
        estimated_tempo <- NA
        if (length(dominant_periods) > 0) {{
            # Convert periods to BPM (beats per minute)
            potential_tempos <- 60 / dominant_periods
            # Filter to reasonable tempo range (40-240 BPM)
            reasonable_tempos <- potential_tempos[potential_tempos >= 40 & potential_tempos <= 240]
            
            if (length(reasonable_tempos) > 0) {{
                estimated_tempo <- reasonable_tempos[1]  # Most dominant
            }}
        }}
        
        # Prepare results
        results <- list(
            pattern_analysis = list(
                autocorrelation = acf_result,
                periodogram = periodogram_result,
                dominant_periods = list(
                    periods = as.numeric(dominant_periods),
                    strengths = as.numeric(dominant_acf_values)
                ),
                dominant_frequencies = list(
                    frequencies = as.numeric(dominant_frequencies),
                    strengths = as.numeric(dominant_spectrum_values)
                )
            ),
            rhythm_metrics = list(
                regularity = rhythm_regularity,
                estimated_tempo = estimated_tempo,
                zero_crossing_rate = signal_stats$zero_crossing_rate
            ),
            signal_statistics = signal_stats
        )
        
        # Write results to JSON file
        write(toJSON(results, auto_unbox = TRUE), "{data_path}.json")
        """
        
        script_path = self._prepare_r_script(r_script)
        
        try:
            # Execute R script
            result = subprocess.run(
                ["Rscript", script_path],
                capture_output=True,
                text=True,
                check=True
            )
            
            logger.info(f"R pattern analysis completed: {result.stdout}")
            
            # Load results from JSON file
            json_path = f"{data_path}.json"
            if os.path.exists(json_path):
                with open(json_path, 'r') as f:
                    analysis_results = json.load(f)
                
                # Clean up temporary files
                os.unlink(data_path)
                os.unlink(script_path)
                os.unlink(json_path)
                
                return analysis_results
            else:
                logger.error(f"R output JSON file not found: {json_path}")
                raise RuntimeError("R analysis failed: output file not found")
                
        except subprocess.SubprocessError as e:
            logger.error(f"Error running R script: {e}")
            if hasattr(e, 'stderr'):
                logger.error(f"R error output: {e.stderr}")
            raise RuntimeError(f"Error in R processing: {e}")
        finally:
            # Ensure all temporary files are cleaned up
            for file_path in [script_path, data_path, f"{data_path}.json"]:
                if os.path.exists(file_path):
                    try:
                        os.unlink(file_path)
                    except Exception as e:
                        logger.warning(f"Error removing temporary file {file_path}: {e}")

# Create a singleton instance
r_audio_analytics = RAudioAnalytics()
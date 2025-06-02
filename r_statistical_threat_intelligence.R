# R Statistical Threat Intelligence and Analytics System
# Advanced pattern recognition, risk assessment, and threat classification

library(stats)
library(cluster)
library(forecast)
library(jsonlite)
library(Matrix)

# Global threat intelligence database
threat_intelligence_db <- data.frame(
  threat_id = character(),
  timestamp = as.POSIXct(character()),
  latitude = numeric(),
  longitude = numeric(),
  threat_type = character(),
  intensity = numeric(),
  frequency_signature = character(),
  confidence = numeric(),
  neutralized = logical(),
  stringsAsFactors = FALSE
)

# Advanced statistical models for threat analysis
threat_models <- list(
  clustering_model = NULL,
  temporal_model = NULL,
  spatial_model = NULL,
  risk_assessment_model = NULL
)

# Initialize threat intelligence system
initialize_threat_intelligence <- function() {
  cat("Initializing R Statistical Threat Intelligence System\n")
  cat("Loading advanced statistical models for threat analysis\n")
  
  # Initialize clustering model for threat pattern recognition
  threat_models$clustering_model <<- list(
    centers = 4,  # Four main threat types
    algorithm = "kmeans",
    features = c("latitude", "longitude", "intensity", "temporal_pattern")
  )
  
  # Initialize temporal forecasting model
  threat_models$temporal_model <<- list(
    method = "arima",
    seasonality = 24,  # 24-hour cycles
    forecast_horizon = 48  # 48 hours ahead
  )
  
  # Initialize spatial analysis model
  threat_models$spatial_model <<- list(
    kernel = "gaussian",
    bandwidth = 0.001,  # ~100m in decimal degrees
    grid_resolution = 100
  )
  
  cat("Statistical models initialized successfully\n")
  return(TRUE)
}

# Add threat observation to intelligence database
add_threat_observation <- function(threat_data) {
  tryCatch({
    # Parse threat data
    if (is.character(threat_data)) {
      threat_json <- fromJSON(threat_data)
    } else {
      threat_json <- threat_data
    }
    
    # Validate required fields
    required_fields <- c("threat_id", "timestamp", "latitude", "longitude", 
                        "threat_type", "intensity", "confidence")
    
    missing_fields <- setdiff(required_fields, names(threat_json))
    if (length(missing_fields) > 0) {
      stop(paste("Missing required fields:", paste(missing_fields, collapse = ", ")))
    }
    
    # Add to database
    new_row <- data.frame(
      threat_id = threat_json$threat_id,
      timestamp = as.POSIXct(threat_json$timestamp),
      latitude = as.numeric(threat_json$latitude),
      longitude = as.numeric(threat_json$longitude),
      threat_type = threat_json$threat_type,
      intensity = as.numeric(threat_json$intensity),
      frequency_signature = ifelse(is.null(threat_json$frequency_signature), 
                                  "", threat_json$frequency_signature),
      confidence = as.numeric(threat_json$confidence),
      neutralized = ifelse(is.null(threat_json$neutralized), FALSE, threat_json$neutralized),
      stringsAsFactors = FALSE
    )
    
    threat_intelligence_db <<- rbind(threat_intelligence_db, new_row)
    
    # Maintain database size (keep last 10000 records)
    if (nrow(threat_intelligence_db) > 10000) {
      threat_intelligence_db <<- tail(threat_intelligence_db, 10000)
    }
    
    cat("Added threat observation:", threat_json$threat_id, "\n")
    return(TRUE)
    
  }, error = function(e) {
    cat("Error adding threat observation:", e$message, "\n")
    return(FALSE)
  })
}

# Perform advanced clustering analysis on threat patterns
perform_threat_clustering <- function(min_threats = 50) {
  if (nrow(threat_intelligence_db) < min_threats) {
    cat("Insufficient data for clustering analysis\n")
    return(NULL)
  }
  
  tryCatch({
    # Prepare clustering features
    clustering_data <- threat_intelligence_db[, c("latitude", "longitude", "intensity")]
    
    # Add temporal features
    clustering_data$hour_of_day <- as.numeric(format(threat_intelligence_db$timestamp, "%H"))
    clustering_data$day_of_week <- as.numeric(format(threat_intelligence_db$timestamp, "%u"))
    
    # Add threat type encoding
    threat_types <- unique(threat_intelligence_db$threat_type)
    for (i in seq_along(threat_types)) {
      clustering_data[[paste0("type_", threat_types[i])]] <- 
        as.numeric(threat_intelligence_db$threat_type == threat_types[i])
    }
    
    # Normalize features
    clustering_data_scaled <- scale(clustering_data)
    
    # Perform k-means clustering
    set.seed(42)  # For reproducible results
    k <- min(threat_models$clustering_model$centers, nrow(clustering_data_scaled))
    clustering_result <- kmeans(clustering_data_scaled, centers = k, nmax = 100)
    
    # Calculate cluster statistics
    cluster_stats <- data.frame(
      cluster = 1:k,
      size = clustering_result$size,
      threat_density = clustering_result$size / sum(clustering_result$size),
      avg_intensity = tapply(threat_intelligence_db$intensity, 
                           clustering_result$cluster, mean),
      dominant_type = tapply(threat_intelligence_db$threat_type, 
                           clustering_result$cluster, function(x) names(sort(table(x), decreasing = TRUE))[1])
    )
    
    # Identify high-risk clusters
    cluster_stats$risk_level <- ifelse(cluster_stats$avg_intensity > 0.8, "CRITICAL",
                                     ifelse(cluster_stats$avg_intensity > 0.6, "HIGH",
                                           ifelse(cluster_stats$avg_intensity > 0.4, "MEDIUM", "LOW")))
    
    cat("Clustering analysis completed:\n")
    print(cluster_stats)
    
    return(list(
      clusters = clustering_result$cluster,
      centers = clustering_result$centers,
      statistics = cluster_stats,
      model = clustering_result
    ))
    
  }, error = function(e) {
    cat("Error in clustering analysis:", e$message, "\n")
    return(NULL)
  })
}

# Temporal threat pattern analysis and forecasting
analyze_temporal_patterns <- function(forecast_hours = 48) {
  if (nrow(threat_intelligence_db) < 24) {
    cat("Insufficient data for temporal analysis\n")
    return(NULL)
  }
  
  tryCatch({
    # Aggregate threats by hour
    threat_intelligence_db$hour <- format(threat_intelligence_db$timestamp, "%Y-%m-%d %H:00:00")
    hourly_counts <- aggregate(threat_id ~ hour, threat_intelligence_db, length)
    names(hourly_counts)[2] <- "threat_count"
    
    # Create time series
    hourly_counts$hour <- as.POSIXct(hourly_counts$hour)
    hourly_counts <- hourly_counts[order(hourly_counts$hour), ]
    
    # Fill missing hours with zeros
    full_time_seq <- seq(from = min(hourly_counts$hour), 
                        to = max(hourly_counts$hour), 
                        by = "hour")
    
    full_data <- data.frame(hour = full_time_seq)
    full_data <- merge(full_data, hourly_counts, by = "hour", all.x = TRUE)
    full_data$threat_count[is.na(full_data$threat_count)] <- 0
    
    # Create time series object
    ts_data <- ts(full_data$threat_count, frequency = 24)  # Daily seasonality
    
    # Fit ARIMA model
    arima_model <- auto.arima(ts_data, seasonal = TRUE, stepwise = FALSE)
    
    # Generate forecast
    forecast_result <- forecast(arima_model, h = forecast_hours)
    
    # Calculate forecast statistics
    forecast_stats <- data.frame(
      hour = seq(from = max(full_data$hour) + 3600, 
                by = 3600, 
                length.out = forecast_hours),
      predicted_threats = as.numeric(forecast_result$mean),
      lower_bound = as.numeric(forecast_result$lower[, 2]),  # 95% CI
      upper_bound = as.numeric(forecast_result$upper[, 2]),
      confidence_interval = as.numeric(forecast_result$upper[, 2]) - as.numeric(forecast_result$lower[, 2])
    )
    
    # Identify peak threat periods
    forecast_stats$risk_period <- ifelse(forecast_stats$predicted_threats > quantile(forecast_stats$predicted_threats, 0.75), 
                                        "HIGH", "NORMAL")
    
    cat("Temporal analysis completed for", forecast_hours, "hours\n")
    cat("Peak threat periods identified:", sum(forecast_stats$risk_period == "HIGH"), "\n")
    
    return(list(
      historical_data = full_data,
      model = arima_model,
      forecast = forecast_stats,
      model_accuracy = accuracy(arima_model)
    ))
    
  }, error = function(e) {
    cat("Error in temporal analysis:", e$message, "\n")
    return(NULL)
  })
}

# Spatial threat density analysis and hotspot detection
analyze_spatial_patterns <- function(scan_area = NULL) {
  if (nrow(threat_intelligence_db) < 10) {
    cat("Insufficient data for spatial analysis\n")
    return(NULL)
  }
  
  tryCatch({
    # Filter by scan area if provided
    spatial_data <- threat_intelligence_db
    if (!is.null(scan_area)) {
      lat_range <- c(scan_area$center_lat - scan_area$radius/111000, 
                    scan_area$center_lat + scan_area$radius/111000)
      lon_range <- c(scan_area$center_lon - scan_area$radius/111000, 
                    scan_area$center_lon + scan_area$radius/111000)
      
      spatial_data <- spatial_data[spatial_data$latitude >= lat_range[1] & 
                                  spatial_data$latitude <= lat_range[2] &
                                  spatial_data$longitude >= lon_range[1] & 
                                  spatial_data$longitude <= lon_range[2], ]
    }
    
    if (nrow(spatial_data) < 5) {
      cat("Insufficient data in specified area\n")
      return(NULL)
    }
    
    # Calculate spatial density using kernel density estimation
    coords <- cbind(spatial_data$longitude, spatial_data$latitude)
    
    # Create density grid
    grid_resolution <- threat_models$spatial_model$grid_resolution
    lon_seq <- seq(min(coords[, 1]), max(coords[, 1]), length.out = grid_resolution)
    lat_seq <- seq(min(coords[, 2]), max(coords[, 2]), length.out = grid_resolution)
    
    # Calculate density at each grid point
    density_grid <- expand.grid(lon = lon_seq, lat = lat_seq)
    density_values <- numeric(nrow(density_grid))
    
    bandwidth <- threat_models$spatial_model$bandwidth
    
    for (i in 1:nrow(density_grid)) {
      distances <- sqrt((coords[, 1] - density_grid$lon[i])^2 + 
                       (coords[, 2] - density_grid$lat[i])^2)
      # Gaussian kernel
      weights <- exp(-distances^2 / (2 * bandwidth^2))
      density_values[i] <- sum(weights * spatial_data$intensity)
    }
    
    density_grid$density <- density_values
    
    # Identify hotspots (top 10% density)
    hotspot_threshold <- quantile(density_values, 0.9)
    hotspots <- density_grid[density_grid$density >= hotspot_threshold, ]
    
    # Calculate hotspot statistics
    hotspot_stats <- data.frame(
      hotspot_id = 1:nrow(hotspots),
      latitude = hotspots$lat,
      longitude = hotspots$lon,
      threat_density = hotspots$density,
      risk_level = ifelse(hotspots$density > quantile(density_values, 0.95), "CRITICAL",
                         ifelse(hotspots$density > quantile(density_values, 0.9), "HIGH", "MEDIUM"))
    )
    
    # Calculate threat type distribution in hotspots
    for (i in 1:nrow(hotspot_stats)) {
      nearby_threats <- spatial_data[sqrt((spatial_data$longitude - hotspot_stats$longitude[i])^2 + 
                                         (spatial_data$latitude - hotspot_stats$latitude[i])^2) < bandwidth, ]
      
      if (nrow(nearby_threats) > 0) {
        dominant_type <- names(sort(table(nearby_threats$threat_type), decreasing = TRUE))[1]
        hotspot_stats$dominant_threat_type[i] <- dominant_type
      } else {
        hotspot_stats$dominant_threat_type[i] <- "unknown"
      }
    }
    
    cat("Spatial analysis completed\n")
    cat("Hotspots identified:", nrow(hotspots), "\n")
    
    return(list(
      density_grid = density_grid,
      hotspots = hotspot_stats,
      total_threats_analyzed = nrow(spatial_data),
      analysis_area = list(
        lat_range = range(spatial_data$latitude),
        lon_range = range(spatial_data$longitude)
      )
    ))
    
  }, error = function(e) {
    cat("Error in spatial analysis:", e$message, "\n")
    return(NULL)
  })
}

# Advanced risk assessment using statistical modeling
calculate_threat_risk_assessment <- function(location, threat_type = NULL, time_window = 24) {
  if (nrow(threat_intelligence_db) < 10) {
    return(list(risk_score = 0.1, confidence = 0.0, factors = "Insufficient data"))
  }
  
  tryCatch({
    target_lat <- location$latitude
    target_lon <- location$longitude
    current_time <- Sys.time()
    
    # Filter relevant threats
    time_cutoff <- current_time - (time_window * 3600)  # Convert hours to seconds
    recent_threats <- threat_intelligence_db[threat_intelligence_db$timestamp >= time_cutoff, ]
    
    if (!is.null(threat_type)) {
      recent_threats <- recent_threats[recent_threats$threat_type == threat_type, ]
    }
    
    if (nrow(recent_threats) == 0) {
      return(list(risk_score = 0.1, confidence = 0.0, factors = "No recent threats"))
    }
    
    # Calculate distance-based risk factors
    distances <- sqrt((recent_threats$longitude - target_lon)^2 + 
                     (recent_threats$latitude - target_lat)^2) * 111000  # Convert to meters
    
    # Risk factors
    proximity_risk <- sum(exp(-distances / 500)) / nrow(recent_threats)  # 500m decay
    intensity_risk <- mean(recent_threats$intensity)
    frequency_risk <- nrow(recent_threats) / time_window
    
    # Temporal risk (higher risk during peak hours)
    current_hour <- as.numeric(format(current_time, "%H"))
    hourly_pattern <- table(format(threat_intelligence_db$timestamp, "%H"))
    if (length(hourly_pattern) > 0) {
      current_hour_key <- sprintf("%02d", current_hour)
      if (current_hour_key %in% names(hourly_pattern)) {
        temporal_risk <- as.numeric(hourly_pattern[current_hour_key]) / max(hourly_pattern)
      } else {
        temporal_risk <- 0.5
      }
    } else {
      temporal_risk <- 0.5
    }
    
    # Calculate neutralization success rate
    if (nrow(recent_threats) > 0) {
      neutralization_rate <- sum(recent_threats$neutralized) / nrow(recent_threats)
      defense_effectiveness <- neutralization_rate
    } else {
      defense_effectiveness <- 0.5
    }
    
    # Combined risk score (0-1 scale)
    risk_components <- c(
      proximity = min(proximity_risk, 1.0),
      intensity = intensity_risk,
      frequency = min(frequency_risk / 5, 1.0),  # Normalize to max 5 threats/hour
      temporal = temporal_risk,
      defense_gap = 1 - defense_effectiveness
    )
    
    weights <- c(0.3, 0.25, 0.2, 0.15, 0.1)
    risk_score <- sum(risk_components * weights)
    
    # Calculate confidence based on data quantity and recency
    data_confidence <- min(nrow(recent_threats) / 20, 1.0)  # Max confidence at 20+ threats
    recency_confidence <- exp(-as.numeric(difftime(current_time, max(recent_threats$timestamp), units = "hours")) / 24)
    
    confidence <- (data_confidence + recency_confidence) / 2
    
    # Risk categorization
    risk_category <- ifelse(risk_score > 0.8, "CRITICAL",
                           ifelse(risk_score > 0.6, "HIGH",
                                 ifelse(risk_score > 0.4, "MEDIUM", "LOW")))
    
    result <- list(
      risk_score = round(risk_score, 3),
      risk_category = risk_category,
      confidence = round(confidence, 3),
      components = risk_components,
      recommendations = generate_risk_recommendations(risk_score, risk_components),
      threats_analyzed = nrow(recent_threats),
      analysis_radius = "1000m",
      time_window_hours = time_window
    )
    
    cat("Risk assessment completed for location:", target_lat, ",", target_lon, "\n")
    cat("Risk level:", risk_category, "( Score:", round(risk_score, 3), ")\n")
    
    return(result)
    
  }, error = function(e) {
    cat("Error in risk assessment:", e$message, "\n")
    return(list(risk_score = 0.0, confidence = 0.0, factors = paste("Error:", e$message)))
  })
}

# Generate risk-based recommendations
generate_risk_recommendations <- function(risk_score, components) {
  recommendations <- c()
  
  if (components["proximity"] > 0.7) {
    recommendations <- c(recommendations, "Increase perimeter security due to nearby threat activity")
  }
  
  if (components["intensity"] > 0.8) {
    recommendations <- c(recommendations, "Deploy maximum countermeasures for high-intensity threats")
  }
  
  if (components["frequency"] > 0.6) {
    recommendations <- c(recommendations, "Implement continuous monitoring due to frequent threat activity")
  }
  
  if (components["temporal"] > 0.7) {
    recommendations <- c(recommendations, "Current time period shows elevated threat probability")
  }
  
  if (components["defense_gap"] > 0.5) {
    recommendations <- c(recommendations, "Enhance neutralization capabilities - low success rate detected")
  }
  
  if (risk_score > 0.8) {
    recommendations <- c(recommendations, "IMMEDIATE ACTION REQUIRED: Evacuate area and deploy all available countermeasures")
  } else if (risk_score > 0.6) {
    recommendations <- c(recommendations, "Elevated threat level: Increase security posture and monitoring")
  }
  
  if (length(recommendations) == 0) {
    recommendations <- "Maintain current security protocols"
  }
  
  return(recommendations)
}

# Generate comprehensive threat intelligence report
generate_intelligence_report <- function(include_predictions = TRUE) {
  cat("=== R STATISTICAL THREAT INTELLIGENCE REPORT ===\n")
  cat("Report generated:", format(Sys.time(), "%Y-%m-%d %H:%M:%S"), "\n")
  cat("Total threats in database:", nrow(threat_intelligence_db), "\n\n")
  
  if (nrow(threat_intelligence_db) == 0) {
    cat("No threat data available for analysis\n")
    return(invisible(NULL))
  }
  
  # Basic statistics
  threat_summary <- table(threat_intelligence_db$threat_type)
  cat("THREAT TYPE DISTRIBUTION:\n")
  print(threat_summary)
  cat("\n")
  
  # Intensity statistics
  cat("THREAT INTENSITY STATISTICS:\n")
  cat("Mean intensity:", round(mean(threat_intelligence_db$intensity), 3), "\n")
  cat("Max intensity:", round(max(threat_intelligence_db$intensity), 3), "\n")
  cat("High intensity threats (>0.8):", sum(threat_intelligence_db$intensity > 0.8), "\n\n")
  
  # Neutralization statistics
  neutralized_count <- sum(threat_intelligence_db$neutralized)
  neutralization_rate <- neutralized_count / nrow(threat_intelligence_db)
  cat("NEUTRALIZATION STATISTICS:\n")
  cat("Threats neutralized:", neutralized_count, "\n")
  cat("Neutralization rate:", round(neutralization_rate * 100, 1), "%\n\n")
  
  # Perform advanced analyses if sufficient data
  if (nrow(threat_intelligence_db) >= 20) {
    # Clustering analysis
    clustering_result <- perform_threat_clustering()
    if (!is.null(clustering_result)) {
      cat("CLUSTERING ANALYSIS SUMMARY:\n")
      print(clustering_result$statistics)
      cat("\n")
    }
    
    # Temporal analysis
    temporal_result <- analyze_temporal_patterns(24)
    if (!is.null(temporal_result)) {
      cat("TEMPORAL FORECAST (Next 24 hours):\n")
      next_24h <- temporal_result$forecast[1:min(24, nrow(temporal_result$forecast)), ]
      peak_hours <- next_24h[next_24h$risk_period == "HIGH", ]
      
      if (nrow(peak_hours) > 0) {
        cat("Peak threat periods identified:", nrow(peak_hours), "\n")
        cat("Average predicted threats during peaks:", round(mean(peak_hours$predicted_threats), 1), "\n")
      } else {
        cat("No peak threat periods predicted\n")
      }
      cat("\n")
    }
    
    # Spatial analysis
    spatial_result <- analyze_spatial_patterns()
    if (!is.null(spatial_result)) {
      cat("SPATIAL HOTSPOT ANALYSIS:\n")
      critical_hotspots <- sum(spatial_result$hotspots$risk_level == "CRITICAL")
      high_hotspots <- sum(spatial_result$hotspots$risk_level == "HIGH")
      cat("Critical risk hotspots:", critical_hotspots, "\n")
      cat("High risk hotspots:", high_hotspots, "\n")
      cat("\n")
    }
  }
  
  cat("=== END INTELLIGENCE REPORT ===\n")
  
  # Return structured data
  return(list(
    summary = threat_summary,
    neutralization_rate = neutralization_rate,
    total_threats = nrow(threat_intelligence_db),
    report_timestamp = Sys.time()
  ))
}

# Export main functions for Python integration
threat_intelligence_api <- list(
  initialize = initialize_threat_intelligence,
  add_observation = add_threat_observation,
  clustering_analysis = perform_threat_clustering,
  temporal_analysis = analyze_temporal_patterns,
  spatial_analysis = analyze_spatial_patterns,
  risk_assessment = calculate_threat_risk_assessment,
  generate_report = generate_intelligence_report
)

# Initialize system on load
initialize_threat_intelligence()

cat("R Statistical Threat Intelligence System loaded\n")
cat("Available functions: clustering analysis, temporal forecasting, spatial analysis, risk assessment\n")
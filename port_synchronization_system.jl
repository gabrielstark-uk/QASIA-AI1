"""
Julia-ADA Port Synchronization System
Automated system to maintain version consistency across all active ports
"""

using HTTP
using JSON
using Logging

# Port configuration
const ACTIVE_PORTS = [3000, 3001, 3002, 4000, 5001, 8080]
const BACKEND_PORT = 5000
const SYNC_INTERVAL = 30  # seconds

struct PortSyncManager
    ports::Vector{Int}
    backend_url::String
    last_sync::Float64
    
    function PortSyncManager(ports::Vector{Int}, backend_port::Int)
        new(ports, "http://0.0.0.0:$backend_port", time())
    end
end

"""
Check if a port is responsive and get version info
"""
function check_port_status(port::Int)
    try
        url = "http://0.0.0.0:$port/api/status"
        response = HTTP.get(url, readtimeout=5)
        if response.status == 200
            return true, JSON.parse(String(response.body))
        end
    catch e
        @warn "Port $port not responsive: $e"
    end
    return false, nothing
end

"""
Get the latest version configuration from backend
"""
function get_latest_config(manager::PortSyncManager)
    try
        url = "$(manager.backend_url)/api/quantum-security/config"
        response = HTTP.get(url, readtimeout=10)
        if response.status == 200
            config = JSON.parse(String(response.body))
            @info "Retrieved latest configuration: version $(config["version"])"
            return config
        end
    catch e
        @warn "Failed to get latest config: $e"
    end
    return nothing
end

"""
Synchronize a specific port with the latest configuration
"""
function sync_port(port::Int, config::Dict)
    try
        url = "http://0.0.0.0:$port/api/sync/update"
        headers = ["Content-Type" => "application/json"]
        body = JSON.json(config)
        
        response = HTTP.post(url, headers, body, readtimeout=15)
        if response.status == 200
            @info "Successfully synchronized port $port"
            return true
        else
            @warn "Failed to sync port $port: status $(response.status)"
        end
    catch e
        @warn "Error syncing port $port: $e"
    end
    return false
end

"""
Main synchronization loop
"""
function run_synchronization(manager::PortSyncManager)
    @info "Starting Julia-ADA Port Synchronization System"
    @info "Monitoring ports: $(manager.ports)"
    
    while true
        try
            # Get latest configuration
            latest_config = get_latest_config(manager)
            
            if latest_config !== nothing
                sync_count = 0
                
                # Synchronize each active port
                for port in manager.ports
                    is_active, status = check_port_status(port)
                    
                    if is_active
                        if sync_port(port, latest_config)
                            sync_count += 1
                        end
                    else
                        @warn "Port $port is not active, skipping synchronization"
                    end
                end
                
                @info "Synchronized $sync_count out of $(length(manager.ports)) ports"
                manager.last_sync = time()
            else
                @warn "Could not retrieve latest configuration, skipping sync cycle"
            end
            
        catch e
            @error "Synchronization error: $e"
        end
        
        # Wait for next sync interval
        sleep(SYNC_INTERVAL)
    end
end

"""
Initialize and start the synchronization system
"""
function main()
    @info "Initializing Julia-ADA Port Synchronization System"
    
    # Create synchronization manager
    sync_manager = PortSyncManager(ACTIVE_PORTS, BACKEND_PORT)
    
    # Start synchronization loop
    run_synchronization(sync_manager)
end

# Run the synchronization system
if abspath(PROGRAM_FILE) == @__FILE__
    main()
end
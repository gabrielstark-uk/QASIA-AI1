#!/usr/bin/env python3
"""
Auracast Blocker Command-Line Interface

This script provides a simple command-line interface for interacting with the
AuracastBlocker system, allowing users to detect and block unwanted audio transmissions.
"""

import argparse
import time
import sys
import logging
import json
from auracast_detector import AuracastDetector
from auracast_blocker import AuracastBlocker

# Configure logging
logging.basicConfig(level=logging.INFO, 
                   format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

def parse_arguments():
    """Parse command-line arguments."""
    parser = argparse.ArgumentParser(description="Auracast Blocker CLI - UNPRECEDENTED TECHNOLOGY")
    
    # Main commands
    subparsers = parser.add_subparsers(dest="command", help="Command to execute")
    
    # Detect command
    detect_parser = subparsers.add_parser("detect", help="Detect Auracast transmitters")
    detect_parser.add_argument("--time", "-t", type=int, default=10, 
                              help="Detection time in seconds")
    detect_parser.add_argument("--device", "-d", type=int, default=None,
                              help="Audio device index")
    
    # Block command
    block_parser = subparsers.add_parser("block", help="Block a transmitter")
    block_parser.add_argument("--id", required=True, help="Transmitter ID to block")
    block_parser.add_argument("--type", "-t", choices=["selective", "band_jam", "adaptive", "total_shield"],
                             default="selective", help="Block type")
    block_parser.add_argument("--duration", "-d", type=int, default=None,
                             help="Block duration in seconds (default: indefinite)")
    
    # Block frequency command
    block_freq_parser = subparsers.add_parser("block-freq", help="Block a frequency band")
    block_freq_parser.add_argument("--start", type=float, required=True,
                                  help="Start frequency in MHz")
    block_freq_parser.add_argument("--end", type=float, required=True,
                                  help="End frequency in MHz")
    block_freq_parser.add_argument("--type", "-t", choices=["selective", "band_jam", "adaptive", "total_shield"],
                                  default="band_jam", help="Block type")
    block_freq_parser.add_argument("--duration", "-d", type=int, default=None,
                                  help="Block duration in seconds (default: indefinite)")
    
    # Auto-block command
    auto_parser = subparsers.add_parser("auto", help="Start automatic blocking")
    auto_parser.add_argument("--time", "-t", type=int, default=None,
                            help="Runtime in seconds (default: indefinite)")
    auto_parser.add_argument("--sensitivity", "-s", type=float, default=0.7,
                            help="Detection sensitivity (0.0-1.0)")
    
    # Pattern commands
    pattern_parser = subparsers.add_parser("pattern", help="Manage block patterns")
    pattern_subparsers = pattern_parser.add_subparsers(dest="pattern_command", help="Pattern command")
    
    # Add pattern
    add_pattern_parser = pattern_subparsers.add_parser("add", help="Add a block pattern")
    add_pattern_parser.add_argument("--name", required=True, help="Pattern name")
    add_pattern_parser.add_argument("--type", required=True, choices=["name", "frequency_band", "modulation"],
                                   help="Pattern type")
    add_pattern_parser.add_argument("--config", required=True, help="Pattern config (JSON string)")
    
    # List patterns
    list_pattern_parser = pattern_subparsers.add_parser("list", help="List block patterns")
    
    # Remove pattern
    remove_pattern_parser = pattern_subparsers.add_parser("remove", help="Remove a block pattern")
    remove_pattern_parser.add_argument("--id", required=True, help="Pattern ID to remove")
    
    # Status commands
    status_parser = subparsers.add_parser("status", help="Show system status")
    
    # Save/load commands
    save_parser = subparsers.add_parser("save", help="Save configuration")
    save_parser.add_argument("--file", required=True, help="Path to save configuration")
    
    load_parser = subparsers.add_parser("load", help="Load configuration")
    load_parser.add_argument("--file", required=True, help="Path to load configuration from")
    
    return parser.parse_args()

def print_transmitters(transmitters):
    """Print detected transmitters in a formatted table."""
    if not transmitters:
        print("No transmitters detected.")
        return
        
    print("\n=== Detected Transmitters ===")
    print(f"{'ID':<20} {'Name':<30} {'Type':<15} {'Signal':<10} {'Frequency Band':<20}")
    print("-" * 95)
    
    for t in transmitters:
        signal = f"{t.get('signal_strength', 0):.3f}"
        print(f"{t['id']:<20} {t['name']:<30} {t.get('type', 'unknown'):<15} {signal:<10} {t.get('frequency_band', 'Unknown'):<20}")
    
    print()

def print_blocks(blocks):
    """Print active blocks in a formatted table."""
    if not blocks:
        print("No active blocks.")
        return
        
    print("\n=== Active Blocks ===")
    print(f"{'ID':<36} {'Type':<15} {'Target':<30} {'Duration':<15}")
    print("-" * 96)
    
    for block_id, block in blocks.items():
        # Calculate duration string
        if block.get("end_time"):
            duration = f"{int(block['end_time'] - block['start_time'])}s"
            remaining = int(block["end_time"] - time.time())
            if remaining > 0:
                duration += f" ({remaining}s left)"
        else:
            duration = "Indefinite"
            
        # Get target string
        if "transmitter_name" in block:
            target = block["transmitter_name"]
        else:
            target = block["frequency_band"]
            
        print(f"{block_id:<36} {block['block_type']:<15} {target:<30} {duration:<15}")
    
    print()

def run_detect(args):
    """Run the detect command."""
    print(f"Starting Auracast detection for {args.time} seconds...")
    
    detector = AuracastDetector()
    detector.start_detection(audio_device=args.device)
    
    try:
        for i in range(args.time):
            sys.stdout.write(f"\rDetecting: {i+1}/{args.time}s")
            sys.stdout.flush()
            time.sleep(1)
        sys.stdout.write("\n")
    except KeyboardInterrupt:
        print("\nDetection interrupted!")
    finally:
        detector.stop_detection()
        
    transmitters = detector.get_detected_transmitters()
    print_transmitters(transmitters)
    
    return 0

def run_block(args, blocker):
    """Run the block command."""
    block_id = blocker.block_transmitter(
        args.id,
        block_type=args.type,
        duration=args.duration
    )
    
    if not block_id:
        print(f"Failed to block transmitter: {args.id}")
        return 1
        
    print(f"Successfully blocked transmitter (ID: {args.id})")
    print(f"Block ID: {block_id}")
    print(f"Block type: {args.type}")
    print(f"Duration: {args.duration if args.duration else 'Indefinite'}")
    
    return 0

def run_block_freq(args, blocker):
    """Run the block-freq command."""
    block_id = blocker.block_frequency_band(
        args.start,
        args.end,
        block_type=args.type,
        duration=args.duration
    )
    
    if not block_id:
        print(f"Failed to block frequency band: {args.start}-{args.end} MHz")
        return 1
        
    print(f"Successfully blocked frequency band: {args.start}-{args.end} MHz")
    print(f"Block ID: {block_id}")
    print(f"Block type: {args.type}")
    print(f"Duration: {args.duration if args.duration else 'Indefinite'}")
    
    return 0

def run_auto(args, blocker):
    """Run the auto-block command."""
    success = blocker.start(auto_block=True, sensitivity=args.sensitivity)
    
    if not success:
        print("Failed to start auto-blocking")
        return 1
        
    print(f"Started automatic blocking with sensitivity {args.sensitivity}")
    print("Listening for transmitters to block...")
    
    try:
        if args.time:
            for i in range(args.time):
                sys.stdout.write(f"\rRuntime: {i+1}/{args.time}s | Active blocks: {len(blocker.get_active_blocks())}")
                sys.stdout.flush()
                time.sleep(1)
            sys.stdout.write("\n")
        else:
            print("Press Ctrl+C to stop...")
            while True:
                blocks = len(blocker.get_active_blocks())
                sys.stdout.write(f"\rRuntime: Indefinite | Active blocks: {blocks}")
                sys.stdout.flush()
                time.sleep(1)
    except KeyboardInterrupt:
        print("\nAuto-blocking interrupted!")
    finally:
        blocker.stop()
        
    return 0

def run_add_pattern(args, blocker):
    """Run the add pattern command."""
    try:
        config = json.loads(args.config)
    except json.JSONDecodeError:
        print("Error: Invalid JSON in config parameter")
        return 1
        
    pattern_id = blocker.add_block_pattern(args.name, args.type, config)
    
    print(f"Added block pattern: {args.name}")
    print(f"Pattern ID: {pattern_id}")
    print(f"Type: {args.type}")
    print(f"Configuration: {json.dumps(config, indent=2)}")
    
    return 0

def run_list_patterns(args, blocker):
    """Run the list patterns command."""
    if not blocker.block_list:
        print("No block patterns defined.")
        return 0
        
    print("\n=== Block Patterns ===")
    print(f"{'ID':<36} {'Name':<30} {'Type':<15} {'Enabled':<10}")
    print("-" * 91)
    
    for pattern_id, pattern in blocker.block_list.items():
        enabled = "Yes" if pattern.get("enabled", True) else "No"
        print(f"{pattern_id:<36} {pattern['name']:<30} {pattern['type']:<15} {enabled:<10}")
        
    print()
    return 0

def run_remove_pattern(args, blocker):
    """Run the remove pattern command."""
    success = blocker.remove_block_pattern(args.id)
    
    if not success:
        print(f"Failed to remove pattern: {args.id}")
        return 1
        
    print(f"Successfully removed pattern: {args.id}")
    return 0

def run_status(args, blocker):
    """Run the status command."""
    print("\n=== Auracast Blocker Status ===")
    print(f"Running: {'Yes' if blocker.is_running else 'No'}")
    print(f"Auto-block: {'Yes' if hasattr(blocker, 'auto_block') and blocker.auto_block else 'No'}")
    if hasattr(blocker, 'block_sensitivity'):
        print(f"Sensitivity: {blocker.block_sensitivity}")
    
    # Print block types
    print("\n=== Available Block Types ===")
    print(f"{'Type':<15} {'Description':<50} {'Energy':<10} {'Range':<10}")
    print("-" * 85)
    
    for type_name, type_config in blocker.block_types.items():
        print(f"{type_name:<15} {type_config['description']:<50} {type_config['energy_consumption']:<10} {type_config['effective_range']:<10}")
    
    # Print active blocks
    print_blocks(blocker.get_active_blocks())
    
    # Print detected transmitters
    print_transmitters(blocker.detector.get_detected_transmitters())
    
    # Print patterns
    if blocker.block_list:
        print("\n=== Block Patterns ===")
        print(f"{'ID':<36} {'Name':<30} {'Type':<15}")
        print("-" * 81)
        
        for pattern_id, pattern in blocker.block_list.items():
            print(f"{pattern_id:<36} {pattern['name']:<30} {pattern['type']:<15}")
    
    return 0

def run_save(args, blocker):
    """Run the save command."""
    success = blocker.save_configuration(args.file)
    
    if not success:
        print(f"Failed to save configuration to: {args.file}")
        return 1
        
    print(f"Configuration saved to: {args.file}")
    return 0

def run_load(args, blocker):
    """Run the load command."""
    success = blocker.load_configuration(args.file)
    
    if not success:
        print(f"Failed to load configuration from: {args.file}")
        return 1
        
    print(f"Configuration loaded from: {args.file}")
    return 0

def main():
    """Main function."""
    print("=================================================")
    print("Auracast Blocker CLI - UNPRECEDENTED TECHNOLOGY")
    print("Change with unrivalled protection")
    print("=================================================")
    
    args = parse_arguments()
    
    # Initialize components
    if args.command == "detect":
        return run_detect(args)
    
    # For all other commands, we need a blocker
    blocker = AuracastBlocker()
    
    # Handle commands
    if args.command == "block":
        return run_block(args, blocker)
    elif args.command == "block-freq":
        return run_block_freq(args, blocker)
    elif args.command == "auto":
        return run_auto(args, blocker)
    elif args.command == "status":
        return run_status(args, blocker)
    elif args.command == "save":
        return run_save(args, blocker)
    elif args.command == "load":
        return run_load(args, blocker)
    elif args.command == "pattern":
        if args.pattern_command == "add":
            return run_add_pattern(args, blocker)
        elif args.pattern_command == "list":
            return run_list_patterns(args, blocker)
        elif args.pattern_command == "remove":
            return run_remove_pattern(args, blocker)
        else:
            print("Unknown pattern command")
            return 1
    else:
        print("Please specify a command. Use --help for more information.")
        return 1

if __name__ == "__main__":
    sys.exit(main())
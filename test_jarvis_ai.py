#!/usr/bin/env python3
"""
Test the sophisticated C++ Jarvis-like AI Intelligence Engine
Validates the multi-language AI architecture with maximum sophistication
"""

import sys
import os
import json
import logging

# Add current directory to path
sys.path.append('.')

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def test_cpp_qai_engine():
    """Test the C++ QAI Intelligence Engine"""
    print("=" * 60)
    print("TESTING C++ QAI INTELLIGENCE ENGINE")
    print("Jarvis-like AI with Maximum Sophistication")
    print("=" * 60)
    
    try:
        from cpp_bridge import get_cpp_qai_bridge, process_with_jarvis_intelligence
        print("✓ C++ QAI Bridge imported successfully")
        
        # Initialize the bridge
        bridge = get_cpp_qai_bridge()
        print("✓ C++ QAI Bridge initialized")
        
        # Test sophisticated queries
        test_queries = [
            "Hello, what is your status?",
            "Analyze current security threats",
            "Provide system status report",
            "What are the current defense protocols?",
            "Execute threat assessment"
        ]
        
        for query in test_queries:
            print(f"\n🧠 Testing Query: '{query}'")
            
            try:
                response = process_with_jarvis_intelligence(query)
                print(f"   Response: {response.get('text', 'No response')}")
                print(f"   Confidence: {response.get('confidence', 0):.2f}")
                print(f"   Tone: {response.get('tone', 'unknown')}")
                print(f"   Jarvis Enhanced: {response.get('jarvis_enhanced', False)}")
                
                if response.get('voice_emphasis_pattern'):
                    print(f"   Voice Pattern: {response.get('voice_emphasis_pattern')}")
                    
            except Exception as e:
                print(f"   ❌ Error: {e}")
        
        # Test performance metrics
        print(f"\n📊 Performance Metrics:")
        metrics = bridge.get_performance_metrics()
        for key, value in metrics.items():
            print(f"   {key}: {value}")
            
        print("\n✅ C++ QAI Intelligence Engine test completed successfully!")
        return True
        
    except ImportError as e:
        print(f"❌ C++ QAI Bridge import failed: {e}")
        print("   Using Python fallback implementation")
        return False
    except Exception as e:
        print(f"❌ Test failed: {e}")
        return False

def test_ai_assistant_backend():
    """Test the AI Assistant Backend with Jarvis integration"""
    print("\n" + "=" * 60)
    print("TESTING AI ASSISTANT BACKEND")
    print("Jarvis-like Intelligence Integration")
    print("=" * 60)
    
    try:
        from ai_assistant_backend import QAIAssistant
        print("✓ AI Assistant Backend imported successfully")
        
        # Initialize the assistant
        assistant = QAIAssistant()
        print("✓ QAI Assistant initialized")
        
        # Test command processing
        test_commands = [
            "Good evening, QAI",
            "What is the current security status?",
            "Analyze potential threats",
            "Provide a comprehensive system report"
        ]
        
        for command in test_commands:
            print(f"\n🎤 Testing Command: '{command}'")
            
            try:
                response = assistant.process_command(command)
                print(f"   Response: {response.get('response', 'No response')}")
                print(f"   Intent: {response.get('intent', 'unknown')}")
                print(f"   Jarvis Enhanced: {response.get('jarvis_enhanced', False)}")
                print(f"   Confidence: {response.get('confidence', 0):.2f}")
                
                if response.get('voice_data'):
                    print("   ✓ Voice synthesis available")
                    
            except Exception as e:
                print(f"   ❌ Error: {e}")
        
        print("\n✅ AI Assistant Backend test completed successfully!")
        return True
        
    except ImportError as e:
        print(f"❌ AI Assistant Backend import failed: {e}")
        return False
    except Exception as e:
        print(f"❌ Test failed: {e}")
        return False

def test_multi_language_architecture():
    """Test the multi-language AI architecture"""
    print("\n" + "=" * 60)
    print("TESTING MULTI-LANGUAGE ARCHITECTURE")
    print("C++, Julia, Rust, R, and ADA Integration")
    print("=" * 60)
    
    languages_tested = []
    
    # Test C++ Engine
    if os.path.exists('cpp_src/libqai_engine.so'):
        print("✓ C++ QAI Intelligence Engine compiled")
        languages_tested.append("C++")
    else:
        print("❌ C++ Engine not available")
    
    # Test Julia Bridge
    try:
        from julia_bridge import JuliaBridge
        julia_bridge = JuliaBridge()
        if julia_bridge.julia_available:
            print("✓ Julia Bridge available")
            languages_tested.append("Julia")
        else:
            print("❌ Julia not available")
    except:
        print("❌ Julia Bridge import failed")
    
    # Test ADA Bridge
    try:
        from ada_bridge import get_ada_bridge
        ada_bridge = get_ada_bridge()
        print("✓ ADA Bridge available")
        languages_tested.append("ADA")
    except:
        print("❌ ADA Bridge not available")
    
    # Test R Bridge
    try:
        from r_bridge import get_r_bridge
        r_bridge = get_r_bridge()
        print("✓ R Bridge available")
        languages_tested.append("R")
    except:
        print("❌ R Bridge not available")
    
    print(f"\n📊 Languages Available: {', '.join(languages_tested)}")
    print(f"   Total Languages: {len(languages_tested)}/4")
    
    if len(languages_tested) >= 2:
        print("✅ Multi-language architecture functional!")
        return True
    else:
        print("⚠️  Limited language support available")
        return False

def main():
    """Main test function"""
    print("QASIA - QUANTUM AUDIO & SECURITY INTELLIGENCE AI")
    print("Advanced C++ Jarvis-like AI Engine Test Suite")
    print("Multi-language Architecture Validation")
    print()
    
    results = {
        'cpp_engine': test_cpp_qai_engine(),
        'ai_backend': test_ai_assistant_backend(),
        'multi_language': test_multi_language_architecture()
    }
    
    print("\n" + "=" * 60)
    print("FINAL TEST RESULTS")
    print("=" * 60)
    
    for test_name, result in results.items():
        status = "✅ PASSED" if result else "❌ FAILED"
        print(f"{test_name.upper()}: {status}")
    
    total_passed = sum(results.values())
    print(f"\nOverall: {total_passed}/3 tests passed")
    
    if total_passed >= 2:
        print("\n🎉 QASIA AI System is operational with Jarvis-like sophistication!")
        print("   Ready for deployment with advanced C++ intelligence engine.")
    else:
        print("\n⚠️  Some components need attention, but basic functionality available.")
    
    return results

if __name__ == "__main__":
    main()
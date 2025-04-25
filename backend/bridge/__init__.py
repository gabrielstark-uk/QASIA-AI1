"""
Bridge module for integrating with other programming languages
This module provides interoperability between Python, Java, and C#
"""

from .java_bridge import JavaBridge, get_bridge

__all__ = ['JavaBridge', 'get_bridge']
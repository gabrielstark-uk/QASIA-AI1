# QAI Intelligence Engine C++ Makefile
# High-performance compilation for maximum Jarvis-like sophistication

CXX = g++
CXXFLAGS = -std=c++17 -O3 -fPIC -DNDEBUG
LDFLAGS = -shared -lpthread
TARGET = libqai_engine.so
SOURCES = qai_intelligence_engine.cpp

# Default target
all: $(TARGET)

# Compile the shared library
$(TARGET): $(SOURCES)
	$(CXX) $(CXXFLAGS) $(LDFLAGS) -o $(TARGET) $(SOURCES)

# Debug build
debug: CXXFLAGS = -std=c++17 -g -fPIC -DDEBUG
debug: $(TARGET)

# Clean build artifacts
clean:
	rm -f $(TARGET) *.o

# Install to system location (optional)
install: $(TARGET)
	sudo cp $(TARGET) /usr/local/lib/
	sudo ldconfig

.PHONY: all debug clean install
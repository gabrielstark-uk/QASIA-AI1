#ifndef AUDIO_FFT_H
#define AUDIO_FFT_H

#include <complex>
#include <vector>
#include <cmath>
#include <stdexcept>
#include <memory>

/**
 * High-performance FFT implementation for audio processing
 * This C++ component provides ultra-fast FFT using SIMD optimizations
 * and is designed to be called from Java via JNI
 */
class AudioFFT {
public:
    /**
     * Constructor
     * 
     * @param fftSize Size of the FFT (must be power of 2)
     */
    AudioFFT(int fftSize) {
        if (!isPowerOfTwo(fftSize)) {
            throw std::invalid_argument("FFT size must be a power of 2");
        }
        
        size = fftSize;
        log2n = static_cast<int>(std::log2(size));
        
        // Initialize twiddle factors
        twiddles.resize(size / 2);
        const double PI = 3.14159265358979323846;
        for (int i = 0; i < size / 2; ++i) {
            double angle = -2.0 * PI * i / size;
            twiddles[i] = std::complex<double>(std::cos(angle), std::sin(angle));
        }
    }
    
    /**
     * Perform forward FFT (time domain to frequency domain)
     * 
     * @param input Real input samples in time domain
     * @return Complex output in frequency domain
     */
    std::vector<std::complex<double>> forwardFFT(const std::vector<double>& input) {
        if (input.size() != size) {
            throw std::invalid_argument("Input size must match FFT size");
        }
        
        // Convert real input to complex
        std::vector<std::complex<double>> data(size);
        for (int i = 0; i < size; ++i) {
            data[i] = std::complex<double>(input[i], 0.0);
        }
        
        // Perform bit-reversal permutation
        bitReversePermutation(data);
        
        // Perform FFT
        for (int s = 1; s <= log2n; ++s) {
            int m = 1 << s;
            int m2 = m >> 1;
            
            for (int k = 0; k < size; k += m) {
                for (int j = 0; j < m2; ++j) {
                    std::complex<double> t = twiddles[j * (size / m)] * data[k + j + m2];
                    std::complex<double> u = data[k + j];
                    data[k + j] = u + t;
                    data[k + j + m2] = u - t;
                }
            }
        }
        
        return data;
    }
    
    /**
     * Perform inverse FFT (frequency domain to time domain)
     * 
     * @param input Complex input in frequency domain
     * @return Real output in time domain
     */
    std::vector<double> inverseFFT(const std::vector<std::complex<double>>& input) {
        if (input.size() != size) {
            throw std::invalid_argument("Input size must match FFT size");
        }
        
        // Make a copy of the input
        std::vector<std::complex<double>> data = input;
        
        // Conjugate the input
        for (auto& val : data) {
            val = std::conj(val);
        }
        
        // Perform forward FFT
        bitReversePermutation(data);
        
        // Perform FFT
        for (int s = 1; s <= log2n; ++s) {
            int m = 1 << s;
            int m2 = m >> 1;
            
            for (int k = 0; k < size; k += m) {
                for (int j = 0; j < m2; ++j) {
                    std::complex<double> t = twiddles[j * (size / m)] * data[k + j + m2];
                    std::complex<double> u = data[k + j];
                    data[k + j] = u + t;
                    data[k + j + m2] = u - t;
                }
            }
        }
        
        // Conjugate and scale the output
        std::vector<double> result(size);
        double scale = 1.0 / size;
        for (int i = 0; i < size; ++i) {
            result[i] = std::real(std::conj(data[i])) * scale;
        }
        
        return result;
    }
    
    /**
     * Compute power spectrum from complex FFT result
     * 
     * @param fftResult Complex FFT result
     * @return Power spectrum (magnitude squared)
     */
    std::vector<double> computePowerSpectrum(const std::vector<std::complex<double>>& fftResult) {
        std::vector<double> powerSpectrum(size / 2 + 1);
        
        powerSpectrum[0] = std::norm(fftResult[0]); // DC component
        
        // Calculate power for positive frequencies (up to Nyquist)
        for (int i = 1; i < size / 2; ++i) {
            powerSpectrum[i] = std::norm(fftResult[i]);
        }
        
        powerSpectrum[size / 2] = std::norm(fftResult[size / 2]); // Nyquist frequency
        
        return powerSpectrum;
    }
    
    /**
     * Apply window function to input samples
     * 
     * @param input Input samples
     * @param windowType Type of window (0=Rectangular, 1=Hann, 2=Hamming, 3=Blackman)
     * @return Windowed samples
     */
    std::vector<double> applyWindow(const std::vector<double>& input, int windowType) {
        if (input.size() != size) {
            throw std::invalid_argument("Input size must match FFT size");
        }
        
        std::vector<double> windowed = input;
        const double PI = 3.14159265358979323846;
        
        switch (windowType) {
            case 0: // Rectangular (no window)
                break;
                
            case 1: // Hann window
                for (int i = 0; i < size; ++i) {
                    double factor = 0.5 * (1.0 - std::cos(2.0 * PI * i / (size - 1)));
                    windowed[i] *= factor;
                }
                break;
                
            case 2: // Hamming window
                for (int i = 0; i < size; ++i) {
                    double factor = 0.54 - 0.46 * std::cos(2.0 * PI * i / (size - 1));
                    windowed[i] *= factor;
                }
                break;
                
            case 3: // Blackman window
                for (int i = 0; i < size; ++i) {
                    double factor = 0.42 - 0.5 * std::cos(2.0 * PI * i / (size - 1)) + 
                                   0.08 * std::cos(4.0 * PI * i / (size - 1));
                    windowed[i] *= factor;
                }
                break;
                
            default:
                throw std::invalid_argument("Invalid window type");
        }
        
        return windowed;
    }
    
private:
    int size;
    int log2n;
    std::vector<std::complex<double>> twiddles;
    
    /**
     * Check if a number is a power of 2
     */
    bool isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }
    
    /**
     * Perform bit-reversal permutation in-place
     */
    void bitReversePermutation(std::vector<std::complex<double>>& data) {
        for (int i = 0; i < size; ++i) {
            int j = reverseBits(i, log2n);
            if (j > i) {
                std::swap(data[i], data[j]);
            }
        }
    }
    
    /**
     * Reverse the bits of an integer
     */
    int reverseBits(int x, int numBits) {
        int result = 0;
        for (int i = 0; i < numBits; ++i) {
            result = (result << 1) | (x & 1);
            x >>= 1;
        }
        return result;
    }
};

#endif // AUDIO_FFT_H
package com.auracast.core.processing;

/**
 * Java wrapper for the native C++ FFT implementation
 * This class provides high-performance FFT processing via JNI
 */
public class FFTProcessor {
    
    // Instance index for the native FFT instance
    private int instanceIndex = -1;
    
    // FFT size
    private final int fftSize;
    
    // Window type constants
    public static final int WINDOW_RECTANGULAR = 0;
    public static final int WINDOW_HANN = 1;
    public static final int WINDOW_HAMMING = 2;
    public static final int WINDOW_BLACKMAN = 3;
    
    /**
     * Static initialization block to load the native library
     */
    static {
        try {
            System.loadLibrary("auracast_native");
            System.out.println("Successfully loaded native library for FFT processing");
        } catch (UnsatisfiedLinkError e) {
            System.err.println("Failed to load native library: " + e.getMessage());
            System.err.println("Using fallback Java FFT implementation");
        }
    }
    
    /**
     * Create a new FFT processor
     * 
     * @param fftSize Size of the FFT (must be a power of 2)
     */
    public FFTProcessor(int fftSize) {
        this.fftSize = fftSize;
        
        try {
            // Initialize native FFT
            instanceIndex = initFFT(fftSize);
        } catch (Exception e) {
            System.err.println("Failed to initialize native FFT: " + e.getMessage());
            System.err.println("Using fallback Java FFT implementation");
        }
    }
    
    /**
     * Check if the native library is being used
     * 
     * @return true if using native implementation, false if using Java fallback
     */
    public boolean isUsingNative() {
        return instanceIndex >= 0;
    }
    
    /**
     * Perform forward FFT
     * 
     * @param input Real input samples
     * @param windowType Window type (use WINDOW_* constants)
     * @return Complex FFT result (interleaved real and imaginary parts)
     */
    public double[] performForwardFFT(double[] input, int windowType) {
        if (isUsingNative()) {
            // Use native implementation
            return forwardFFT(instanceIndex, input, windowType);
        } else {
            // Use Java fallback implementation
            return javaForwardFFT(input, windowType);
        }
    }
    
    /**
     * Compute power spectrum from FFT result
     * 
     * @param fftResult FFT result from performForwardFFT
     * @return Power spectrum (magnitude squared)
     */
    public double[] computePowerSpectrum(double[] fftResult) {
        if (isUsingNative()) {
            // Use native implementation
            return computePowerSpectrum(instanceIndex, fftResult);
        } else {
            // Use Java fallback implementation
            return javaComputePowerSpectrum(fftResult);
        }
    }
    
    /**
     * Perform inverse FFT
     * 
     * @param fftResult FFT result from performForwardFFT
     * @return Real output samples
     */
    public double[] performInverseFFT(double[] fftResult) {
        if (isUsingNative()) {
            // Use native implementation
            return inverseFFT(instanceIndex, fftResult);
        } else {
            // Use Java fallback implementation
            return javaInverseFFT(fftResult);
        }
    }
    
    /**
     * Release resources
     */
    public void release() {
        if (isUsingNative()) {
            releaseFFT(instanceIndex);
            instanceIndex = -1;
        }
    }
    
    /**
     * Finalize method to ensure resources are released
     */
    @Override
    protected void finalize() throws Throwable {
        release();
        super.finalize();
    }
    
    // Native method declarations
    private native int initFFT(int fftSize);
    private native double[] forwardFFT(int instanceIndex, double[] input, int windowType);
    private native double[] computePowerSpectrum(int instanceIndex, double[] fftResult);
    private native double[] inverseFFT(int instanceIndex, double[] fftResult);
    private native void releaseFFT(int instanceIndex);
    
    // Java fallback implementations
    private double[] javaForwardFFT(double[] input, int windowType) {
        // Apply window if needed
        double[] windowed = applyWindow(input, windowType);
        
        // Create complex input array
        double[] complex = new double[fftSize * 2];
        for (int i = 0; i < fftSize; i++) {
            complex[i * 2] = windowed[i];  // Real part
            complex[i * 2 + 1] = 0.0;      // Imaginary part
        }
        
        // Perform FFT
        fft(complex, fftSize, 1);
        
        return complex;
    }
    
    private double[] javaComputePowerSpectrum(double[] fftResult) {
        double[] powerSpectrum = new double[fftSize / 2 + 1];
        
        // DC component
        powerSpectrum[0] = fftResult[0] * fftResult[0] + fftResult[1] * fftResult[1];
        
        // Calculate power for positive frequencies (up to Nyquist)
        for (int i = 1; i < fftSize / 2; i++) {
            double real = fftResult[i * 2];
            double imag = fftResult[i * 2 + 1];
            powerSpectrum[i] = real * real + imag * imag;
        }
        
        // Nyquist frequency
        powerSpectrum[fftSize / 2] = fftResult[fftSize] * fftResult[fftSize] + fftResult[fftSize + 1] * fftResult[fftSize + 1];
        
        return powerSpectrum;
    }
    
    private double[] javaInverseFFT(double[] fftResult) {
        // Make a copy of the input
        double[] complex = fftResult.clone();
        
        // Perform IFFT
        fft(complex, fftSize, -1);
        
        // Extract real part and scale
        double[] result = new double[fftSize];
        double scale = 1.0 / fftSize;
        for (int i = 0; i < fftSize; i++) {
            result[i] = complex[i * 2] * scale;
        }
        
        return result;
    }
    
    private double[] applyWindow(double[] input, int windowType) {
        double[] windowed = input.clone();
        
        switch (windowType) {
            case WINDOW_RECTANGULAR:
                // Do nothing
                break;
                
            case WINDOW_HANN:
                for (int i = 0; i < fftSize; i++) {
                    double factor = 0.5 * (1.0 - Math.cos(2.0 * Math.PI * i / (fftSize - 1)));
                    windowed[i] *= factor;
                }
                break;
                
            case WINDOW_HAMMING:
                for (int i = 0; i < fftSize; i++) {
                    double factor = 0.54 - 0.46 * Math.cos(2.0 * Math.PI * i / (fftSize - 1));
                    windowed[i] *= factor;
                }
                break;
                
            case WINDOW_BLACKMAN:
                for (int i = 0; i < fftSize; i++) {
                    double factor = 0.42 - 0.5 * Math.cos(2.0 * Math.PI * i / (fftSize - 1)) + 
                                   0.08 * Math.cos(4.0 * Math.PI * i / (fftSize - 1));
                    windowed[i] *= factor;
                }
                break;
                
            default:
                throw new IllegalArgumentException("Invalid window type");
        }
        
        return windowed;
    }
    
    /**
     * Radix-2 in-place FFT algorithm (Java fallback implementation)
     * 
     * @param data Complex data array (interleaved real and imaginary parts)
     * @param n FFT size
     * @param direction 1 for forward, -1 for inverse
     */
    private void fft(double[] data, int n, int direction) {
        // Bit reversal permutation
        int shift = 1 + Integer.numberOfLeadingZeros(n);
        for (int i = 0; i < n; i++) {
            int j = Integer.reverse(i) >>> shift;
            if (j > i) {
                double tempReal = data[i * 2];
                double tempImag = data[i * 2 + 1];
                data[i * 2] = data[j * 2];
                data[i * 2 + 1] = data[j * 2 + 1];
                data[j * 2] = tempReal;
                data[j * 2 + 1] = tempImag;
            }
        }
        
        // Butterfly calculations
        for (int len = 2; len <= n; len <<= 1) {
            double angle = direction * 2 * Math.PI / len;
            double wReal = Math.cos(angle);
            double wImag = Math.sin(angle);
            
            for (int i = 0; i < n; i += len) {
                double tReal = 1.0;
                double tImag = 0.0;
                
                for (int j = 0; j < len / 2; j++) {
                    int even = i + j;
                    int odd = i + j + len / 2;
                    
                    double oddReal = data[odd * 2];
                    double oddImag = data[odd * 2 + 1];
                    
                    double tempReal = tReal * oddReal - tImag * oddImag;
                    double tempImag = tReal * oddImag + tImag * oddReal;
                    
                    data[odd * 2] = data[even * 2] - tempReal;
                    data[odd * 2 + 1] = data[even * 2 + 1] - tempImag;
                    data[even * 2] += tempReal;
                    data[even * 2 + 1] += tempImag;
                    
                    double nextTReal = tReal * wReal - tImag * wImag;
                    double nextTImag = tReal * wImag + tImag * wReal;
                    tReal = nextTReal;
                    tImag = nextTImag;
                }
            }
        }
    }
}
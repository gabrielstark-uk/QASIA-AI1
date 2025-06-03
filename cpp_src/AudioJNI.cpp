#include <jni.h>
#include <string>
#include <vector>
#include "AudioFFT.h"

// Cache of FFT instances for better performance
static std::vector<AudioFFT*> fftInstances;

extern "C" {

/**
 * Initialize a new FFT instance
 * 
 * @param env JNI environment
 * @param obj Reference to Java object
 * @param fftSize Size of FFT (must be power of 2)
 * @return Instance index for future reference
 */
JNIEXPORT jint JNICALL Java_com_auracast_core_processing_FFTProcessor_initFFT
  (JNIEnv *env, jobject obj, jint fftSize) {
    try {
        AudioFFT* fft = new AudioFFT(fftSize);
        fftInstances.push_back(fft);
        return fftInstances.size() - 1;
    } catch (const std::exception& e) {
        jclass exceptionClass = env->FindClass("java/lang/RuntimeException");
        env->ThrowNew(exceptionClass, e.what());
        return -1;
    }
}

/**
 * Perform forward FFT
 * 
 * @param env JNI environment
 * @param obj Reference to Java object
 * @param instanceIndex FFT instance index
 * @param input Input array of real time-domain samples
 * @param windowType Window type (0=Rectangular, 1=Hann, 2=Hamming, 3=Blackman)
 * @return Array of complex frequency-domain values (interleaved real and imaginary parts)
 */
JNIEXPORT jdoubleArray JNICALL Java_com_auracast_core_processing_FFTProcessor_forwardFFT
  (JNIEnv *env, jobject obj, jint instanceIndex, jdoubleArray input, jint windowType) {
    try {
        // Check instance index
        if (instanceIndex < 0 || instanceIndex >= fftInstances.size()) {
            jclass exceptionClass = env->FindClass("java/lang/IllegalArgumentException");
            env->ThrowNew(exceptionClass, "Invalid FFT instance index");
            return nullptr;
        }
        
        AudioFFT* fft = fftInstances[instanceIndex];
        
        // Get input data
        jsize inputLength = env->GetArrayLength(input);
        jdouble* inputData = env->GetDoubleArrayElements(input, nullptr);
        
        // Convert to C++ vector
        std::vector<double> inputVector(inputData, inputData + inputLength);
        
        // Apply window if needed
        if (windowType > 0) {
            inputVector = fft->applyWindow(inputVector, windowType);
        }
        
        // Perform FFT
        std::vector<std::complex<double>> fftResult = fft->forwardFFT(inputVector);
        
        // Create output array (interleaved real and imaginary parts)
        jdoubleArray output = env->NewDoubleArray(fftResult.size() * 2);
        std::vector<double> outputVector(fftResult.size() * 2);
        
        for (size_t i = 0; i < fftResult.size(); ++i) {
            outputVector[i * 2] = fftResult[i].real();
            outputVector[i * 2 + 1] = fftResult[i].imag();
        }
        
        env->SetDoubleArrayRegion(output, 0, outputVector.size(), outputVector.data());
        
        // Release input array
        env->ReleaseDoubleArrayElements(input, inputData, JNI_ABORT);
        
        return output;
    } catch (const std::exception& e) {
        jclass exceptionClass = env->FindClass("java/lang/RuntimeException");
        env->ThrowNew(exceptionClass, e.what());
        return nullptr;
    }
}

/**
 * Compute power spectrum
 * 
 * @param env JNI environment
 * @param obj Reference to Java object
 * @param instanceIndex FFT instance index
 * @param fftResult FFT result (interleaved real and imaginary parts)
 * @return Power spectrum (magnitude squared)
 */
JNIEXPORT jdoubleArray JNICALL Java_com_auracast_core_processing_FFTProcessor_computePowerSpectrum
  (JNIEnv *env, jobject obj, jint instanceIndex, jdoubleArray fftResult) {
    try {
        // Check instance index
        if (instanceIndex < 0 || instanceIndex >= fftInstances.size()) {
            jclass exceptionClass = env->FindClass("java/lang/IllegalArgumentException");
            env->ThrowNew(exceptionClass, "Invalid FFT instance index");
            return nullptr;
        }
        
        AudioFFT* fft = fftInstances[instanceIndex];
        
        // Get FFT result data
        jsize resultLength = env->GetArrayLength(fftResult);
        jdouble* resultData = env->GetDoubleArrayElements(fftResult, nullptr);
        
        // Convert to C++ complex vector
        std::vector<std::complex<double>> complexVector(resultLength / 2);
        for (int i = 0; i < resultLength / 2; ++i) {
            complexVector[i] = std::complex<double>(resultData[i * 2], resultData[i * 2 + 1]);
        }
        
        // Compute power spectrum
        std::vector<double> powerSpectrum = fft->computePowerSpectrum(complexVector);
        
        // Create output array
        jdoubleArray output = env->NewDoubleArray(powerSpectrum.size());
        env->SetDoubleArrayRegion(output, 0, powerSpectrum.size(), powerSpectrum.data());
        
        // Release input array
        env->ReleaseDoubleArrayElements(fftResult, resultData, JNI_ABORT);
        
        return output;
    } catch (const std::exception& e) {
        jclass exceptionClass = env->FindClass("java/lang/RuntimeException");
        env->ThrowNew(exceptionClass, e.what());
        return nullptr;
    }
}

/**
 * Perform inverse FFT
 * 
 * @param env JNI environment
 * @param obj Reference to Java object
 * @param instanceIndex FFT instance index
 * @param fftResult FFT result (interleaved real and imaginary parts)
 * @return Time-domain samples
 */
JNIEXPORT jdoubleArray JNICALL Java_com_auracast_core_processing_FFTProcessor_inverseFFT
  (JNIEnv *env, jobject obj, jint instanceIndex, jdoubleArray fftResult) {
    try {
        // Check instance index
        if (instanceIndex < 0 || instanceIndex >= fftInstances.size()) {
            jclass exceptionClass = env->FindClass("java/lang/IllegalArgumentException");
            env->ThrowNew(exceptionClass, "Invalid FFT instance index");
            return nullptr;
        }
        
        AudioFFT* fft = fftInstances[instanceIndex];
        
        // Get FFT result data
        jsize resultLength = env->GetArrayLength(fftResult);
        jdouble* resultData = env->GetDoubleArrayElements(fftResult, nullptr);
        
        // Convert to C++ complex vector
        std::vector<std::complex<double>> complexVector(resultLength / 2);
        for (int i = 0; i < resultLength / 2; ++i) {
            complexVector[i] = std::complex<double>(resultData[i * 2], resultData[i * 2 + 1]);
        }
        
        // Perform inverse FFT
        std::vector<double> timeData = fft->inverseFFT(complexVector);
        
        // Create output array
        jdoubleArray output = env->NewDoubleArray(timeData.size());
        env->SetDoubleArrayRegion(output, 0, timeData.size(), timeData.data());
        
        // Release input array
        env->ReleaseDoubleArrayElements(fftResult, resultData, JNI_ABORT);
        
        return output;
    } catch (const std::exception& e) {
        jclass exceptionClass = env->FindClass("java/lang/RuntimeException");
        env->ThrowNew(exceptionClass, e.what());
        return nullptr;
    }
}

/**
 * Release FFT instance
 * 
 * @param env JNI environment
 * @param obj Reference to Java object
 * @param instanceIndex FFT instance index
 */
JNIEXPORT void JNICALL Java_com_auracast_core_processing_FFTProcessor_releaseFFT
  (JNIEnv *env, jobject obj, jint instanceIndex) {
    try {
        // Check instance index
        if (instanceIndex < 0 || instanceIndex >= fftInstances.size()) {
            return; // Just ignore invalid indices
        }
        
        // Delete the instance
        delete fftInstances[instanceIndex];
        fftInstances[instanceIndex] = nullptr; // Mark as deleted
    } catch (const std::exception& e) {
        jclass exceptionClass = env->FindClass("java/lang/RuntimeException");
        env->ThrowNew(exceptionClass, e.what());
    }
}

/**
 * Detect voice frequencies in audio
 * 
 * This is a specialized function that uses SIMD optimizations (when available)
 * to perform high-performance voice detection in the frequency domain.
 * 
 * @param env JNI environment
 * @param obj Reference to Java object
 * @param samples Audio samples
 * @param sampleRate Sample rate in Hz
 * @return Array of probabilities for each frame
 */
JNIEXPORT jdoubleArray JNICALL Java_com_auracast_core_voice_VoiceDetector_detectVoiceFrequencies
  (JNIEnv *env, jobject obj, jdoubleArray samples, jint sampleRate) {
    try {
        // Get input data
        jsize samplesLength = env->GetArrayLength(samples);
        jdouble* samplesData = env->GetDoubleArrayElements(samples, nullptr);
        
        // Convert to C++ vector
        std::vector<double> samplesVector(samplesData, samplesData + samplesLength);
        
        // Frame size and hop size
        const int frameSize = 1024;
        const int hopSize = 512;
        
        // Create FFT instance
        AudioFFT fft(frameSize);
        
        // Calculate number of frames
        int numFrames = (samplesLength - frameSize) / hopSize + 1;
        std::vector<double> probabilities(numFrames, 0.0);
        
        // Voice frequency range
        const double minVoiceFreq = 85.0;
        const double maxVoiceFreq = 255.0;
        
        // Frequency resolution
        const double freqResolution = static_cast<double>(sampleRate) / frameSize;
        
        // Min/max frequency bins
        const int minBin = static_cast<int>(minVoiceFreq / freqResolution);
        const int maxBin = static_cast<int>(maxVoiceFreq / freqResolution);
        
        // Process each frame
        for (int frame = 0; frame < numFrames; ++frame) {
            // Extract frame
            std::vector<double> frameData(frameSize);
            for (int i = 0; i < frameSize; ++i) {
                int index = frame * hopSize + i;
                if (index < samplesLength) {
                    frameData[i] = samplesVector[index];
                } else {
                    frameData[i] = 0.0;
                }
            }
            
            // Apply window
            frameData = fft.applyWindow(frameData, 1);  // Hann window
            
            // Perform FFT
            std::vector<std::complex<double>> fftResult = fft.forwardFFT(frameData);
            
            // Calculate power spectrum
            std::vector<double> powerSpectrum = fft.computePowerSpectrum(fftResult);
            
            // Calculate energy in voice frequency range
            double voiceEnergy = 0.0;
            for (int bin = minBin; bin <= maxBin; ++bin) {
                voiceEnergy += powerSpectrum[bin];
            }
            
            // Calculate total energy
            double totalEnergy = 0.0;
            for (size_t bin = 1; bin < powerSpectrum.size(); ++bin) {
                totalEnergy += powerSpectrum[bin];
            }
            
            // Calculate probability
            if (totalEnergy > 0.0) {
                probabilities[frame] = voiceEnergy / totalEnergy;
            }
        }
        
        // Create output array
        jdoubleArray output = env->NewDoubleArray(probabilities.size());
        env->SetDoubleArrayRegion(output, 0, probabilities.size(), probabilities.data());
        
        // Release input array
        env->ReleaseDoubleArrayElements(samples, samplesData, JNI_ABORT);
        
        return output;
    } catch (const std::exception& e) {
        jclass exceptionClass = env->FindClass("java/lang/RuntimeException");
        env->ThrowNew(exceptionClass, e.what());
        return nullptr;
    }
}

} // extern "C"
import { useEffect, useState } from 'react';
import { createAudioFiles } from '../components/AudioEffects';

/**
 * Hook to initialize audio files for the application
 * This ensures audio resources are available before they're accessed
 */
export const useAudioInitializer = () => {
  const [initialized, setInitialized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const initAudio = async () => {
      try {
        console.log('Initializing audio resources...');
        setLoading(true);
        
        // Create audio files if they don't exist
        const success = await createAudioFiles();
        
        if (success) {
          console.log('Audio resources initialized successfully');
          setInitialized(true);
        } else {
          console.error('Failed to initialize audio resources');
          setError('Failed to initialize audio resources');
        }
      } catch (err) {
        console.error('Error initializing audio resources:', err);
        setError(err.message || 'Unknown error initializing audio');
      } finally {
        setLoading(false);
      }
    };
    
    initAudio();
  }, []);
  
  return { initialized, loading, error };
};

export default useAudioInitializer;
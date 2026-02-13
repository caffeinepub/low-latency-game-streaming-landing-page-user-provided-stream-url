import { useState, useEffect } from 'react';

const STORAGE_KEY = 'stream-player-url';

export function usePersistedStreamUrl() {
  const [url, setUrlState] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setUrlState(saved);
      }
    } catch (error) {
      console.error('Failed to load saved URL:', error);
    }
  }, []);

  const setUrl = (newUrl: string) => {
    try {
      localStorage.setItem(STORAGE_KEY, newUrl);
      setUrlState(newUrl);
    } catch (error) {
      console.error('Failed to save URL:', error);
    }
  };

  const clearUrl = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setUrlState(null);
    } catch (error) {
      console.error('Failed to clear URL:', error);
    }
  };

  return { url, setUrl, clearUrl };
}

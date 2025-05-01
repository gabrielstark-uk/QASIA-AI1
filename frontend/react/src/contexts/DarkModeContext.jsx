import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Dark Mode Context
const DarkModeContext = createContext();

// Dark Mode Context Provider Component
export const DarkModeProvider = ({ children }) => {
  // Check if user prefers dark mode from system preferences
  const prefersDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Check if there's a saved preference in localStorage
  const savedMode = localStorage.getItem('darkMode');
  
  // Initialize state with saved preference, or system preference, or default to true
  const [darkMode, setDarkMode] = useState(
    savedMode !== null 
      ? JSON.parse(savedMode) 
      : prefersDarkMode !== null 
        ? prefersDarkMode 
        : true
  );
  
  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  
  // Set a specific mode
  const setMode = (mode) => {
    setDarkMode(mode);
  };
  
  // Save preference to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    
    // Apply the appropriate class to the body
    if (darkMode) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);
  
  // Context value
  const value = {
    darkMode,
    toggleDarkMode,
    setMode
  };
  
  return (
    <DarkModeContext.Provider value={value}>
      {children}
    </DarkModeContext.Provider>
  );
};

// Custom hook to use the dark mode context
export const useDarkMode = () => {
  const context = useContext(DarkModeContext);
  
  if (!context) {
    throw new Error('useDarkMode must be used within a DarkModeProvider');
  }
  
  return context;
};
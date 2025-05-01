import React, { createContext, useState, useContext, useEffect } from 'react';

const DarkModeContext = createContext();

export const useDarkMode = () => useContext(DarkModeContext);

export const DarkModeProvider = ({ children }) => {
  // Check if user has a preference in localStorage, default to true (dark mode)
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode !== null ? JSON.parse(savedMode) : true;
  });

  // Update the theme when darkMode changes
  useEffect(() => {
    // Save to localStorage
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    
    // Apply theme to document
    if (darkMode) {
      document.documentElement.classList.add('dark-theme');
      document.documentElement.classList.remove('light-theme');
    } else {
      document.documentElement.classList.add('light-theme');
      document.documentElement.classList.remove('dark-theme');
    }
    
    // Update CSS variables for theming
    document.documentElement.style.setProperty(
      '--color-background', 
      darkMode ? 'var(--color-dark-background)' : 'var(--color-light-background)'
    );
    document.documentElement.style.setProperty(
      '--color-surface', 
      darkMode ? 'var(--color-dark-surface)' : 'var(--color-light-surface)'
    );
    document.documentElement.style.setProperty(
      '--color-text', 
      darkMode ? 'var(--color-text-light)' : 'var(--color-text-dark)'
    );
    document.documentElement.style.setProperty(
      '--color-border', 
      darkMode ? 'var(--color-dark-border)' : 'var(--color-light-border)'
    );
  }, [darkMode]);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(prevMode => !prevMode);
  };

  return (
    <DarkModeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};

export default DarkModeContext;
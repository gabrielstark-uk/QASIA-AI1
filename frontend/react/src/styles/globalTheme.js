export const globalTheme = {
  colors: {
    // Primary colors from HomePage
    primary: '#00FFFF',
    primaryGlow: 'rgba(0, 255, 255, 0.3)',
    secondary: '#0080FF',
    tertiary: '#FF9500',
    
    // Background gradients
    mainGradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    cardGradient: 'linear-gradient(145deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 255, 255, 0.1) 100%)',
    royalBlueGradient: 'linear-gradient(135deg, #3B82F6 0%, #1E40AF 100%)',
    
    // Status colors
    success: '#4CD964',
    warning: '#FF9500',
    danger: '#FF3B30',
    
    // Text colors
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255, 255, 255, 0.8)',
    textMuted: 'rgba(255, 255, 255, 0.5)',
    
    // UI elements
    border: 'rgba(255, 255, 255, 0.1)',
    cardBackground: 'rgba(0, 0, 0, 0.2)',
    inputBackground: 'rgba(0, 0, 0, 0.3)',
  },
  
  shadows: {
    card: '0 8px 16px rgba(0, 0, 0, 0.15)',
    glow: '0 0 20px rgba(0, 255, 255, 0.3)',
    button: '0 4px 12px rgba(0, 0, 0, 0.2)',
  },
  
  borderRadius: {
    small: '4px',
    medium: '8px',
    large: '12px',
    xl: '20px',
  },
  
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    xxl: '3rem',
  },
  
  typography: {
    fontFamily: '"Inter", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    sizes: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
    },
    weights: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },
  
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modal: 1040,
    popover: 1050,
    tooltip: 1060,
  },
};

export default globalTheme;
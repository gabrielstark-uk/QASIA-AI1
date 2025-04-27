/**
 * Audify AI - Global Theme Configuration
 * This file provides consistent styling values across the application
 */

// Color palette
export const colors = {
  // Primary colors
  primary: '#FF3B30',
  primaryGradientStart: '#FF3B30',
  primaryGradientEnd: '#FF2D55',
  
  // Secondary colors
  secondary: '#FF9500',
  accent: '#FF3366',
  
  // UI background colors
  darkBackground: 'rgba(15, 15, 25, 0.9)',
  cardBackground: 'rgba(20, 20, 30, 0.8)',
  glassBackground: 'rgba(25, 25, 35, 0.7)',
  
  // Text colors
  lightText: 'rgba(255, 255, 255, 0.9)',
  mediumText: 'rgba(255, 255, 255, 0.7)',
  darkText: 'rgba(255, 255, 255, 0.5)',
  
  // Border colors
  borderLight: 'rgba(255, 255, 255, 0.1)',
  borderAccent: 'rgba(255, 51, 102, 0.3)',
  
  // Feedback colors
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#0A84FF'
};

// Gradients
export const gradients = {
  primary: `linear-gradient(90deg, ${colors.primaryGradientStart}, ${colors.primaryGradientEnd})`,
  secondary: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})`,
  darkGradient: 'linear-gradient(135deg, rgba(15, 15, 25, 0.8) 0%, rgba(40, 40, 60, 0.8) 100%)',
  cardGradient: 'linear-gradient(135deg, rgba(20, 20, 30, 0.8) 0%, rgba(40, 40, 60, 0.8) 100%)',
  ctaGradient: 'linear-gradient(135deg, rgba(255, 59, 48, 0.15) 0%, rgba(255, 45, 85, 0.15) 100%)',
};

// Shadows
export const shadows = {
  small: '0 4px 10px rgba(0, 0, 0, 0.2), 0 0 5px rgba(255, 0, 51, 0.1)',
  medium: '0 8px 20px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 0, 51, 0.2)',
  large: '0 15px 35px rgba(0, 0, 0, 0.4), 0 0 25px rgba(255, 0, 51, 0.3)',
  text: '0 2px 4px rgba(0, 0, 0, 0.3)',
  glow: '0 0 15px rgba(255, 0, 51, 0.5)',
};

// Border styles
export const borders = {
  thin: `1px solid ${colors.borderLight}`,
  accent: `1px solid ${colors.borderAccent}`,
  glowing: `1px solid ${colors.borderAccent}`,
  radius: {
    small: '8px',
    medium: '12px',
    large: '16px',
    pill: '50px',
  }
};

// Animation settings
export const animations = {
  transition: {
    fast: 'all 0.2s ease',
    medium: 'all 0.3s ease',
    slow: 'all 0.5s ease',
  },
};

// Common style mixins
export const mixins = {
  glassMorphism: `
    backdrop-filter: blur(10px);
    background: ${gradients.darkGradient};
    border: ${borders.thin};
    box-shadow: ${shadows.medium};
  `,
  cardStyle: `
    background: ${gradients.cardGradient};
    backdrop-filter: blur(10px);
    border-radius: ${borders.radius.large};
    padding: 1.5rem;
    transition: ${animations.transition.medium};
    border: ${borders.thin};
    box-shadow: ${shadows.medium};
    
    &:hover {
      transform: translateY(-5px);
      box-shadow: ${shadows.large};
      border: ${borders.accent};
    }
  `,
  button: {
    primary: `
      background: ${gradients.primary};
      color: ${colors.lightText};
      padding: 0.8rem 1.5rem;
      border-radius: ${borders.radius.pill};
      border: none;
      font-weight: 600;
      cursor: pointer;
      transition: ${animations.transition.medium};
      text-transform: uppercase;
      letter-spacing: 1px;
      box-shadow: ${shadows.small};
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: ${shadows.medium};
      }
    `,
    secondary: `
      background: ${colors.glassBackground};
      color: ${colors.lightText};
      padding: 0.8rem 1.5rem;
      border-radius: ${borders.radius.pill};
      border: ${borders.thin};
      font-weight: 600;
      cursor: pointer;
      transition: ${animations.transition.medium};
      text-transform: uppercase;
      letter-spacing: 1px;
      
      &:hover {
        transform: translateY(-2px);
        background: rgba(255, 255, 255, 0.1);
        border: ${borders.accent};
      }
    `
  }
};

// Typography settings
export const typography = {
  fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
  heading: {
    h1: `
      font-size: 2.8rem;
      font-weight: 800;
      line-height: 1.2;
      
      @media (max-width: 768px) {
        font-size: 2.4rem;
      }
    `,
    h2: `
      font-size: 2.2rem;
      font-weight: 700;
      line-height: 1.3;
      
      @media (max-width: 768px) {
        font-size: 1.8rem;
      }
    `,
    h3: `
      font-size: 1.6rem;
      font-weight: 600;
      line-height: 1.4;
      
      @media (max-width: 768px) {
        font-size: 1.4rem;
      }
    `,
  },
  text: {
    large: `
      font-size: 1.2rem;
      line-height: 1.6;
    `,
    normal: `
      font-size: 1rem;
      line-height: 1.5;
    `,
    small: `
      font-size: 0.9rem;
      line-height: 1.4;
    `,
  }
};

// Layout settings
export const layout = {
  maxWidth: '1200px',
  padding: {
    container: '1.5rem',
    section: '2rem',
    element: '1rem',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    xxl: '3rem',
  }
};

// Export as default theme object for easy import
export default {
  colors,
  gradients,
  shadows,
  borders,
  animations,
  mixins,
  typography,
  layout
};
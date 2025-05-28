// Security Analyzer Theme - Royal Blue & Gold with Dark Background
export const securityTheme = {
  colors: {
    primary: '#3b82f6',        // Royal Blue
    secondary: '#8b5cf6',      // Purple
    accent: '#fbbf24',         // Gold
    success: '#22c55e',        // Green
    warning: '#f59e0b',        // Amber
    danger: '#ef4444',         // Red
    background: {
      primary: '#0f172a',      // Dark slate
      secondary: '#1e293b',    // Lighter slate
      glass: 'rgba(15, 23, 42, 0.8)',
      card: 'rgba(59, 130, 246, 0.1)',
      cardHover: 'rgba(59, 130, 246, 0.15)',
    },
    text: {
      primary: '#ffffff',
      secondary: 'rgba(255, 255, 255, 0.8)',
      muted: 'rgba(255, 255, 255, 0.6)',
      accent: '#fbbf24',
    },
    border: {
      primary: 'rgba(59, 130, 246, 0.3)',
      secondary: 'rgba(139, 92, 246, 0.3)',
      success: 'rgba(34, 197, 94, 0.3)',
      danger: 'rgba(239, 68, 68, 0.3)',
    }
  },
  
  gradients: {
    primary: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    card: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1))',
    success: 'linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(22, 163, 74, 0.1))',
    danger: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.1))',
    text: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
  },
  
  shadows: {
    card: '0 10px 30px rgba(0, 0, 0, 0.4)',
    button: '0 4px 15px rgba(59, 130, 246, 0.3)',
    glow: '0 0 20px rgba(59, 130, 246, 0.5)',
  },
  
  borderRadius: {
    small: '8px',
    medium: '12px',
    large: '16px',
    xl: '20px',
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

// Common styled components
export const getContainerStyle = () => ({
  minHeight: '100vh',
  background: securityTheme.gradients.background,
  color: securityTheme.colors.text.primary,
  padding: securityTheme.spacing.lg,
});

export const getCardStyle = () => ({
  background: securityTheme.gradients.card,
  border: `1px solid ${securityTheme.colors.border.primary}`,
  borderRadius: securityTheme.borderRadius.medium,
  padding: securityTheme.spacing.lg,
  backdropFilter: 'blur(10px)',
  boxShadow: securityTheme.shadows.card,
});

export const getButtonStyle = (variant = 'primary') => {
  const baseStyle = {
    padding: `${securityTheme.spacing.sm} ${securityTheme.spacing.lg}`,
    borderRadius: securityTheme.borderRadius.medium,
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    boxShadow: securityTheme.shadows.button,
  };

  switch (variant) {
    case 'primary':
      return {
        ...baseStyle,
        background: securityTheme.gradients.primary,
        color: securityTheme.colors.text.primary,
      };
    case 'success':
      return {
        ...baseStyle,
        background: securityTheme.gradients.success,
        color: securityTheme.colors.text.primary,
        border: `1px solid ${securityTheme.colors.border.success}`,
      };
    case 'danger':
      return {
        ...baseStyle,
        background: securityTheme.gradients.danger,
        color: securityTheme.colors.text.primary,
        border: `1px solid ${securityTheme.colors.border.danger}`,
      };
    default:
      return baseStyle;
  }
};

export const getHeaderStyle = () => ({
  background: securityTheme.gradients.primary,
  color: securityTheme.colors.text.primary,
  padding: securityTheme.spacing.xl,
  borderRadius: securityTheme.borderRadius.large,
  textAlign: 'center',
  marginBottom: securityTheme.spacing.xl,
  boxShadow: securityTheme.shadows.card,
});

export const getMetricStyle = () => ({
  background: securityTheme.gradients.card,
  border: `1px solid ${securityTheme.colors.border.primary}`,
  borderRadius: securityTheme.borderRadius.medium,
  padding: securityTheme.spacing.lg,
  backdropFilter: 'blur(10px)',
  textAlign: 'center',
});

export const getThreatAlertStyle = () => ({
  background: securityTheme.gradients.danger,
  border: `1px solid ${securityTheme.colors.border.danger}`,
  borderRadius: securityTheme.borderRadius.medium,
  padding: securityTheme.spacing.lg,
  margin: `${securityTheme.spacing.sm} 0`,
});

export const getDefenseActiveStyle = () => ({
  background: securityTheme.gradients.success,
  border: `1px solid ${securityTheme.colors.border.success}`,
  borderRadius: securityTheme.borderRadius.medium,
  padding: securityTheme.spacing.lg,
  margin: `${securityTheme.spacing.sm} 0`,
});

export const getLanguageModuleStyle = () => ({
  background: securityTheme.colors.background.glass,
  border: `1px solid ${securityTheme.colors.border.primary}`,
  borderRadius: securityTheme.borderRadius.medium,
  padding: securityTheme.spacing.lg,
  margin: `${securityTheme.spacing.sm} 0`,
  backdropFilter: 'blur(10px)',
});
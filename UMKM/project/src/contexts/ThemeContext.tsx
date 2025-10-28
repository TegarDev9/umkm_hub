import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UMKMTheme {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  colors: {
    primary: string;
    primaryDark: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    success: string;
    warning: string;
    error: string;
    gradient: string;
  };
  fonts: {
    primary: string;
    secondary: string;
  };
  borderRadius: string;
  shadows: {
    small: string;
    medium: string;
    large: string;
  };
}

export const umkmThemes: UMKMTheme[] = [
  {
    id: 'warung-makan',
    name: 'Warung Makan',
    description: 'Theme hangat untuk bisnis kuliner tradisional',
    category: 'Food & Beverage',
    icon: '🍜',
    colors: {
      primary: '#D97706', // Warm orange
      primaryDark: '#B45309',
      secondary: '#F59E0B',
      accent: '#EF4444',
      background: '#FEF3C7',
      surface: '#FFFFFF',
      text: '#1F2937',
      textSecondary: '#6B7280',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      gradient: 'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)',
    },
    fonts: {
      primary: 'Inter, system-ui, sans-serif',
      secondary: 'Poppins, system-ui, sans-serif',
    },
    borderRadius: '16px',
    shadows: {
      small: '0 2px 8px rgba(217, 119, 6, 0.15)',
      medium: '0 8px 25px rgba(217, 119, 6, 0.15)',
      large: '0 25px 50px rgba(217, 119, 6, 0.25)',
    },
  },
  {
    id: 'kedai-kopi',
    name: 'Kedai Kopi',
    description: 'Theme coffee shop yang cozy dan modern',
    category: 'Food & Beverage',
    icon: '☕',
    colors: {
      primary: '#8B4513', // Coffee brown
      primaryDark: '#5D2F0A',
      secondary: '#CD853F',
      accent: '#DAA520',
      background: '#F5F5DC',
      surface: '#FFFFFF',
      text: '#2D1B12',
      textSecondary: '#6B4E37',
      success: '#228B22',
      warning: '#DAA520',
      error: '#DC143C',
      gradient: 'linear-gradient(135deg, #8B4513 0%, #CD853F 100%)',
    },
    fonts: {
      primary: 'Lora, serif',
      secondary: 'Montserrat, sans-serif',
    },
    borderRadius: '12px',
    shadows: {
      small: '0 2px 8px rgba(139, 69, 19, 0.15)',
      medium: '0 8px 25px rgba(139, 69, 19, 0.15)',
      large: '0 25px 50px rgba(139, 69, 19, 0.25)',
    },
  },
  {
    id: 'toko-fashion',
    name: 'Toko Fashion',
    description: 'Theme elegant untuk bisnis fashion dan aksesoris',
    category: 'Fashion & Beauty',
    icon: '👗',
    colors: {
      primary: '#EC4899', // Pink
      primaryDark: '#BE185D',
      secondary: '#F472B6',
      accent: '#8B5CF6',
      background: '#FDF2F8',
      surface: '#FFFFFF',
      text: '#1F2937',
      textSecondary: '#6B7280',
      success: '#059669',
      warning: '#D97706',
      error: '#DC2626',
      gradient: 'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)',
    },
    fonts: {
      primary: 'Playfair Display, serif',
      secondary: 'Inter, sans-serif',
    },
    borderRadius: '20px',
    shadows: {
      small: '0 2px 8px rgba(236, 72, 153, 0.15)',
      medium: '0 8px 25px rgba(236, 72, 153, 0.15)',
      large: '0 25px 50px rgba(236, 72, 153, 0.25)',
    },
  },
  {
    id: 'toko-kelontong',
    name: 'Toko Kelontong',
    description: 'Theme praktis untuk toko kebutuhan sehari-hari',
    category: 'Retail',
    icon: '🏪',
    colors: {
      primary: '#059669', // Green
      primaryDark: '#047857',
      secondary: '#10B981',
      accent: '#3B82F6',
      background: '#ECFDF5',
      surface: '#FFFFFF',
      text: '#1F2937',
      textSecondary: '#6B7280',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      gradient: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
    },
    fonts: {
      primary: 'Roboto, sans-serif',
      secondary: 'Open Sans, sans-serif',
    },
    borderRadius: '8px',
    shadows: {
      small: '0 2px 8px rgba(5, 150, 105, 0.15)',
      medium: '0 8px 25px rgba(5, 150, 105, 0.15)',
      large: '0 25px 50px rgba(5, 150, 105, 0.25)',
    },
  },
  {
    id: 'salon-kecantikan',
    name: 'Salon Kecantikan',
    description: 'Theme mewah untuk salon dan spa',
    category: 'Beauty & Wellness',
    icon: '💄',
    colors: {
      primary: '#7C3AED', // Purple
      primaryDark: '#5B21B6',
      secondary: '#A855F7',
      accent: '#F59E0B',
      background: '#F5F3FF',
      surface: '#FFFFFF',
      text: '#1F2937',
      textSecondary: '#6B7280',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      gradient: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)',
    },
    fonts: {
      primary: 'Dancing Script, cursive',
      secondary: 'Poppins, sans-serif',
    },
    borderRadius: '24px',
    shadows: {
      small: '0 2px 8px rgba(124, 58, 237, 0.15)',
      medium: '0 8px 25px rgba(124, 58, 237, 0.15)',
      large: '0 25px 50px rgba(124, 58, 237, 0.25)',
    },
  },
  {
    id: 'elektronik',
    name: 'Toko Elektronik',
    description: 'Theme tech untuk bisnis elektronik dan gadget',
    category: 'Electronics',
    icon: '📱',
    colors: {
      primary: '#0EA5E9', // Sky blue
      primaryDark: '#0284C7',
      secondary: '#38BDF8',
      accent: '#06B6D4',
      background: '#F0F9FF',
      surface: '#FFFFFF',
      text: '#1F2937',
      textSecondary: '#6B7280',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      gradient: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)',
    },
    fonts: {
      primary: 'JetBrains Mono, monospace',
      secondary: 'Inter, sans-serif',
    },
    borderRadius: '12px',
    shadows: {
      small: '0 2px 8px rgba(14, 165, 233, 0.15)',
      medium: '0 8px 25px rgba(14, 165, 233, 0.15)',
      large: '0 25px 50px rgba(14, 165, 233, 0.25)',
    },
  },
  {
    id: 'bakery',
    name: 'Toko Roti & Kue',
    description: 'Theme manis untuk bakery dan pastry',
    category: 'Food & Beverage',
    icon: '🧁',
    colors: {
      primary: '#F59E0B', // Amber
      primaryDark: '#D97706',
      secondary: '#FCD34D',
      accent: '#EF4444',
      background: '#FFFBEB',
      surface: '#FFFFFF',
      text: '#1F2937',
      textSecondary: '#6B7280',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      gradient: 'linear-gradient(135deg, #F59E0B 0%, #FCD34D 100%)',
    },
    fonts: {
      primary: 'Quicksand, sans-serif',
      secondary: 'Nunito, sans-serif',
    },
    borderRadius: '18px',
    shadows: {
      small: '0 2px 8px rgba(245, 158, 11, 0.15)',
      medium: '0 8px 25px rgba(245, 158, 11, 0.15)',
      large: '0 25px 50px rgba(245, 158, 11, 0.25)',
    },
  },
  {
    id: 'apotek',
    name: 'Apotek & Kesehatan',
    description: 'Theme clean untuk apotek dan toko kesehatan',
    category: 'Healthcare',
    icon: '⚕️',
    colors: {
      primary: '#0F766E', // Teal
      primaryDark: '#134E4A',
      secondary: '#14B8A6',
      accent: '#06B6D4',
      background: '#F0FDFA',
      surface: '#FFFFFF',
      text: '#1F2937',
      textSecondary: '#6B7280',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      gradient: 'linear-gradient(135deg, #0F766E 0%, #14B8A6 100%)',
    },
    fonts: {
      primary: 'Source Sans Pro, sans-serif',
      secondary: 'Lato, sans-serif',
    },
    borderRadius: '10px',
    shadows: {
      small: '0 2px 8px rgba(15, 118, 110, 0.15)',
      medium: '0 8px 25px rgba(15, 118, 110, 0.15)',
      large: '0 25px 50px rgba(15, 118, 110, 0.25)',
    },
  },
];

interface ThemeContextType {
  currentTheme: UMKMTheme;
  setTheme: (themeId: string) => void;
  themes: UMKMTheme[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState<UMKMTheme>(umkmThemes[0]);

  useEffect(() => {
    // Load theme from localStorage
    const savedThemeId = localStorage.getItem('umkm-theme');
    if (savedThemeId) {
      const savedTheme = umkmThemes.find(theme => theme.id === savedThemeId);
      if (savedTheme) {
        setCurrentTheme(savedTheme);
      }
    }
  }, []);

  useEffect(() => {
    // Apply CSS variables to document root
    const root = document.documentElement;
    const theme = currentTheme;

    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-primary-dark', theme.colors.primaryDark);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-background', theme.colors.background);
    root.style.setProperty('--color-surface', theme.colors.surface);
    root.style.setProperty('--color-text', theme.colors.text);
    root.style.setProperty('--color-text-secondary', theme.colors.textSecondary);
    root.style.setProperty('--color-success', theme.colors.success);
    root.style.setProperty('--color-warning', theme.colors.warning);
    root.style.setProperty('--color-error', theme.colors.error);
    root.style.setProperty('--gradient-primary', theme.colors.gradient);
    
    root.style.setProperty('--font-primary', theme.fonts.primary);
    root.style.setProperty('--font-secondary', theme.fonts.secondary);
    
    root.style.setProperty('--border-radius', theme.borderRadius);
    
    root.style.setProperty('--shadow-small', theme.shadows.small);
    root.style.setProperty('--shadow-medium', theme.shadows.medium);
    root.style.setProperty('--shadow-large', theme.shadows.large);

    // Update body background
    document.body.style.backgroundColor = theme.colors.background;
    document.body.style.fontFamily = theme.fonts.primary;
  }, [currentTheme]);

  const setTheme = (themeId: string) => {
    const theme = umkmThemes.find(t => t.id === themeId);
    if (theme) {
      setCurrentTheme(theme);
      localStorage.setItem('umkm-theme', themeId);
    }
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme, themes: umkmThemes }}>
      {children}
    </ThemeContext.Provider>
  );
};
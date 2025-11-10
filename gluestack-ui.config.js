// gluestack-ui.config.js
import { createConfig } from '@gluestack-ui/themed';

const config = createConfig({
  tokens: {
    colors: {
      // Primary colors
      primary500: '#0ea5e9',
      primary400: '#60a5fa',
      
      // Background colors
      backgroundLight0: '#ffffff',
      backgroundLight50: '#f9fafb',
      backgroundLight100: '#f3f4f6',
      backgroundLight200: '#e5e7eb',
      
      backgroundDark900: '#111827',
      backgroundDark800: '#1f2937',
      backgroundDark700: '#374151',
      backgroundDark600: '#4b5563',
      
      // Text colors
      textLight900: '#111827',
      textLight700: '#374151',
      textLight600: '#4b5563',
      textLight500: '#6b7280',
      textLight400: '#9ca3af',
      
      textDark50: '#f9fafb',
      textDark300: '#d1d5db',
      textDark400: '#9ca3af',
      textDark500: '#6b7280',
      
      // Border colors
      borderLight200: '#e5e7eb',
      borderDark700: '#374151',
    },
    space: {
      1: 4, 
      2: 8, 
      3: 12, 
      4: 16, 
      5: 20,
    },
    radii: {
      none: 0,
      xs: 2,
      sm: 4,
      md: 6,
      lg: 8,
      xl: 12,
      full: 9999,
    },
  },
});

export { config };
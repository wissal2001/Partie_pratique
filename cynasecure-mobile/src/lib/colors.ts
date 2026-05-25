// src/lib/colors.ts - Palette CYNA Secure (cyan turquoise dark)

export const colors = {
  // Backgrounds
  background: '#0A0E1A',       // Fond très sombre bleuté
  surface: '#111827',           // Cartes
  surfaceElevated: '#1F2937',   // Cartes hover/elevated
  surfaceHover: '#1A2332',      // Hover des cartes
  
  // Accent (cyan turquoise)
  primary: '#22D3EE',           // Cyan turquoise principal
  primaryDark: '#06B6D4',       // Cyan foncé
  primaryLight: '#67E8F9',      // Cyan clair
  
  // Status
  success: '#10B981',
  warning: '#F59E0B',
  destructive: '#EF4444',
  
  // Borders
  border: '#1F2937',
  borderLight: '#374151',
  
  // Text
  text: '#FFFFFF',
  textMuted: '#9CA3AF',
  textSecondary: '#D1D5DB',
  
  // Specific colors from PDFs
  badge: {
    populaire: '#22D3EE',
    bestseller: '#22D3EE',
    enterprise: '#22D3EE',
  },
} as const;

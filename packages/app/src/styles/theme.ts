import { createTheme, Theme } from '@material-ui/core/styles';
import { colors } from '@material-ui/core';

// Theme configuration based on ai-config.json design system
export const theme: Theme = createTheme({
  // Typography configuration
  typography: {
    fontFamily: [
      'Inter',
      'system-ui',
      '-apple-system',
      'BlinkMacSystemFont',
      'Segoe UI',
      'Roboto',
      'Oxygen',
      'Ubuntu',
      'Cantarell',
      'Fira Sans',
      'Droid Sans',
      'Helvetica Neue',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '3rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2.25rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.875rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
    subtitle1: {
      fontSize: '1rem',
      fontWeight: 500,
      lineHeight: 1.5,
    },
    subtitle2: {
      fontSize: '0.875rem',
      fontWeight: 500,
      lineHeight: 1.5,
    },
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.5,
    },
    overline: {
      fontSize: '0.75rem',
      fontWeight: 500,
      lineHeight: 1.5,
      letterSpacing: '0.1em',
    },
  },

  // Color palette based on ai-config.json
  palette: {
    primary: {
      main: '#2563EB', // Brand blue
      light: '#3B82F6',
      dark: '#1D4ED8',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#7C3AED', // Brand purple
      light: '#8B5CF6',
      dark: '#6D28D9',
      contrastText: '#FFFFFF',
    },
    success: {
      main: '#059669', // Success green
      light: '#10B981',
      dark: '#047857',
      contrastText: '#FFFFFF',
    },
    warning: {
      main: '#D97706', // Warning amber
      light: '#F59E0B',
      dark: '#B45309',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#DC2626', // Error red
      light: '#EF4444',
      dark: '#B91C1C',
      contrastText: '#FFFFFF',
    },
    info: {
      main: '#0891B2', // Info cyan
      light: '#06B6D4',
      dark: '#0E7490',
      contrastText: '#FFFFFF',
    },
    // Neutral palette
    grey: {
      50: '#F9FAFB',
      100: '#F3F4F6',
      200: '#E5E7EB',
      300: '#D1D5DB',
      400: '#9CA3AF',
      500: '#6B7280',
      600: '#374151',
      700: '#1F2937',
      800: '#111827',
      900: '#000000',
    },
    common: {
      white: '#FFFFFF',
      black: '#000000',
    },
    background: {
      default: '#F9FAFB', // Grey 50
      paper: '#FFFFFF',
    },
    text: {
      primary: '#111827', // Grey 800
      secondary: '#6B7280', // Grey 500
      disabled: '#9CA3AF', // Grey 400
    },
  },

  // Spacing system based on 0.25rem base unit
  spacing: factor => `${factor * 0.25}rem`,

  // Shape (border radius)
  shape: {
    borderRadius: 8,
  },

  // Additional components customization
  overrides: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          fontWeight: 500,
          padding: '8px 16px',
          fontSize: '0.875rem',
          minHeight: '40px',
          '&:hover': {
            backgroundColor: 'rgba(37, 99, 235, 0.9)',
          },
        },
        contained: {
          boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          '&:hover': {
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          },
        },
        outlined: {
          border: `1px solid ${colors.blue[500]}`,
          '&:hover': {
            backgroundColor: 'rgba(37, 99, 235, 0.04)',
          },
        },
        text: {
          '&:hover': {
            backgroundColor: 'transparent',
          },
        },
      },
      variants: [
        {
          props: { variant: 'contained', color: 'primary' },
          style: {
            backgroundColor: '#2563EB',
            '&:hover': {
              backgroundColor: '#1D4ED8',
            },
          },
        },
        {
          props: { variant: 'contained', color: 'secondary' },
          style: {
            backgroundColor: '#7C3AED',
            '&:hover': {
              backgroundColor: '#6D28D9',
            },
          },
        },
        {
          props: { variant: 'contained', color: 'success' },
          style: {
            backgroundColor: '#059669',
            '&:hover': {
              backgroundColor: '#047857',
            },
          },
        },
        {
          props: { variant: 'contained', color: 'warning' },
          style: {
            backgroundColor: '#D97706',
            '&:hover': {
              backgroundColor: '#B45309',
            },
          },
        },
        {
          props: { variant: 'contained', color: 'error' },
          style: {
            backgroundColor: '#DC2626',
            '&:hover': {
              backgroundColor: '#B91C1C',
            },
          },
        },
        {
          props: { variant: 'contained', color: 'info' },
          style: {
            backgroundColor: '#0891B2',
            '&:hover': {
              backgroundColor: '#0E7490',
            },
          },
        },
      ],
    },

    MuiInputBase: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          '& fieldset': {
            borderRadius: 8,
          },
        },
        input: {
          padding: '8px 12px',
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '& fieldset': {
            borderColor: '#D1D5DB', // Grey 300
          },
          '&:hover fieldset': {
            borderColor: '#9CA3AF', // Grey 400
          },
          '&.Mui-focused fieldset': {
            borderColor: '#2563EB', // Primary blue
          },
        },
      },
    },

    MuiFormControl: {
      styleOverrides: {
        root: {
          marginBottom: '16px', // spacing(4)
        },
      },
    },

    MuiFormHelperText: {
      styleOverrides: {
        root: {
          fontSize: '0.75rem',
          lineHeight: 1.5,
        },
      },
    },

    MuiTypography: {
      styleOverrides: {
        root: {
          '&.MuiTypography-body1': {
            fontSize: '1rem',
            lineHeight: 1.5,
          },
          '&.MuiTypography-body2': {
            fontSize: '0.875rem',
            lineHeight: 1.5,
          },
          '&.MuiTypography-caption': {
            fontSize: '0.75rem',
            lineHeight: 1.5,
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
          transition: 'box-shadow 300ms ease-out',
          '&:hover': {
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          },
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        },
      },
    },

    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#FFFFFF',
          boxShadow: '2px 0 8px 0 rgba(0, 0, 0, 0.1)',
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          fontSize: '0.75rem',
          fontWeight: 500,
        },
      },
    },

    MuiAvatar: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },

    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: '#1F2937', // Grey 700
          color: '#FFFFFF',
          borderRadius: 8,
          fontSize: '0.875rem',
          fontWeight: 500,
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          '&:hover': {
            backgroundColor: 'rgba(37, 99, 235, 0.08)',
          },
        },
      },
    },

    MuiTabs: {
      styleOverrides: {
        root: {
          '& .MuiTab-root': {
            textTransform: 'none',
            fontWeight: 500,
            fontSize: '0.875rem',
            minWidth: '72px',
            '&.Mui-selected': {
              color: '#2563EB', // Primary blue
            },
          },
        },
      },
    },

    MuiTabPanel: {
      styleOverrides: {
        root: {
          padding: '24px', // spacing(6)
        },
      },
    },

    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 12,
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        },
      },
    },

    MuiDialogTitle: {
      styleOverrides: {
        root: {
          padding: '24px 24px 16px', // spacing(6) spacing(6) spacing(4)
          '& .MuiTypography-h6': {
            fontSize: '1.25rem',
            fontWeight: 600,
          },
        },
      },
    },

    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: '0 24px 24px', // spacing(6) spacing(6) spacing(6)
        },
      },
    },

    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding: '16px 24px 24px', // spacing(4) spacing(6) spacing(6)
          justifyContent: 'flex-end',
        },
      },
    },
  } as any,

  // Transitions for animations
  transitions: {
    create: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
    enter: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
    exit: '250ms cubic-bezier(0.4, 0, 1, 1)',
  } as any,

  // Z-index management
  zIndex: {
    appBar: 1200,
    drawer: 1100,
    modal: 1300,
    tooltip: 1400,
    snackbar: 1500,
  },
});

// Export theme variants for different contexts
export const darkTheme: Theme = createTheme({
  ...theme,
  palette: {
    ...theme.palette,
    background: {
      default: '#111827', // Grey 800
      paper: '#1F2937', // Grey 700
    },
    text: {
      primary: '#F9FAFB', // Grey 50
      secondary: '#9CA3AF', // Grey 400
      disabled: '#6B7280', // Grey 500
    },
  },
});

// High contrast theme for accessibility
export const highContrastTheme: Theme = createTheme({
  ...theme,
  palette: {
    ...theme.palette,
    primary: {
      main: '#0066CC', // High contrast blue
      light: '#3385FF',
      dark: '#004C99',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#6600CC', // High contrast purple
      light: '#9933FF',
      dark: '#4D0099',
      contrastText: '#FFFFFF',
    },
  },
});
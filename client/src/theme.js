import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  fonts: {
    heading: `'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,
    body: `'Inter', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,
  },
  colors: {
    primary: {
      50: '#EEF4FB',
      100: '#D6E4F5',
      200: '#ADC9EB',
      300: '#7CA8DE',
      400: '#427FC6',
      500: '#174B87',
      600: '#144175',
      700: '#103560',
      800: '#102B50',
      900: '#0A1C36',
    },
    tealBrand: {
      50: '#E9F9FA',
      100: '#C8F0F3',
      200: '#94E1E6',
      300: '#55CAD2',
      400: '#1FB3BD',
      500: '#079BA5',
      600: '#068189',
      700: '#05686F',
      800: '#045258',
      900: '#033A3E',
    },
    // Alias 'brand' and 'accent' for smooth compatibility
    brand: {
      50: '#E9F9FA',
      100: '#C8F0F3',
      200: '#94E1E6',
      300: '#55CAD2',
      400: '#1FB3BD',
      500: '#079BA5',
      600: '#068189',
      700: '#05686F',
      800: '#045258',
      900: '#033A3E',
    },
    accent: {
      50: '#EEF4FB',
      100: '#D6E4F5',
      200: '#ADC9EB',
      300: '#7CA8DE',
      400: '#427FC6',
      500: '#174B87',
      600: '#144175',
      700: '#103560',
      800: '#102B50',
      900: '#0A1C36',
    },
    darkSlate: {
      50: '#F5F8FC',
      100: '#EDF2F7',
      200: '#E2E8F0',
      300: '#CBD5E1',
      400: '#94A3B8',
      500: '#64748B',
      600: '#475569',
      700: '#334155',
      800: '#172B3D',
      900: '#102B50',
    },
    medical: {
      blue: '#174B87',
      teal: '#079BA5',
      navy: '#102B50',
      bg: '#F5F8FC',
      white: '#FFFFFF',
      text: '#172B3D',
      muted: '#64748B',
      border: '#E2E8F0',
      success: '#16A34A',
      error: '#DC2626',
    },
  },
  styles: {
    global: {
      'html, body': {
        bg: '#F5F8FC',
        color: '#172B3D',
        overflowX: 'clip',
      },
      '*:focus-visible': {
        outline: '2px solid #079BA5',
        outlineOffset: '2px',
      },
    },
  },
  radii: {
    card: '12px',
    button: '8px',
  },
  shadows: {
    card: '0 2px 12px rgba(16, 43, 80, 0.05)',
    cardHover: '0 10px 26px rgba(16, 43, 80, 0.09)',
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: '600',
        borderRadius: '8px',
        transition: 'all 0.2s ease',
      },
      variants: {
        primaryBlue: {
          bg: '#174B87',
          color: '#FFFFFF',
          _hover: {
            bg: '#102B50',
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 12px rgba(23, 75, 135, 0.25)',
            _disabled: { bg: '#174B87', transform: 'none' },
          },
          _active: { bg: '#102B50', transform: 'translateY(0)' },
        },
        secondaryTeal: {
          bg: '#079BA5',
          color: '#FFFFFF',
          _hover: {
            bg: '#057E86',
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 12px rgba(7, 155, 165, 0.25)',
            _disabled: { bg: '#079BA5', transform: 'none' },
          },
          _active: { bg: '#057E86', transform: 'translateY(0)' },
        },
        outlineBlue: {
          border: '1.5px solid',
          borderColor: '#174B87',
          color: '#174B87',
          bg: '#FFFFFF',
          _hover: {
            bg: '#EEF4FB',
          },
        },
        solidBrand: {
          bg: '#174B87',
          color: 'white',
          _hover: {
            bg: '#102B50',
            transform: 'translateY(-1px)',
          },
        },
        gradientBrand: {
          bg: '#174B87',
          color: 'white',
          _hover: {
            bg: '#102B50',
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 12px rgba(23, 75, 135, 0.24)',
          },
        },
        outlineBrand: {
          border: '1.5px solid',
          borderColor: '#174B87',
          color: '#174B87',
          bg: 'white',
          _hover: {
            bg: '#EEF4FB',
          },
        },
        glass: {
          bg: '#FFFFFF',
          border: '1px solid #E2E8F0',
          color: '#172B3D',
          _hover: {
            bg: '#F5F8FC',
            borderColor: '#CBD5E1',
          },
        },
      },
    },
    Input: {
      defaultProps: {
        focusBorderColor: '#079BA5',
      },
      variants: {
        outline: {
          field: {
            borderRadius: '8px',
            borderColor: '#E2E8F0',
            bg: '#FFFFFF',
            color: '#172B3D',
            _hover: { borderColor: '#CBD5E1' },
            _focus: {
              borderColor: '#079BA5',
              boxShadow: '0 0 0 1px #079BA5',
            },
          },
        },
      },
    },
    Select: {
      defaultProps: {
        focusBorderColor: '#079BA5',
      },
      variants: {
        outline: {
          field: {
            borderRadius: '8px',
            borderColor: '#E2E8F0',
            bg: '#FFFFFF',
            color: '#172B3D',
            _hover: { borderColor: '#CBD5E1' },
            _focus: {
              borderColor: '#079BA5',
              boxShadow: '0 0 0 1px #079BA5',
            },
          },
        },
      },
    },
    Textarea: {
      defaultProps: {
        focusBorderColor: '#079BA5',
      },
      variants: {
        outline: {
          borderRadius: '8px',
          borderColor: '#E2E8F0',
          bg: '#FFFFFF',
          color: '#172B3D',
          _hover: { borderColor: '#CBD5E1' },
          _focus: {
            borderColor: '#079BA5',
            boxShadow: '0 0 0 1px #079BA5',
          },
        },
      },
    },
  },
});

export default theme;

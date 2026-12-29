import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  fonts: {
    heading: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,
    body: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,
  },
  colors: {
    brand: {
      50: '#f0fdfa',
      100: '#ccfbf1',
      200: '#99f6e4',
      300: '#5eead4',
      400: '#2dd4bf',
      500: '#0d9488',
      600: '#0f766e',
      700: '#115e59',
      800: '#134e4a',
      900: '#042f2e',
    },
    accent: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0284c7',
      600: '#0369a1',
      700: '#075985',
      800: '#0c4a6e',
      900: '#082f49',
    },
    darkSlate: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    },
  },
  styles: {
    global: {
      body: {
        bg: '#f1f5f9',
        color: '#0f172a',
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: '600',
        borderRadius: '12px',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      variants: {
        solidBrand: {
          bg: 'brand.500',
          color: 'white',
          boxShadow: '0 4px 14px 0 rgba(13, 148, 136, 0.35)',
          _hover: {
            bg: 'brand.600',
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 20px 0 rgba(13, 148, 136, 0.45)',
          },
        },
        gradientBrand: {
          bgGradient: 'linear(to-r, brand.500, accent.500)',
          color: 'white',
          boxShadow: '0 4px 14px 0 rgba(2, 132, 199, 0.35)',
          _hover: {
            bgGradient: 'linear(to-r, brand.600, accent.600)',
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 20px 0 rgba(2, 132, 199, 0.45)',
          },
        },
      },
    },
  },
});

export default theme;

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ChakraProvider } from '@chakra-ui/react';
import { GoogleOAuthProvider } from '@react-oauth/google';
import theme from './theme.js';
import { CLIENT_ID } from './config.js';

ReactDOM.createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId={CLIENT_ID}>
    <ChakraProvider theme={theme}>
      <App />
    </ChakraProvider>
  </GoogleOAuthProvider>
);

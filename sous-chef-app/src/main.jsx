import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Import Capacitor
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Keyboard } from '@capacitor/keyboard';

// Configure app for native platforms
if (Capacitor.isNativePlatform()) {
  // Set status bar style
  StatusBar.setStyle({ style: Style.Light });
  StatusBar.setBackgroundColor({ color: '#8B5A3C' });

  // Configure keyboard behavior
  Keyboard.setAccessoryBarVisible({ isVisible: true });

  // Prevent status bar overlay
  StatusBar.setOverlaysWebView({ overlay: false });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

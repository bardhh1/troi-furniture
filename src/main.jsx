import React from 'react';
import ReactDOM from 'react-dom/client';
import { Theme } from '@astryxdesign/core/theme';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import App from './App.jsx';
import { troiTheme } from './troi-theme.js';
import './index.css';
import './studio.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Theme theme={troiTheme} mode="light">
      <App />
    </Theme>
  </React.StrictMode>,
);

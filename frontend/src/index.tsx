import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Explicitly type the root element as HTMLElement
const container = document.getElementById('root') as HTMLElement;

const root = ReactDOM.createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
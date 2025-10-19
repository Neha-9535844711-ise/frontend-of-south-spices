import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';  // Import global CSS
import App from './App.css';  // Import the main App component

const root=ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
root.render(<App />);

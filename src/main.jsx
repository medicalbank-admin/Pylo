import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Pages from './Pages.jsx';
import './styles.css';
const path=window.location.pathname.startsWith('/Pylo') ? window.location.pathname.slice(5) || '/' : window.location.pathname;
const isHome=path==='/'||path==='/index.html';
createRoot(document.getElementById('root')).render(<React.StrictMode>{isHome?<App/>:<Pages/>}</React.StrictMode>);
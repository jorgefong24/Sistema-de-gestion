import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';
import Clientes from './components/Clientes';
import Productos from './components/Productos';
import Ventas from './components/Ventas';
import Dashboard from './components/Dashboard';

function NavLinks() {
  const location = useLocation();
  
  const links = [
    { to: '/', label: '📊 Dashboard' },
    { to: '/clientes', label: '👥 Clientes' },
    { to: '/productos', label: '📦 Productos' },
    { to: '/ventas', label: '💰 Ventas' },
  ];

  return (
    <ul className="nav-menu">
      {links.map(link => (
        <li key={link.to}>
          <Link 
            to={link.to} 
            className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <h1 className="nav-logo">Sistema de Gestión</h1>
            <NavLinks />
          </div>
        </nav>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clientes" element={<Clientes />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/ventas" element={<Ventas />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;






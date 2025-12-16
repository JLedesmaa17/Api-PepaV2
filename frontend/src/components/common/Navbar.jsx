import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          <span className="logo-icon">📋</span>
          TrámitesFácil
        </Link>

        <button className="navbar-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          {isAuthenticated ? (
            <>
              <li><Link to="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</Link></li>
              <li><Link to="/nueva-cita" onClick={() => setIsOpen(false)}>Nueva Cita</Link></li>
              <li><Link to="/mis-citas" onClick={() => setIsOpen(false)}>Mis Citas</Link></li>
              <li><Link to="/oficinas" onClick={() => setIsOpen(false)}>Oficinas</Link></li>
              <li className="navbar-user">👤 {user?.nombre}</li>
              <li><button onClick={handleLogout} className="btn-logout">Cerrar Sesión</button></li>
            </>
          ) : (
            <>
              <li><Link to="/" onClick={() => setIsOpen(false)}>Inicio</Link></li>
              <li><Link to="/login" onClick={() => setIsOpen(false)}>Iniciar Sesión</Link></li>
              <li><Link to="/register" className="btn-register" onClick={() => setIsOpen(false)}>Registrarse</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
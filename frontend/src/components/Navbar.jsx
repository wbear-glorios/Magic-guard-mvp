import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ user, logout }) => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        🛡️ MAGIC Guard
      </div>
      
      <ul className="navbar-nav">
        <li>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/analyze" className={location.pathname === '/analyze' ? 'active' : ''}>
            Analyze Transaction
          </Link>
        </li>
        <li>
          <Link to="/audit" className={location.pathname === '/audit' ? 'active' : ''}>
            Audit Contract
          </Link>
        </li>
        <li>
          <Link to="/reports" className={location.pathname === '/reports' ? 'active' : ''}>
            Community Reports
          </Link>
        </li>
      </ul>

      <div className="navbar-user">
        <span>Welcome, {user.name}</span>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
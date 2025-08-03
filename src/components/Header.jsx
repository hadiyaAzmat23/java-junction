import React, { useContext, useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../Styling/Header.css';
import { UserContext } from './UserContext';

const Header = () => {
  const { user, setUser } = useContext(UserContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
    setDropdownOpen(false);
    navigate('/');
  };

  const handleLogoClick = () => navigate('/');

  return (
    <header className="header">
      <h1 className="logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
        Java Junction
      </h1>

      <nav className="nav-links">
        <Link to="/orders" className="nav-button">My Orders</Link>
        <Link to="/cart" className="nav-button">My Cart</Link>

        {user ? (
          <div className="profile-wrapper" ref={dropdownRef}>
            <div
              className="nav-button profile-btn"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              👤 {user}
            </div>
            {dropdownOpen && (
              <div className="dropdown-menu">
                <button className="dropdown-item" onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login" className="nav-button login-btn">Login</Link>
        )}
      </nav>
    </header>
  );
};

export default Header;

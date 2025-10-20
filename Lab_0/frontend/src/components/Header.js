import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {

  return (
    <header className="header">
      <nav className="nav">
        <Link to="/" className="logo">ShopEasy</Link>
        <ul className="nav-links">
          <li><Link to="/Home">Home</Link></li>
          <li><Link to="/Signup">Signup</Link></li>
          <li><Link to="/Login">Login</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
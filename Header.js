import React from 'react';

const Header = ({ activeSection }) => {
  return (
    <header>
      <h1>
        <a href="#welcome" className={activeSection === 'welcome' ? 'active' : ''}>
          Sunny Cafe
        </a>
      </h1>
      <nav>
        <ul>
          <li>
            <a href="#menu" className={activeSection === 'menu' ? 'active' : ''}>
              Menu
            </a>
          </li>
          <li>
            <a href="#about" className={activeSection === 'about' ? 'active' : ''}>
              About Us
            </a>
          </li>
          <li>
            <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
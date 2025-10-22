'use client'

import Link from 'next/link'

const Header = ({ currentSection, onSectionChange, user, onLoginClick, onRegisterClick, onLogout }) => {
  return (
    <header className="header">
      <div className="header-content">
        <h1>EON Coffee Shop</h1>
        <nav className="nav">
          <button
            className={currentSection === 'home' ? 'nav-link active' : 'nav-link'}
            onClick={() => onSectionChange('home')}
          >
            Home
          </button>
          <button
            className={currentSection === 'menu' ? 'nav-link active' : 'nav-link'}
            onClick={() => onSectionChange('menu')}
          >
            Menu
          </button>
          <button
            className={currentSection === 'about' ? 'nav-link active' : 'nav-link'}
            onClick={() => onSectionChange('about')}
          >
            About Us
          </button>
          <button
            className={currentSection === 'contact' ? 'nav-link active' : 'nav-link'}
            onClick={() => onSectionChange('contact')}
          >
            Contact
          </button>
          <button
            className={currentSection === 'freewall' ? 'nav-link active' : 'nav-link'}
            onClick={() => onSectionChange('freewall')}
          >
            Free Wall
          </button>

          {user ? (
            <div className="auth-buttons">
              <span className="welcome-text">
                Welcome, {user.username}
              </span>
              <button
                className="btn logout-btn"
                onClick={onLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <button
                className="btn"
                onClick={onLoginClick}
              >
                Login
              </button>
              <button
                className="btn"
                onClick={onRegisterClick}
              >
                Register
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header

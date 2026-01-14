import { useState } from 'react'
import './Header.css'
import logo from '../assets/logo_portfolio.jpeg'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact']

  const handleNavClick = (item) => {
    setIsMenuOpen(false)
    const element = document.getElementById(item.toLowerCase())
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <img src={logo} alt="Saswata" className="logo-img" />
          <span className="logo-text">Saswata.dev</span>
        </div>

        <button
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item}>
                <button
                  className="nav-link"
                  onClick={() => handleNavClick(item)}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

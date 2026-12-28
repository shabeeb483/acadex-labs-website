
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight, LockKeyhole } from 'lucide-react'

const links = [
  ['Home', '/'],
  ['Services', '/services'],
  ['Work', '/work'],
  ['About', '/about'],
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <>
      <header className="navbar-wrap">
        <nav className="navbar container" aria-label="Main navigation">

          {/* Circular Official Logo + Brand Text */}
          <Link
            to="/"
            className="logo nav-brand"
            onClick={closeMenu}
            aria-label="Acadex Labs home"
          >
            <img
              src="/images/acadex-logo.webp"
              alt="Acadex Labs Logo"
              className="nav-brand-logo"
            />

            <span className="nav-brand-text">
              <span className="nav-brand-name">
                ACADEX <i>LABS</i>
              </span>
              <small>LEARN. CREATE. INNOVATE.</small>
            </span>
          </Link>

          {/* Navigation Links */}
          <div className={`nav-links ${open ? 'nav-open' : ''}`}>
            {links.map(([name, path]) => (
              <NavLink
                key={path}
                to={path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? 'active' : ''
                }
              >
                {name}
              </NavLink>
            ))}

            <Link
              className="nav-mobile-contact"
              to="/contact"
              onClick={closeMenu}
            >
              Let's talk <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* Contact Button */}
          <Link to="/contact" className="nav-cta">
            Start a project <ArrowUpRight size={15} />
          </Link>

          {/* Mobile Menu */}
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(value => !value)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </nav>
      </header>

      {/* Fixed Admin Button */}
      <Link
        to="/admin"
        className="admin-corner-button"
        title="Admin login"
        aria-label="Admin login"
      >
        <LockKeyhole size={13} />
        <span>Admin</span>
      </Link>
    </>
  )
}

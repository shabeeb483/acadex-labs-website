import { Link } from 'react-router-dom'
import { Instagram, Mail, Phone, ArrowUpRight } from 'lucide-react'
import { brand } from '../data'

const instagramUrl = 'https://www.instagram.com/acadex.labs/'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand-column">
          <Link to="/" className="logo footer-logo">
            <span className="logo-icon">✳</span>
            <span>ACADEX <i>LABS</i><small>LEARN. CREATE. INNOVATE.</small></span>
          </Link>
          <p className="muted footer-desc">
            Creative thinking. Practical technology.<br />
            Digital experiences made with purpose.
          </p>
          <a
            className="footer-instagram-card"
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit ACADEX LABS on Instagram"
          >
            <span className="footer-instagram-icon"><Instagram size={18} /></span>
            <span className="footer-instagram-copy">
              <strong>Follow us on Instagram</strong>
              <small>@acadex.labs</small>
            </span>
            <ArrowUpRight className="footer-instagram-arrow" size={16} />
          </a>
        </div>

        <div className="footer-explore">
          <p className="footer-label">EXPLORE</p>
          <Link to="/services">Services</Link>
          <Link to="/work">Our work</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <p className="footer-label">GET IN TOUCH</p>
          <a href={`mailto:${brand.email}`}><Mail size={15} />{brand.email}</a>
          {brand.phones.map((phone) => (
            <a key={phone} href={`tel:${phone.replaceAll(' ', '')}`}>
              <Phone size={15} />{phone}
            </a>
          ))}
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
            <Instagram size={15} />Instagram
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Acadex Labs. All rights reserved.</span>
        <span>Learn. Create. Innovate.</span>
      </div>
    </footer>
  )
}

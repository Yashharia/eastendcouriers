import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Layout.css'

const Layout = ({ children }) => {
  const [logoError, setLogoError] = useState(false)

  return (
    <div className="layout">
      <header className="header">
        <div className="container">
          <div className="header-content">
            <Link to="/" className="logo">
              {!logoError && (
                <img 
                  src="/logo.png" 
                  alt="East End Couriers Ltd Logo - Compass rose and map design" 
                  className="logo-image"
                  onError={() => setLogoError(true)}
                />
              )}
              <h1 className="logo-text">East End Couriers Ltd</h1>
            </Link>
            <nav className="nav">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/services" className="nav-link">Services</Link>
              <a href="#contact" className="nav-link">Contact</a>
            </nav>
          </div>
        </div>
      </header>
      
      <main className="main-content">
        {children}
      </main>
      
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>East End Couriers Ltd</h3>
              <p>Your trusted courier service based in Ilford, East End of London</p>
            </div>
            <div className="footer-section">
              <h3>Quick Links</h3>
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/services" className="footer-link">Services</Link>
            </div>
            <div className="footer-section">
              <h3>Contact</h3>
              <p>Ilford, East End of London</p>
              <p>Founded 2023</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} East End Couriers Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout


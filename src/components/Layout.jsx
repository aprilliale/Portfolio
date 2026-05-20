import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Footer from './Footer'
import './Layout.css'

export default function Layout({ children }) {
  const location = useLocation()
  const [isFloating, setIsFloating] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsFloating(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (path) => location.pathname === path

  return (
    <div className="layout">
      <nav className={`navbar ${isFloating ? 'floating' : ''}`}>
        <div className="nav-container">
          <Link to="/" className="nav-link-item" title="Home">Home</Link>
          <Link to="/" className="logo" title="Portfolio">
            <svg className="logo-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </Link>
          <Link to="/archived" className="nav-link-item">Archives</Link>
        </div>
      </nav>
      <main className="content">
        {children}
      </main>
      <Footer />
    </div>
  )
}

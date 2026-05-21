import { useEffect, useState } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleMenuClick = (section) => {
    setActive(section)
  }

  return (
    <header className={`navbar-shell ${scrolled ? 'navbar-shell--scrolled' : ''}`}>
      <nav className="navbar-inner">
        <a
          href="#home"
          className={`navbar-link ${active === 'home' ? 'navbar-link--active' : ''}`}
          onClick={() => handleMenuClick('home')}
        >
          Home
        </a>

        <a href="#" className="navbar-logo" aria-label="Logo">
          <img
            src="https://www.figma.com/api/mcp/asset/1aa72873-16e6-486d-b347-f2e84eb62b6f"
            alt="Logo"
            width="47"
            height="40"
          />
        </a>

        <a
          href="#archives"
          className={`navbar-link ${active === 'archives' ? 'navbar-link--active' : ''}`}
          onClick={() => handleMenuClick('archives')}
        >
          Archives
        </a>
      </nav>
    </header>
  )
}

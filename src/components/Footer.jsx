import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {currentYear} Portfolio. All rights reserved.</p>
        <div className="footer-links">
          <a href="#twitter" target="_blank" rel="noopener noreferrer">Twitter</a>
          <a href="#linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="#github" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </footer>
  )
}

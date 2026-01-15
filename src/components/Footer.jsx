import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Navigation</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Social</h4>
          <ul>
            <li><a href="https://github.com/Saswata2006" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/saswataduity-bhuin-1b0ab8323/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="https://x.com/SaswataBhuin" target="_blank" rel="noopener noreferrer">Twitter</a></li>
            <li><a href="https://www.instagram.com/call_me_saswata/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="https://leetcode.com/u/saswataduitybhuin/" target="_blank" rel="noopener noreferrer">Leetcode</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Quick connect</h4>
          <ul>
            <li><p>saswataduity.bhuin2024@nst.rishihood.edu.in</p></li>
            <li><p>Linkedin: Saswataduity Bhuin</p></li>
            <li><p>GitHub: Saswata2006</p></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Saswata. All rights reserved.</p>
        <p>Built with React & Vite.</p>
      </div>
    </footer>
  )
}

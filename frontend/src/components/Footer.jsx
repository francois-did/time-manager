import '../styles/Footer.scss'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <p className="footer-title">Gestion de projets</p>

        <p className="footer-text">
          Application de gestion et de suivi de projets
        </p>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} - Tous droits réservés</span>
          <span className="footer-separator">•</span>
          <span>Version 1.0</span>
        </div>

      </div>
    </footer>
  )
}

export default Footer

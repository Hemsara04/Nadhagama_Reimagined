export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__logo logo-mask" role="img" aria-label="Naadha Gama, established 2018" />
      <div className="footer__row">
        <span className="footer__since">Since 2018</span>
        <nav className="footer__links" aria-label="Footer">
          <button type="button">Portal</button>
          <i>•</i>
          <button type="button">Privacy Policy</button>
          <i>•</i>
          <button type="button">Terms & Conditions</button>
        </nav>
        <a href="#top" className="footer__top">
          Back to top ↑
        </a>
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} Naadha Gama. All rights reserved.</p>
    </footer>
  )
}

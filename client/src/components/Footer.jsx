export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} OrganMatch. Built to help donors and recipients find each other faster.</span>
        <div className="footer-links">
          <a href="#how-it-works">How it works</a>
          <a href="#safety">Safety</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}

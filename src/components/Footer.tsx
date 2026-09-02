export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <img
            src="/logo.png"
            alt="Jamaica CITADEL Insurance Brokers Ltd."
            style={{ height: 48, background: '#fff', padding: '6px 10px', borderRadius: 4 }}
          />
          <p className="tagline">"Large enough to serve you but small enough to know you."</p>
          <p>
            Jamaica CITADEL Insurance Brokers Ltd. — licensed and trusted since 1996, serving
            clients across Jamaica from 4 locations.
          </p>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="#services">Property Insurance</a></li>
            <li><a href="#services">Liability Insurance</a></li>
            <li><a href="#services">Health Insurance</a></li>
            <li><a href="#services">Group Personal Accident</a></li>
            <li><a href="#services">Auto Insurance</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#staff">Our Team</a></li>
            <li><a href="#branches">Branches</a></li>
            <li><a href="#contact">Make a Claim</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Jamaica CITADEL Insurance Brokers Ltd. All rights reserved.</p>
        <p>Licensed Insurance Broker — Jamaica</p>
      </div>
    </footer>
  );
}

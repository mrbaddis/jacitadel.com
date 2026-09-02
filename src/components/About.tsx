import { ABOUT_IMAGE } from '../data/content';

export default function About() {
  return (
    <section className="about" id="about">
      <div
        className="about-image"
        style={{ backgroundImage: `url(${ABOUT_IMAGE})` }}
        role="img"
        aria-label="CITADEL office"
      />
      <div className="about-content">
        <h2>About Us</h2>
        <p>
          As a leading insurance broker in Jamaica, we provide tailored and customised solutions
          across diverse sectors. We have built a reputation for integrity, expertise, and
          personalised service since 1996.
        </p>
        <p>
          Our licensed brokers work across 4 offices to ensure every client receives the coverage
          that truly fits their needs.
        </p>
        <span className="badge">Licensed Broker</span>
      </div>
    </section>
  );
}

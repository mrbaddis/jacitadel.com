import { useCallback, useEffect, useRef, useState } from 'react';
import { slides } from '../data/content';

function scrollToContact() {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const updateTransform = useCallback(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const slideWidth = section.clientWidth;
    track.style.transform = `translateX(-${current * slideWidth}px)`;
  }, [current]);

  useEffect(() => {
    updateTransform();
    window.addEventListener('resize', updateTransform);
    return () => window.removeEventListener('resize', updateTransform);
  }, [updateTransform]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const move = (dir: number) => {
    setCurrent((prev) => (prev + dir + slides.length) % slides.length);
  };

  return (
    <section className="carousel-section" ref={sectionRef}>
      <div className="carousel-track" ref={trackRef}>
        {slides.map((slide) => (
          <div className="carousel-slide" key={slide.title}>
            <img src={slide.image} alt={slide.tag} />
            <div className="slide-overlay" />
            <div className="slide-content">
              <span className="slide-tag">{slide.tag}</span>
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
              <button className="slide-btn" onClick={scrollToContact}>
                Get a Quote
              </button>
            </div>
          </div>
        ))}
      </div>
      <button className="carousel-arrow prev" onClick={() => move(-1)} aria-label="Previous slide">
        ‹
      </button>
      <button className="carousel-arrow next" onClick={() => move(1)} aria-label="Next slide">
        ›
      </button>
      <div className="carousel-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

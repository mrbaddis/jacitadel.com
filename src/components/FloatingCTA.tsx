export default function FloatingCTA() {
  return (
    <div className="floating-cta">
      <button
        onClick={() =>
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        }
      >
        💬 Get a Quote
      </button>
    </div>
  );
}

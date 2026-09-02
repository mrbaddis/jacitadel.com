import type { WhyCard } from '../data/content';

export default function Why({ cards }: { cards: WhyCard[] }) {
  return (
    <section className="why">
      <h2 className="section-title">Why Choose CITADEL?</h2>
      <div className="title-rule" />
      <div className="why-grid">
        {cards.map((card) => (
          <div className="why-card" key={card.title}>
            <div className="icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

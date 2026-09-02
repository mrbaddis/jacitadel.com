import type { ReactNode } from 'react';

const icons: Record<string, ReactNode> = {
  'Property Insurance': (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M8 28L32 10l24 18v24a2 2 0 01-2 2H10a2 2 0 01-2-2V28z" />
      <rect x="24" y="36" width="16" height="18" rx="1" />
    </svg>
  ),
  'Liability Insurance': (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M32 6L10 16v16c0 14 9.5 27 22 30 12.5-3 22-16 22-30V16L32 6z" />
      <path d="M24 32l6 6 12-12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  'Health Insurance': (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5">
      <rect x="12" y="16" width="40" height="36" rx="4" />
      <path d="M32 26v16M24 34h16" strokeLinecap="round" />
    </svg>
  ),
  'Group Personal Accident': (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5">
      <circle cx="20" cy="22" r="6" />
      <circle cx="44" cy="22" r="6" />
      <circle cx="32" cy="16" r="6" />
      <path d="M8 48c0-8 6-12 12-12s12 4 12 4M32 40s6-4 12-4 12 4 12 4" />
    </svg>
  ),
  'Auto Insurance': (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M8 36h48l-4-12a4 4 0 00-3.8-2.7H15.8A4 4 0 0012 24L8 36z" />
      <circle cx="18" cy="40" r="4" />
      <circle cx="46" cy="40" r="4" />
      <path d="M22 36h20" />
    </svg>
  ),
};

interface ServiceCardProps {
  title: string;
  description: string;
}

function ServiceCard({ title, description }: ServiceCardProps) {
  return (
    <div className="service-card">
      <div className="service-icon">{icons[title]}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

interface ServicesProps {
  items: ServiceCardProps[];
}

function ServiceGrid({ items }: ServicesProps) {
  return (
    <>
      {items.map((item) => (
        <ServiceCard key={item.title} {...item} />
      ))}
    </>
  );
}

export default function Services({ items }: { items: ServiceCardProps[] }) {
  return (
    <section className="section services" id="services">
      <h2 className="section-title">Our Services</h2>
      <div className="title-rule" />
      <p className="section-sub">Comprehensive coverage tailored to your needs</p>
      <div className="services-grid">
        <ServiceGrid items={items.slice(0, 3)} />
      </div>
      <div className="services-grid-2">
        <ServiceGrid items={items.slice(3)} />
      </div>
      <div className="services-grid-mobile">
        <ServiceGrid items={items} />
      </div>
    </section>
  );
}

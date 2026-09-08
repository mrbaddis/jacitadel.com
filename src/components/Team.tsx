import { useState } from 'react';
import type { TeamTab } from '../data/content';

export default function Team({ tabs }: { tabs: TeamTab[] }) {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const activeMembers = tabs.find((t) => t.id === activeTab)?.members ?? [];

  return (
    <section className="section contact-section" id="staff">
      <h2 className="section-title">Meet Our Team</h2>
      <div className="title-rule" />

      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="tabs-select">
        <label className="tabs-select-label" htmlFor="teamSelect">
          Select Location
        </label>
        <select
          id="teamSelect"
          className="tabs-select-control"
          value={activeTab}
          onChange={(e) => setActiveTab(e.target.value)}
        >
          {tabs.map((tab) => (
            <option key={tab.id} value={tab.id}>
              {tab.label}
            </option>
          ))}
        </select>
      </div>

      <div className="staff-grid">
        {activeMembers.map((member) => (
          <div className="staff-card" key={member.name}>
            <h4>{member.name}</h4>
            {member.role && <p className="role">{member.role}</p>}
            {member.phone && (
              <div className="staff-contact">
                <div>📞 {member.phone}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

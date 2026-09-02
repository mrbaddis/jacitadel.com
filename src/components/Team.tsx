import { useState } from 'react';
import type { TeamTab } from '../data/content';

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
    </svg>
  );
}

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
            <div className="staff-photo">
              <PersonIcon />
            </div>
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

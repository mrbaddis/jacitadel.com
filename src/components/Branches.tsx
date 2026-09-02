import type { Branch } from '../data/content';

export default function Branches({ branches }: { branches: Branch[] }) {
  return (
    <section className="section branches" id="branches">
      <h2 className="section-title">Our Branches</h2>
      <div className="title-rule" />
      <p className="section-sub">4 convenient locations across Jamaica</p>
      <div className="branch-grid">
        {branches.map((branch) => (
          <div
            key={branch.name}
            className={`branch-card ${branch.isHQ ? 'head-office' : ''}`}
          >
            <span className={`branch-tag ${branch.isHQ ? 'tag-hq' : 'tag-branch'}`}>
              {branch.tag}
            </span>
            <h3>{branch.name}</h3>
            <div className="branch-info">
              {branch.info.map((row) => (
                <div className="branch-info-row" key={row.text}>
                  <span className="lbl">{row.label}</span>
                  <span>{row.text}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

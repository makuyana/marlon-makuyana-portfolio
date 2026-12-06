import { formatRand, type Project } from "../../site";

type Scene = Extract<Project, { preview: "phone" }>["scene"];

export function PhoneBuy({ scene }: { scene: Scene }) {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-screen">
        <div className="buy">
          <div className="buy-head">
            <p className="buy-title">Browse</p>
            <p className="buy-count">{scene.count}</p>
          </div>
          <div className="buy-search">
            <SearchIcon />
            <span>Search</span>
          </div>
          <div className="buy-sort">
            <span className="is-on">Recommended</span>
            <span>Recently listed</span>
          </div>
          <div className="buy-grid">
            {scene.listings.map((item) => (
              <article className="buy-card" key={item.title}>
                <div className={`buy-photo art-${item.art}`}>
                  <Art kind={item.art} />
                </div>
                <div className="buy-tag">
                  <p>{item.category}</p>
                  <p className="buy-price">
                    {formatRand(item.price, item.unit)}
                    <i />
                  </p>
                </div>
                <div className="buy-info">
                  <h4>{item.title}</h4>
                  <p>{item.location}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="buy-tabs">
          <span>Home</span>
          <span className="is-on">Browse</span>
          <span className="sell" aria-hidden="true">
            <i />
          </span>
          <span>Inbox</span>
          <span>You</span>
        </div>
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 18 18" width="16" height="16" aria-hidden="true">
      <circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 12.5 L15 15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

function Art({ kind }: { kind: Scene["listings"][number]["art"] }) {
  if (kind === "grate") {
    return (
      <svg viewBox="0 0 64 40" width="52" height="32" aria-hidden="true">
        <rect x="6" y="8" width="52" height="6" fill="#2c2622" />
        <rect x="10" y="18" width="6" height="16" fill="#9a3412" />
        <rect x="22" y="14" width="7" height="20" fill="#c4622d" />
        <rect x="35" y="16" width="6" height="18" fill="#e0a070" />
        <rect x="46" y="20" width="6" height="14" fill="#9a3412" />
      </svg>
    );
  }
  if (kind === "bicycle") {
    return (
      <svg viewBox="0 0 64 40" width="52" height="32" aria-hidden="true">
        <circle cx="16" cy="26" r="10" fill="none" stroke="#171717" strokeWidth="2" />
        <circle cx="48" cy="26" r="10" fill="none" stroke="#171717" strokeWidth="2" />
        <path d="M16 26 L30 26 L40 12 H50 M30 26 L24 12 H34" fill="none" stroke="#171717" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "repair") {
    return (
      <svg viewBox="0 0 64 40" width="40" height="28" aria-hidden="true">
        <path d="M32 6 C28 16 24 18 24 26 a8 8 0 0 0 16 0 C40 18 36 16 32 6z" fill="#9a3412" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 40" width="36" height="28" aria-hidden="true">
      <path d="M14 8 H34 L42 16 V34 H14 Z" fill="none" stroke="#9a3412" strokeWidth="2" />
      <path d="M34 8 V16 H42" fill="none" stroke="#9a3412" strokeWidth="2" />
    </svg>
  );
}

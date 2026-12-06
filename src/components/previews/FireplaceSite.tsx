import type { Project } from "../../site";

type Scene = Extract<Project, { preview: "fireplace" }>["scene"];

export function FireplaceSite({ scene }: { scene: Scene }) {
  return (
    <div className="browser" aria-hidden="true">
      <div className="browser-bar">
        <span>felonzo</span>
      </div>
      <div className="fp">
        <div className="fp-copy">
          <p className="fp-place">{scene.place}</p>
          <p className="fp-name">{scene.name}</p>
          <p className="fp-line">{scene.line}</p>
        </div>
        <Elevation />
      </div>
    </div>
  );
}

function Elevation() {
  return (
    <svg className="elevation" viewBox="0 0 320 260" aria-hidden="true">
      <rect width="320" height="220" fill="#f3eee6" />
      <rect y="220" width="320" height="40" fill="#e4d9cc" />
      <rect x="28" y="206" width="264" height="18" fill="#4a4038" />
      <rect x="28" y="214" width="264" height="1" fill="rgba(247,244,238,0.35)" />
      <rect x="78" y="36" width="164" height="170" fill="#d7cbbd" />
      <rect x="78" y="52" width="164" height="8" fill="#cfc2b2" />
      <rect x="78" y="76" width="164" height="8" fill="#cfc2b2" />
      <rect x="78" y="100" width="164" height="8" fill="#cfc2b2" />
      <rect x="102" y="78" width="116" height="128" fill="#2a231f" />
      <rect x="114" y="92" width="92" height="114" fill="#1a1614" />
      <rect x="118" y="168" width="16" height="28" fill="#6a3a28" />
      <rect x="138" y="154" width="20" height="42" fill="#9a3412" />
      <rect x="162" y="148" width="18" height="48" fill="#c4622d" />
      <rect x="184" y="160" width="16" height="36" fill="#e0a070" />
      <path d="M118 196 H204" stroke="#5c5148" strokeWidth="2" />
      <path d="M122 202 H200" stroke="#5c5148" strokeWidth="1" />
      <rect x="58" y="64" width="204" height="16" fill="#2c2622" />
      <rect x="58" y="64" width="204" height="1" fill="#6a5c52" />
      <rect x="148" y="16" width="24" height="22" fill="#d7cbbd" />
      <rect x="154" y="8" width="12" height="16" fill="#4a4038" />
    </svg>
  );
}

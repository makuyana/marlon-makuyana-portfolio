import type { Project } from "../../site";

type Scene = Extract<Project, { preview: "whatsapp" }>["scene"];

export function WhatsAppStock({ scene }: { scene: Scene }) {
  return (
    <div className="stock" aria-hidden="true">
      <ol className="agents">
        {scene.agents.map((agent) => (
          <li key={agent} className={agent === scene.active ? "is-on" : undefined}>
            {agent}
          </li>
        ))}
      </ol>
      <div className="phone wa-phone">
        <div className="phone-screen wa-screen">
          <header className="wa-head">
            <p>{scene.title}</p>
            <span>WhatsApp</span>
          </header>
          <div className="wa-thread">
            {scene.messages.map((message) => (
              <div
                key={`${message.side}-${message.text}`}
                className={message.side === "shop" ? "bubble mine" : "bubble"}
              >
                {message.agent ? <span>{message.agent}</span> : null}
                <p>{message.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

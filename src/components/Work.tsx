import type { CSSProperties } from "react";
import { projects, type Project } from "../site";
import { Mark } from "./Mark";
import { scrollToHash } from "../motion";
import { Classroom } from "./previews/Classroom";
import { FireplaceSite } from "./previews/FireplaceSite";
import { PhoneBuy } from "./previews/PhoneBuy";
import { WhatsAppStock } from "./previews/WhatsAppStock";

function Preview({ project }: { project: Project }) {
  if (project.preview === "fireplace") return <FireplaceSite scene={project.scene} />;
  if (project.preview === "phone") return <PhoneBuy scene={project.scene} />;
  if (project.preview === "whatsapp") return <WhatsAppStock scene={project.scene} />;
  return <Classroom scene={project.scene} />;
}

export function HueRail() {
  return (
    <nav className="hue-rail" aria-label="Projects">
      {projects.map((project) => (
        <a
          key={project.id}
          href={`#${project.id}`}
          data-hue={project.id}
          aria-label={project.name}
          onClick={(event) => {
            event.preventDefault();
            scrollToHash(`#${project.id}`);
          }}
        >
          <i style={{ background: project.color }} />
        </a>
      ))}
    </nav>
  );
}

export function Work() {
  return (
    <>
      <section className="section" id="work" aria-labelledby="work-title" tabIndex={-1}>
        <div className="wrap">
          <div className="section-head" data-reveal>
            <p className="section-label">
              <Mark />
              <span>Work</span>
            </p>
            <h2 id="work-title">Four builds</h2>
            <p className="section-intro">
              A fireplace business, a marketplace, a shop assistant and a student community
            </p>
          </div>
        </div>
      </section>
      {projects.map((project, index) => (
        <article
          className="band"
          id={project.id}
          key={project.id}
          tabIndex={-1}
          style={{ "--band": project.color, "--band-ink": project.ink } as CSSProperties}
        >
          <div className={index % 2 === 1 ? "wrap project is-flip" : "wrap project"} data-reveal>
            <div className="project-copy">
              <p className="index">{String(index + 1).padStart(2, "0")}</p>
              <h3>{project.name}</h3>
              <p className="kind">{project.kind}</p>
              <p className="body">{project.body}</p>
              <p className="stack">{project.stack}</p>
              {project.href ? (
                <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
                  {project.linkLabel}
                </a>
              ) : null}
            </div>
            <div className={project.preview === "phone" || project.preview === "whatsapp" ? "stage" : "stage stage-wide"}>
              <Preview project={project} />
              <p className="caption">{project.caption}</p>
            </div>
          </div>
        </article>
      ))}
    </>
  );
}

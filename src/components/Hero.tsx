import { projects, site } from "../site";
import { scrollToHash } from "../motion";
import { Hearth } from "./Hearth";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title" className="hero-in d1">
          {site.headline}
        </h1>
        <p className="lede hero-in d2">{site.intro}</p>
        <div className="actions hero-in d3">
          <a
            className="btn"
            href="#work"
            onClick={(event) => {
              event.preventDefault();
              scrollToHash("#work");
            }}
          >
            See the work
          </a>
          <a className="btn-quiet" href={site.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <ul className="swatches hero-in d3">
          {projects.map((project) => (
            <li key={project.id}>
              <a
                href={`#${project.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToHash(`#${project.id}`);
                }}
              >
                <i style={{ background: project.color }} />
                {project.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <figure className="hero-visual hero-in d4">
        <Hearth />
        <figcaption>Four colours in one grate. The bars follow the pointer</figcaption>
      </figure>
    </section>
  );
}

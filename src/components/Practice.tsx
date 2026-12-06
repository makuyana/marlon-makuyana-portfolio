import { palette, site } from "../site";
import { Mark } from "./Mark";

export function Practice() {
  return (
    <section className="section" id="practice" aria-labelledby="practice-title" tabIndex={-1}>
      <div className="wrap practice-grid">
        <div data-reveal>
          <p className="section-label">
            <Mark />
            <span>Practice</span>
          </p>
          <h2 id="practice-title">Tools behind the projects</h2>
          {site.about.map((paragraph) => (
            <p className="body about" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
        <dl className="skills" data-reveal>
          {site.skills.map((skill, index) => (
            <div className="skill" key={skill.name}>
              <dt>
                <span
                  className="tick"
                  style={{
                    background: [palette.fire, palette.market, palette.signal, palette.study][
                      index % 4
                    ],
                  }}
                />
                {skill.name}
              </dt>
              <dd>{skill.where}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import { site } from "../site";
import { Clock } from "./Clock";
import { Mark } from "./Mark";

export function Contact() {
  const whatsapp = site.whatsapp.replace(/\D/g, "");

  return (
    <section className="section" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="wrap contact-grid">
        <div data-reveal>
          <p className="section-label">
            <Mark />
            <span>Contact</span>
          </p>
          <h2 id="contact-title">Johannesburg</h2>
          <p className="body about">
            {site.name} is in {site.location}. The clock is {site.timezoneLabel}.
          </p>
          <dl className="contact-list">
            <div className="contact-row">
              <dt>Place</dt>
              <dd>{site.location}</dd>
            </div>
            <div className="contact-row">
              <dt>Time</dt>
              <dd>
                <Clock />
              </dd>
            </div>
            <ContactLink label="Email" href={site.email ? `mailto:${site.email}` : ""} value={site.email} hint="Add an email in src/site.ts" />
            <ContactLink label="LinkedIn" href={site.linkedin} value={site.linkedin ? "LinkedIn" : ""} hint="Add a profile URL in src/site.ts" />
            <ContactLink
              label="WhatsApp"
              href={whatsapp ? `https://wa.me/${whatsapp}` : ""}
              value={whatsapp ? `+${whatsapp}` : ""}
              hint="Add a number in src/site.ts"
            />
            <ContactLink label="GitHub" href={site.github} value="github.com/makuyana" hint="" />
          </dl>
        </div>
        <figure className="portrait" data-reveal>
          {site.photo ? (
            <img src={site.photo} alt={site.name} width={560} height={700} />
          ) : (
            <div className="portrait-slot">
              <p>Portrait</p>
              <p>Set photo in src/site.ts. Put the file in public/, then use a path like /portrait.jpg.</p>
            </div>
          )}
        </figure>
      </div>
    </section>
  );
}

function ContactLink({
  label,
  href,
  value,
  hint,
}: {
  label: string;
  href: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="contact-row">
      <dt>{label}</dt>
      <dd>
        {href && value ? (
          <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
            {value}
          </a>
        ) : (
          <span className="hint">{hint}</span>
        )}
      </dd>
    </div>
  );
}

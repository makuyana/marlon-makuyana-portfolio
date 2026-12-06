import { site } from "../site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>
          {site.name}
          <span aria-hidden="true"> · </span>
          <span>{site.location}</span>
        </p>
        <a href={site.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </footer>
  );
}

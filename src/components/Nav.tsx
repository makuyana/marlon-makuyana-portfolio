import { useEffect, useId, useState, type MouseEvent } from "react";
import { site } from "../site";
import { scrollToHash } from "../motion";
import { Mark } from "./Mark";

const links = [
  { id: "work", label: "Work" },
  { id: "practice", label: "Practice" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  function go(event: MouseEvent<HTMLAnchorElement>, hash: string) {
    event.preventDefault();
    setOpen(false);
    scrollToHash(hash);
  }

  return (
    <header className="nav" id="top">
      <div className="wrap nav-inner">
        <a className="brand" href="#top" onClick={(event) => go(event, "#top")}>
          <Mark />
          <span>{site.shortName}</span>
        </a>
        <nav className="nav-links" aria-label="Page">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              data-nav={link.id}
              onClick={(event) => go(event, `#${link.id}`)}
            >
              {link.label}
            </a>
          ))}
          <a className="nav-github" href={site.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div
        id={menuId}
        className={open ? "menu open" : "menu"}
        inert={open ? undefined : true}
        aria-hidden={open ? undefined : true}
      >
        <div className="wrap menu-links">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              data-nav={link.id}
              onClick={(event) => go(event, `#${link.id}`)}
            >
              {link.label}
            </a>
          ))}
          <a href={site.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";

import { Icon } from "../icons";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  }
  catch {
    // The current page still works when storage is disabled.
  }
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape")
          setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <Image alt="" src="/icon.svg" width={34} height={34} />
          <span>
            thebeet
            <span>.dev</span>
          </span>
        </a>
        <button
          className="burger"
          type="button"
          aria-label="Navigation menu"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {["Projects", "Experience", "About"].map(label => (
            <a
              onClick={() => setOpen(false)}
              key={label}
              href={`#${label.toLowerCase()}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="theme"
          aria-label="Toggle light and dark theme"
          onClick={toggleTheme}
        >
          <Icon name="sun" />
          <Icon name="moon" />
        </button>
        <a
          className="contact-link"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Get in touch
          <Icon name="arrow" />
        </a>
      </div>
    </header>
  );
}

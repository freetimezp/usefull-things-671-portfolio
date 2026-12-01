"use client";

import { useEffect, useState, type CSSProperties } from "react";

const icon = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

// Two icons in a small pill at the top centre: home and work. A white pill glides to the section you are in, and each
// icon names itself on hover.
export function Nav() {
  const [atWork, setAtWork] = useState(false);

  useEffect(() => {
    const work = document.getElementById("work");
    if (!work) return;
    const observer = new IntersectionObserver(
      ([entry]) => setAtWork(entry.isIntersecting),
      { rootMargin: "-40% 0px -40% 0px" },
    );
    observer.observe(work);
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="nav" aria-label="Main" style={{ "--at": atWork ? 1 : 0 } as CSSProperties}>
      <span aria-hidden="true" className="nav-pill" />
      <a href="#top" aria-label="Home" className={`nav-icon ${atWork ? "" : "is-active"}`}>
        <svg {...icon} aria-hidden="true">
          <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" />
        </svg>
        <span aria-hidden="true" className="nav-label">
          Home
        </span>
      </a>
      <a href="#work" aria-label="Work" className={`nav-icon ${atWork ? "is-active" : ""}`}>
        <svg {...icon} aria-hidden="true">
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
        </svg>
        <span aria-hidden="true" className="nav-label">
          Work
        </span>
      </a>
    </nav>
  );
}

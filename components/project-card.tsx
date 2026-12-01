"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import type { Project } from "@/lib/site";

// A soft tinted panel with the project floating inside it as a small window. On hover the window lifts, plays
// and leans a few degrees toward the pointer.
export function ProjectCard({ project }: { project: Project }) {
  const card = useRef<HTMLAnchorElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  const play = () => {
    const clip = video.current;
    if (!clip) return;
    clip.currentTime = 0;
    clip.play().catch(() => {});
  };

  const stop = () => video.current?.pause();

  const lean = (event: PointerEvent<HTMLAnchorElement>) => {
    const node = card.current;
    if (!node || event.pointerType !== "mouse") return;
    const panel = node.firstElementChild?.getBoundingClientRect();
    if (!panel) return;
    node.style.setProperty("--px", (((event.clientX - panel.left) / panel.width) * 2 - 1).toFixed(3));
    node.style.setProperty("--py", (((event.clientY - panel.top) / panel.height) * 2 - 1).toFixed(3));
  };

  const leave = () => {
    stop();
    card.current?.style.setProperty("--px", "0");
    card.current?.style.setProperty("--py", "0");
  };

  // Phones have no hover, so a card plays while it is in view
  useEffect(() => {
    const node = card.current;
    if (!node || !window.matchMedia("(hover: none)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const clip = video.current;
        if (!clip) return;
        if (entry.isIntersecting) clip.play().catch(() => {});
        else clip.pause();
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      ref={card}
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className="card reveal"
      onPointerEnter={play}
      onPointerMove={lean}
      onPointerLeave={leave}
      onFocus={play}
      onBlur={stop}
    >
      <div className="card-panel" style={{ background: project.tint }}>
        <div className="card-window">
          <img src={project.image} alt={project.line} loading="lazy" />
          <video ref={video} src={project.video} poster={project.image} muted loop playsInline preload="none" aria-hidden="true" />
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3 text-[13px]">
        <span className="text-strong font-medium">
          {project.title}
          <svg className="card-arrow" width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2.5 7.5 7.5 2.5M3.5 2.5h4v4" />
          </svg>
        </span>
        <span>{project.kind}</span>
      </div>
    </a>
  );
}

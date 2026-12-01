"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/lib/site";

// The email: hover it and a little 3D envelope floats up. Click it to copy: the envelope flies off like it was sent,
// and the address itself blurs into "Copied" (same ink), holds, then blurs back into the address. The box glides
// between the two widths, so the full stop after it moves with it instead of jumping. While "Copied" shows, clicks
// do nothing: the next copy waits until the address is back.
export function CopyEmail({ onHover }: { onHover?: (on: boolean) => void }) {
  const [copies, setCopies] = useState(0);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [open, setOpen] = useState(false);
  const [widths, setWidths] = useState<{ addr: number; done: number } | null>(null);
  const addrRef = useRef<HTMLSpanElement>(null);
  const doneRef = useRef<HTMLSpanElement>(null);

  // Both widths are measured once the font is in (and again on resize), so the glide lands exactly on each word
  useLayoutEffect(() => {
    const measure = () => {
      const addr = addrRef.current?.offsetWidth ?? 0;
      const done = doneRef.current?.offsetWidth ?? 0;
      if (addr && done) setWidths({ addr, done });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // A sent envelope stays gone until the pointer leaves, then the next hover brings a fresh one
  const show = (on: boolean) => {
    setOpen(on);
    if (!on) setSent(false);
    onHover?.(on);
  };

  // Copied stays true until the morph ends, so a click while "Copied" shows is ignored
  const copy = async () => {
    if (copied) return;
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      window.location.href = `mailto:${site.email}`;
      return;
    }
    setCopied(true);
    setSent(true);
    setCopies((n) => n + 1);
  };

  const vars = widths ? ({ "--w-addr": `${widths.addr}px`, "--w-done": `${widths.done}px` } as CSSProperties) : undefined;

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={copy}
        onPointerEnter={() => show(true)}
        onPointerLeave={() => show(false)}
        onFocus={() => show(true)}
        onBlur={() => show(false)}
        className={`hover-word ${open ? "is-active" : ""}`}
        aria-label={`Copy ${site.email}`}
      >
        {/* A new key on every copy plays the morph again, and its end lets the next click copy */}
        <span key={copies} className={`copy-morph ${copies ? "is-copied" : ""}`} style={vars} onAnimationEnd={() => setCopied(false)}>
          <span ref={addrRef} className="copy-addr">
            {site.email}
          </span>
          <span ref={doneRef} className="copy-done" aria-hidden="true">
            Copied
          </span>
        </span>
      </button>
      <span aria-hidden="true" className={`envelope ${open && !sent ? "envelope-open" : ""} ${sent ? "envelope-sent" : ""}`}>
        <img src={site.mail} alt="" />
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </span>
  );
}

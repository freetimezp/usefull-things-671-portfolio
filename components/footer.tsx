import { site } from "@/lib/site";
import { TimeFlip } from "@/components/time-flip";

export function Footer() {
  return (
    <footer className="column mt-32 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-line pt-5 pb-16 text-[13px]">
      <span className="text-strong">{site.name}</span>
      {site.links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="underline-link">
          {link.label}
        </a>
      ))}
      <span className="ml-auto font-mono text-[11px] text-faint">
        <TimeFlip />
      </span>
    </footer>
  );
}

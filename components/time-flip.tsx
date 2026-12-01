"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/lib/site";

const cityTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
const localTime = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
const cityShort = new Intl.DateTimeFormat("en-GB", { timeZone: site.timeZone, hour: "2-digit", minute: "2-digit" });
const localShort = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });
const stamp = (timeZone?: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const cityStamp = stamp(site.timeZone);
const localStamp = stamp();

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
}

// Minutes the visitor's clock is ahead of the city's: the same instant written in both time zones, then compared
function minutesAhead(now: number) {
  const read = (format: Intl.DateTimeFormat) => {
    const part = Object.fromEntries(format.formatToParts(now).map((p) => [p.type, p.value]));
    return Date.UTC(Number(part.year), Number(part.month) - 1, Number(part.day), Number(part.hour), Number(part.minute));
  };
  return Math.round((read(localStamp) - read(cityStamp)) / 60000);
}

function describe(minutes: number) {
  if (minutes === 0) return "same time as you";
  const size = Math.abs(minutes);
  const hours = Math.floor(size / 60);
  const rest = size % 60;
  const amount = [hours ? `${hours}h` : "", rest ? `${rest}m` : ""].filter(Boolean).join(" ");
  return minutes > 0 ? `you're ${amount} ahead` : `you're ${amount} behind`;
}

function snapshot() {
  const now = Date.now();
  return `${cityTime.format(now)}|${localTime.format(now)}|${describe(minutesAhead(now))}|${cityShort.format(now)}|${localShort.format(now)}`;
}

// The city's clock in the footer. Hover it and it rolls over to the visitor's own time and how far apart the two are.
export function TimeFlip() {
  const value = useSyncExternalStore(subscribe, snapshot, () => "");
  const [city, local, gap, cityMinutes, localMinutes] = value ? value.split("|") : ["", "", "", "", ""];

  return (
    <span
      className="time-flip"
      role="group"
      tabIndex={0}
      aria-label={value ? `${site.city} ${cityMinutes}, your time ${localMinutes}, ${gap}` : site.city}
    >
      <span className="time-flip-roll" aria-hidden="true">
        <span>
          {site.city} <span className="tabular-nums">{city}</span>
        </span>
        <span>
          You <span className="tabular-nums">{local}</span> · {gap}
        </span>
      </span>
    </span>
  );
}

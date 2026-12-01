"use client";

import dynamic from "next/dynamic";
import { rack } from "@/lib/site";
import type { ClothesRackItem } from "@/components/dimaac/clothes-rack";

const ClothesRack = dynamic(
  () => import("@/components/dimaac/clothes-rack")
    .then((m) => m.ClothesRack),
  { ssr: false },
);

const textures = {
  jerseyNormal: "/rack/textures/jersey-normal.webp",
  jerseyRoughness: "/rack/textures/jersey-roughness.webp",
  fleeceNormal: "/rack/textures/fleece-normal.webp",
  fleeceRoughness: "/rack/textures/fleece-roughness.webp",
  heatherGrain: "/rack/textures/heather-grain.webp",
  studio: "/rack/textures/studio-small-09.hdr",
};

const items: ClothesRackItem[] = rack.map((tee) => ({
  name: tee.name,
  kind: tee.kind,
  colour: tee.colour,
  print: { kind: "photo", src: tee.print },
}));

export function Rack() {
  return (
    <ClothesRack
      items={items}
      textures={textures}
      breeze={0.25}
      size={0.56}
      gap={14}
      activeScale={1.08}
      showAction={false}
      className="h-full w-full"
    />
  );
}

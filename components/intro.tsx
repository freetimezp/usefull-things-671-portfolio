"use client";

import { useCallback, useState } from "react";
import { site } from "@/lib/site";
import { CopyEmail } from "@/components/copy-email";
import { PostcardWord } from "@/components/dimaac/postcard-word";
import { ResizableText } from "@/components/dimaac/resizable-text";

type Tip = "name" | "city" | "mail" | null;

// The intro. The name opens a stack of photos of Leo and the city a stack of postcards (both DiMaac Postcard Words:
// hover to open, click to pop the next one), the role is a text layer you can resize, and the email copies itself.
// While one of them is open the rest of the sentence steps back.
export function Intro() {
  const [tip, setTip] = useState<Tip>(null);
  const onName = useCallback((open: boolean) => setTip((now) => (open ? "name" : now === "name" ? null : now)), []);
  const onCity = useCallback((open: boolean) => setTip((now) => (open ? "city" : now === "city" ? null : now)), []);

  return (
    <section className={`intro ${tip ? "is-dim" : ""}`}>
      <p>Hey,</p>
      <p>
        I&apos;m{" "}
        <PostcardWord
          photos={site.portraits}
          ratio={1}
          width={104}
          onOpenChange={onName}
          className={tip === "name" ? "is-active" : ""}
        >
          {site.firstName}
        </PostcardWord>
        , a <ResizableText>{site.role}</ResizableText> based in{" "}
        <PostcardWord
          photos={site.cityPhotos}
          ratio={1.5}
          width={156}
          onOpenChange={onCity}
          className={tip === "city" ? "is-active" : ""}
        >
          {site.city}
        </PostcardWord>
        .
      </p>
      <p>I care about how a button feels when you press it and how a page settles when it loads.</p>
      <p>
        Say hi at <CopyEmail onHover={(on) => setTip(on ? "mail" : null)} />.
      </p>
    </section>
  );
}

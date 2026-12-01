import { Nav } from "@/components/nav";
import { Rack } from "@/components/rack";
import { Intro } from "@/components/intro";
import { Work } from "@/components/work";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section className="hero enter">
          <Rack />
        </section>
        <Intro />
        <Work />
      </main>
      <Footer />
    </>
  );
}

import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Practice } from "./components/Practice";
import { Seo } from "./components/Seo";
import { HueRail, Work } from "./components/Work";
import { useMotion } from "./motion";

export function App() {
  useMotion();

  return (
    <>
      <Seo />
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Nav />
      <HueRail />
      <main id="content">
        <Hero />
        <Work />
        <Practice />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

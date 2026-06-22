import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Marquee } from "../components/ui/Marquee";
import { Stats } from "../components/Stats";
import { Services } from "../components/Services";
import { Warehouses } from "../components/Warehouses";
import { Banner } from "../components/Banner";
import { Process } from "../components/Process";
import { Calculator } from "../components/Calculator";
import { Faq } from "../components/Faq";

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Marquee />
      <Stats />
      <Services />
      <Warehouses />
      <Banner />
      <Process />
      <Calculator />
      <Faq />
    </>
  );
}

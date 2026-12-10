import { BrewProvider } from "@/lib/store";
import Nav from "@/components/Nav";
import BeanHero from "@/components/hero/BeanHero";
import BrewHero from "@/components/hero/BrewHero";
import CupFinale from "@/components/CupFinale";
import Discover from "@/components/discover/Discover";
import Footer from "@/components/Footer";
import Reveals from "@/components/Reveals";

export default function Home() {
  return (
    <BrewProvider>
      <Nav />
      <main>
        <BeanHero />
        <BrewHero />
        <CupFinale />
        <Discover />
      </main>
      <Footer />
      <Reveals />
    </BrewProvider>
  );
}

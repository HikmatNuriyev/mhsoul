import { LangProvider } from "@/components/LangProvider";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Catalog from "@/components/Catalog";
import Sale from "@/components/Sale";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <Services />
        <Catalog />
        <Sale />
        <Visit />
      </main>
      <Footer />
    </LangProvider>
  );
}

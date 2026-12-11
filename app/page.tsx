import Image from "next/image";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Video from "@/components/Video";
import Contact from "@/components/Contact";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <section id="inicio">
        <Hero />
        <About />
        <Video />
        <Gallery />
        <Services />
        <Contact />
        <Footer />
      </section>
    </main>
  );
}

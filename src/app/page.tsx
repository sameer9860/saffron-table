import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import Story from "@/components/Story";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar></Navbar>
      <Hero />
      <Story></Story>
      <Menu></Menu>
      <Gallery></Gallery>
      <Contact></Contact>
      <Footer />
    </main>
  );
}

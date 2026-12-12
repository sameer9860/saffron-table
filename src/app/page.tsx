import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import Story from "@/components/Story";
const whatsapp =
  "https://wa.me/9779860586914?text=" +
  encodeURIComponent("Namaste! I want to reserve a table.");

export default function Home() {
  return (
    <main>
      <Navbar></Navbar>

      <section className="flex min-h-[85svh] flex-col justify-between bg-espresso px-6 py-8 text-cream md:px-16">
        <div className="max-w-2xl py-16">
          <h1 className="font-display text-4xl font-extrabold leading-tight md:text-6xl">
            Dinner worth staying for
          </h1>
          <p lang="ne" className="mt-4 text-xl text-gold">
            स्वादिलो खाना, आफ्नोपनको साथ
          </p>
          <p className="mt-4 max-w-md text-lg">
            Nepali favourites and modern plates, served warm.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={whatsapp}
              className="rounded-full bg-gold px-6 py-3 font-semibold text-espresso"
              target="_blank"
              rel="noopener noreferrer"
            >
              Reserve on WhatsApp
            </a>
            <a
              href="#menu"
              className="rounded-full border border-cream px-6 py-3"
            >
              See the menu
            </a>
          </div>
        </div>

        <p>Open daily, 10 am to 9 pm</p>
      </section>
      
      <Story></Story>
      <Menu></Menu>
      <Gallery></Gallery>
      <Contact></Contact>
      <footer className="bg-espresso px-6 py-8 text-center text-cream">
        Demo website. The Saffron Table is a fictional restaurant.
      </footer>
    </main>
  );
}

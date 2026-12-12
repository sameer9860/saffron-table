"use client";
import { useState } from "react";

const links = ["story", "menu", "gallery", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 bg-espresso text-cream">
      <nav className="flex flex-wrap items-center justify-between px-6 py-4 md:px-16">
        <a href="#" className="font-display text-xl text-gold">The Saffron Table</a>
        <button className="md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <ul className={`${open ? "block" : "hidden"} w-full md:flex md:w-auto md:gap-6`}>
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link}`} onClick={() => setOpen(false)} className="block py-2 capitalize">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
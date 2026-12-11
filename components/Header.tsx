
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Galeria", href: "#galeria" },
  { label: "Serviços", href: "#servicos" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-cream/95 backdrop-blur-md border-b border-brown/10">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">

        {/* LOGO */}
        <Link href="#inicio" className="flex flex-col">
          <span className="font-heading text-3xl leading-none text-brown">
            Alessandra Mota.
          </span>

          <span className="mt-1 text-[9px] tracking-[0.25em] text-rose">
            FASHION PORTFOLIO
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-widest text-brown/80 transition-colors hover:text-rose"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="#contato"
            className="rounded-full bg-brown px-6 py-3 text-xs uppercase tracking-widest text-white transition-all hover:bg-rose"
          >
            Contato
          </Link>
        </nav>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-brown/20 text-brown md:hidden"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <nav className="border-t border-brown/10 bg-cream px-6 py-6 md:hidden">
          <div className="flex flex-col gap-6">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-heading text-2xl text-brown"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="#contato"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-brown px-6 py-3 text-center text-sm text-white"
            >
              Entre em contato
            </Link>
          </div>
        </nav>
      )}
    </header>
    
  );
  
}

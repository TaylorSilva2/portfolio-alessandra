
import { MessageCircle, ArrowUpRight, MapPin } from "lucide-react";
import { FaInstagram } from "react-icons/fa6";

// Preencha quando receber os contatos da cliente.
const WHATSAPP_NUMBER = "+12 99641-8347";
const INSTAGRAM_URL = "https://www.instagram.com/lelee_mota/";

export default function Contact() {
  const whatsappLink = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(
        "Olá, Alessandra! Gostaria de conversar sobre uma parceria com minha loja."
      )}`
    : null;

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-pink px-6 py-28 lg:py-36"
    >
      {/* DETALHES DECORATIVOS */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full border border-brown/10" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-brown/10" />

      <div className="relative mx-auto max-w-4xl text-center">

        <span className="text-[10px] uppercase tracking-[0.35em] text-rose">
          Vamos trabalhar juntas?
        </span>

        <h2 className="mt-6 font-heading text-5xl leading-tight text-brown md:text-7xl">
          Vamos fazer uma
          <span className="block italic text-rose">
            parceria?
          </span>
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-brown/70 md:text-base">
          Será um prazer conhecer sua loja e conversar
          sobre uma colaboração. Vamos criar conteúdos
          que valorizem sua marca e suas coleções.
        </p>

        {/* LOCALIZAÇÃO */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs tracking-wide text-brown/70">
          <MapPin size={15} className="text-rose" />
          Caçapava - SP e região
        </div>

        {/* BOTÕES */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

          {whatsappLink && (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-brown px-8 py-4 text-xs uppercase tracking-widest text-white transition-all duration-300 hover:bg-rose sm:w-auto"
            >
              <MessageCircle size={17} />
              Conversar pelo WhatsApp
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          )}

          {INSTAGRAM_URL && (
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-3 rounded-full border border-brown/30 px-8 py-4 text-xs uppercase tracking-widest text-brown transition-colors hover:bg-cream sm:w-auto"
            >
              <FaInstagram size={17} />
              Instagram
            </a>
          )}

        </div>

        {!whatsappLink && !INSTAGRAM_URL && (
          <p className="mt-8 text-xs text-brown/50">
            Canais de contato em breve.
          </p>
        )}

        <div className="mx-auto mt-20 h-px max-w-xs bg-brown/15" />

        <p className="mt-8 font-heading text-2xl italic text-brown">
          Alessandra Mota.
        </p>

        <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-rose">
          Fashion Portfolio
        </p>

      </div>
    </section>
  );
}

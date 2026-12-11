import { ArrowUp, MapPin } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import Link from "next/link";


const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre mim", href: "#sobre" },
  { label: "Galeria", href: "#galeria" },
  { label: "Serviços", href: "#servicos" },
  { label: "Contato", href: "#contato" },
];

// Preencher quando receber o Instagram da cliente.
const INSTAGRAM_URL = "";

export default function Footer() {
  return (
    <footer className="bg-pink px-6 pb-8 pt-16 lg:px-12">

      <div className="mx-auto max-w-7xl">

        {/* PARTE SUPERIOR */}
        <div className="flex flex-col justify-between gap-10 md:flex-row">

          {/* IDENTIDADE */}
          <div className="max-w-sm">
            <Link href="#inicio" className="inline-block">
              <h2 className="font-heading text-4xl text-brown">
                Alessandra Mota.
              </h2>

              <span className="mt-1 block text-[9px] tracking-[0.3em] text-rose">
                FASHION PORTFOLIO
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-brown/65">
              Moda, estilo e autenticidade em cada detalhe.
              Apresentando looks e inspirando novas ideias.
            </p>
          </div>

          {/* NAVEGAÇÃO */}
          <div>
            <h3 className="mb-5 text-[10px] uppercase tracking-[0.25em] text-rose">
              Navegação
            </h3>

            <nav className="flex flex-col gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-sm text-brown/75 transition-colors hover:text-rose"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* CONTATO */}
          <div>
            <h3 className="mb-5 text-[10px] uppercase tracking-[0.25em] text-rose">
              Vamos conversar?
            </h3>

            <div className="flex flex-col gap-4">

              <div className="flex items-center gap-3 text-sm text-brown/75">
                <MapPin size={17} className="text-rose" />
                Caçapava - SP e região
              </div>

              {INSTAGRAM_URL && (
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-brown/75 transition-colors hover:text-rose"
                >
                  <FaInstagram size={17} className="text-rose" />
                  Instagram
                </a>
              )}

            </div>
          </div>

        </div>

        {/* DIVISÓRIA */}
        <div className="my-12 h-px bg-brown/15" />

        {/* PARTE INFERIOR */}
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">

          <p className="text-center text-[10px] tracking-wide text-brown/55">
            © 2026 Alessandra Mota. Todos os direitos reservados.
          </p>

          <Link
            href="#inicio"
            className="group flex items-center gap-2 text-[10px] uppercase tracking-widest text-brown/70 transition-colors hover:text-rose"
          >
            Voltar ao topo

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-brown/20 transition-all group-hover:-translate-y-1 group-hover:bg-cream">
              <ArrowUp size={14} />
            </span>
          </Link>

        </div>

      </div>

    </footer>
  );
}

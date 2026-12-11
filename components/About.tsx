
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import Reveal from "@/components/animations/Reveal";

export default function About() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-cream py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2 lg:gap-24 lg:px-12">

        {/* FOTOGRAFIA */}
        <Reveal
          direction="right"
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -bottom-5 -left-5 h-2/3 w-2/3 rounded-bl-[100px] bg-pink sm:-bottom-7 sm:-left-7" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[48%] bg-pink">
            <Image
              src="/images/hero/alessandra-main.jpg"
              alt="Alessandra Mota - Modelo de provador"
              fill
              sizes="(max-width: 768px) 90vw, 45vw"
              className="object-cover object-center transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="absolute -right-3 top-12 rounded-full border border-white/80 bg-cream/90 px-5 py-3 backdrop-blur-sm sm:-right-8">
            <span className="font-heading text-lg italic text-brown">
              Estilo & autenticidade
            </span>
          </div>
        </Reveal>

        {/* CONTEÚDO */}
        <div className="flex flex-col items-start">

          <Reveal direction="left" delay={0.1}>
            <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-rose">
              Conheça um pouco sobre mim
            </span>
          </Reveal>

          <Reveal direction="left" delay={0.2}>
            <h2 className="mt-6 font-heading text-4xl leading-tight text-brown sm:text-5xl lg:text-6xl">
              Mais do que mostrar roupas,
              <span className="block italic text-rose">
                transmitir estilo.
              </span>
            </h2>
          </Reveal>

          <Reveal direction="left" delay={0.3}>
            <p className="mt-7 max-w-lg text-sm leading-8 text-brown/70 sm:text-base">
              Sou Alessandra Mota e quero construir parcerias com
              lojas e boutiques, apresentando peças e combinações
              de looks de forma natural, cuidadosa e criativa.
            </p>
          </Reveal>

          <Reveal direction="left" delay={0.4}>
            <p className="mt-4 max-w-lg text-sm leading-8 text-brown/70 sm:text-base">
              Meu objetivo é ajudar o público a visualizar como
              as peças vestem e inspirar novas ideias de estilo,
              valorizando cada detalhe das produções.
            </p>
          </Reveal>

          <Reveal direction="left" delay={0.5}>
            <div className="mt-8 flex items-center gap-3 text-brown/60">
              <MapPin size={17} className="text-rose" />
              <span className="text-xs uppercase tracking-widest">
                Caçapava - SP e região
              </span>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.6}>
            <Link
              href="#galeria"
              className="group mt-9 inline-flex items-center gap-3 border-b border-brown/30 pb-2 text-xs uppercase tracking-widest text-brown transition-colors hover:border-rose hover:text-rose"
            >
              Conheça meu trabalho

              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>

        </div>
      </div>
    </section>
  );
}

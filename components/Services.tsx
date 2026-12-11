
"use client";

import {
  Shirt,
  Camera,
  Smartphone,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import { motion } from "framer-motion";
import Reveal from "@/components/animations/Reveal";

const services = [
  {
    number: "01",
    title: "Provadores de roupas",
    description:
      "Apresentação de peças e combinações de looks, mostrando como as roupas vestem no corpo.",
    icon: Shirt,
  },
  {
    number: "02",
    title: "Fotos e vídeos",
    description:
      "Produção de conteúdos visuais utilizando as peças da loja de forma natural e criativa.",
    icon: Camera,
  },
  {
    number: "03",
    title: "Stories e Reels",
    description:
      "Conteúdos para redes sociais que aproximam o público dos produtos e das novidades.",
    icon: Smartphone,
  },
  {
    number: "04",
    title: "Novidades e coleções",
    description:
      "Divulgação de lançamentos, coleções e tendências para apresentar o que há de novo.",
    icon: Sparkles,
  },
];

export default function Services() {
  return (
    <section
      id="servicos"
      className="overflow-hidden bg-pink/40 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        {/* CABEÇALHO */}
        <div className="mb-14 max-w-2xl sm:mb-16">
          <Reveal direction="up">
            <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-rose">
              Como podemos trabalhar juntas
            </span>
          </Reveal>

          <Reveal direction="up" delay={0.1}>
            <h2 className="mt-5 font-heading text-4xl leading-tight text-brown sm:text-5xl lg:text-6xl">
              O que posso fazer
              <span className="block italic text-rose">
                pela sua loja.
              </span>
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <p className="mt-6 max-w-lg text-sm leading-7 text-brown/70 sm:text-base">
              Conteúdos pensados para valorizar suas peças,
              apresentar suas coleções e criar uma conexão
              mais próxima com seus clientes.
            </p>
          </Reveal>
        </div>

        {/* CARDS */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal
                key={service.number}
                direction="up"
                delay={index * 0.12}
              >
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="group flex h-full min-h-[280px] flex-col border border-brown/10 bg-cream p-7 transition-colors duration-300 hover:border-rose/40 hover:bg-white sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-xl italic text-rose">
                      {service.number}
                    </span>

                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-pink/60 text-brown transition-colors duration-300 group-hover:bg-brown group-hover:text-white">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="mt-10">
                    <h3 className="font-heading text-2xl text-brown">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-brown/65">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-auto flex justify-end pt-6">
                    <ArrowUpRight
                      size={18}
                      className="text-rose transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                </motion.div>
              </Reveal>
            );
          })}

        </div>
      </div>
    </section>
  );
}

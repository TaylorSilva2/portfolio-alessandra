
"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/animations/Reveal";

export default function Video() {
  return (
    <section
      id="video"
      className="bg-cream py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        <div className="mb-12 text-center">
          <Reveal direction="up">
            <span className="text-[10px] uppercase tracking-[0.35em] text-rose">
              Moda em movimento
            </span>

            <h2 className="mt-5 font-heading text-4xl text-brown sm:text-5xl lg:text-6xl">
              Conheça meu
              <span className="ml-2 italic text-rose">trabalho.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-brown/65">
              Um pouco da minha experiência apresentando
              looks, tendências e produções.
            </p>
          </Reveal>
        </div>

        <Reveal direction="up" delay={0.2}>
          <motion.div
            whileHover={{ scale: 1.005 }}
            className="relative mx-auto max-w-4xl overflow-hidden"
          >
            <video
              className="block h-auto max-h-[80vh] w-full object-contain"
              autoPlay
              controls
              loop
              muted
              playsInline
              preload="metadata"
              poster="/images/hero/alessandra-main.jpg"
            >
              <source
                src="/videos/portfolio-alessandra.mp4"
                type="video/mp4"
              />
              Seu navegador não suporta vídeos.
            </video>
          </motion.div>
        </Reveal>

      </div>
    </section>
  );
}

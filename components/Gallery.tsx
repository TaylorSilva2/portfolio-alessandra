
"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { gallery } from "@/data/gallery";
import Reveal from "@/components/animations/Reveal";
import { motion, AnimatePresence } from "framer-motion";

export default function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const nextPhoto = () => {
    if (selectedPhoto === null) return;
    setSelectedPhoto((selectedPhoto + 1) % gallery.length);
  };

  const previousPhoto = () => {
    if (selectedPhoto === null) return;
    setSelectedPhoto(
      (selectedPhoto - 1 + gallery.length) % gallery.length
    );
  };

  return (
    <section
      id="galeria"
      className="overflow-hidden bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        {/* CABEÇALHO */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 md:flex-row md:items-end">
          <div>
            <Reveal direction="up">
              <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-rose">
                Um pouco do meu trabalho
              </span>
            </Reveal>

            <Reveal direction="up" delay={0.1}>
              <h2 className="mt-5 font-heading text-4xl text-brown sm:text-5xl lg:text-6xl">
                Galeria de
                <span className="ml-2 italic text-rose">looks.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal direction="left" delay={0.2}>
            <p className="max-w-sm text-sm leading-7 text-brown/60">
              Cada produção é uma oportunidade de explorar
              combinações, expressar personalidade e inspirar
              novas formas de vestir.
            </p>
          </Reveal>
        </div>

        {/* FOTOGRAFIAS */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">

          {gallery.map((photo, index) => (
            <Reveal
              key={photo.id}
              direction="up"
              delay={index * 0.12}
              className={index === 0 ? "row-span-2" : ""}
            >
              <motion.button
                type="button"
                onClick={() => setSelectedPhoto(index)}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                className={`group relative block w-full overflow-hidden bg-pink text-left ${
                  index === 0
                    ? "h-full min-h-[360px]"
                    : "aspect-[3/4]"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-brown/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-6">
                  <div>
                    <p className="font-heading text-xl italic text-white sm:text-2xl">
                      {photo.category}
                    </p>
                    <p className="mt-1 text-[9px] uppercase tracking-widest text-white/80">
                      Ver fotografia
                    </p>
                  </div>

                  <ArrowUpRight size={20} className="text-white" />
                </div>
              </motion.button>
            </Reveal>
          ))}

        </div>
      </div>

      {/* MODAL / LIGHTBOX */}
      <AnimatePresence>
        {selectedPhoto !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-brown/95 p-4 backdrop-blur-sm"
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              aria-label="Fechar fotografia"
              className="absolute right-5 top-5 z-20 rounded-full border border-white/20 p-3 text-white transition-colors hover:bg-white/10"
            >
              <X size={22} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                previousPhoto();
              }}
              aria-label="Fotografia anterior"
              className="absolute left-3 z-20 rounded-full border border-white/20 p-3 text-white transition-colors hover:bg-white/10 sm:left-8"
            >
              <ChevronLeft size={24} />
            </button>

            <motion.div
              key={selectedPhoto}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="relative h-[75vh] w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={gallery[selectedPhoto].src}
                alt={gallery[selectedPhoto].alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              aria-label="Próxima fotografia"
              className="absolute right-3 z-20 rounded-full border border-white/20 p-3 text-white transition-colors hover:bg-white/10 sm:right-8"
            >
              <ChevronRight size={24} />
            </button>

            <div className="absolute bottom-6 text-center text-white">
              <p className="font-heading text-xl italic">
                {gallery[selectedPhoto].category}
              </p>
              <p className="mt-1 text-[10px] tracking-widest text-white/60">
                {selectedPhoto + 1} / {gallery.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}


"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: { opacity: 1, y: 0 },
  };

  const transition = {
    duration: shouldReduceMotion ? 0 : 0.8,
    ease: "easeOut" as const,
  };

  return (
    <section id="inicio" className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid min-h-[calc(100svh-85px)] max-w-7xl items-center gap-12 px-6 py-12 sm:py-16 md:grid-cols-2 lg:gap-16 lg:px-12">

        {/* TEXTO */}
        <div className="relative z-10 order-2 flex flex-col items-start md:order-1">

          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ ...transition, delay: 0.1 }}
            className="mb-6 text-[10px] font-medium uppercase tracking-[0.3em] text-rose sm:tracking-[0.35em]"
          >
            Modelo de Provador • Caçapava - SP
          </motion.span>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ ...transition, delay: 0.2 }}
            className="max-w-xl font-heading text-5xl leading-[1.08] text-brown sm:text-6xl lg:text-7xl"
          >
            Moda, estilo e
            <span className="block italic text-rose">
              autenticidade
            </span>
            em cada detalhe.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ ...transition, delay: 0.35 }}
            className="mt-6 max-w-md text-sm leading-7 text-brown/70 sm:mt-7 sm:text-base"
          >
            Apresentando looks, tendências e inspirações
            para transformar a maneira de vestir.
            Moda com personalidade e autenticidade.
          </motion.p>

          {/* BOTÕES */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ ...transition, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-5 sm:mt-9 sm:gap-6"
          >
            <motion.div whileHover={shouldReduceMotion ? undefined : { y: -3 }} whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}>
              <Link
                href="#galeria"
                className="group flex items-center gap-3 rounded-full bg-brown px-6 py-4 text-[10px] uppercase tracking-widest text-white transition-colors duration-300 hover:bg-rose sm:px-7 sm:text-xs"
              >
                Conheça meu trabalho

                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            <Link
              href="#contato"
              className="border-b border-transparent pb-1 text-[10px] uppercase tracking-widest text-brown transition-all duration-300 hover:border-rose hover:text-rose sm:text-xs"
            >
              Entre em contato
            </Link>
          </motion.div>

          {/* INDICADOR */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-12 hidden items-center gap-3 md:mt-16 md:flex"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-brown/20"
            >
              <ArrowDown size={15} />
            </motion.div>

            <span className="text-[9px] uppercase tracking-[0.25em] text-brown/50">
              Explore o portfólio
            </span>
          </motion.div>
        </div>

        {/* FOTOGRAFIA */}
        <motion.div
          initial={{
            opacity: 0,
            x: shouldReduceMotion ? 0 : 35,
          }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1,
            delay: 0.2,
            ease: "easeOut",
          }}
          className="relative order-1 mx-auto w-full max-w-[340px] md:order-2 md:max-w-none"
        >
          {/* ELEMENTO DECORATIVO */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="absolute -right-3 -top-3 h-2/3 w-2/3 rounded-t-full bg-pink sm:-right-6 sm:-top-6"
          />

          {/* IMAGEM */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[48%] bg-pink">
            <Image
              src="/images/hero/alessandra-main.jpg"
              alt="Alessandra Mota - Modelo de provador"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          {/* IDENTIFICAÇÃO */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="absolute -bottom-5 -left-2 rounded-full bg-white px-5 py-3 shadow-sm sm:-left-8 sm:px-6 sm:py-4"
          >
            <p className="font-heading text-lg italic text-brown sm:text-xl">
              Alessandra Mota
            </p>

            <p className="mt-1 text-[8px] uppercase tracking-[0.25em] text-rose">
              Fashion Portfolio
            </p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

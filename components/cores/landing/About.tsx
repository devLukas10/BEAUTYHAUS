"use client";

import { Instagram, MapPin, Phone, Quote } from "lucide-react";
import { motion } from "framer-motion";

export function About() {
  return (
    <>
      <motion.section
        id="sobre"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65 }}
        className="overflow-hidden bg-[#17152c] py-24 text-white sm:py-28"
      >
        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:items-center">
          <div className="relative min-h-[520px]">
            <motion.img
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=1000&q=85"
              alt="Interior do Beautyhaus"
              className="h-[500px] w-[82%] rounded-[28px] object-cover"
            />
            <motion.img
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15 }}
              src="https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=700&q=85"
              alt="Detalhe de atendimento"
              className="absolute bottom-0 right-0 h-[280px] w-[45%] rounded-[22px] border-[8px] border-[#17152c] object-cover"
            />
            <div className="absolute left-5 top-5 rounded-full bg-[#c12b52] px-5 py-3 text-center text-white">
              <p className="text-2xl font-bold">8+</p>
              <p className="text-[8px] font-bold uppercase tracking-widest">Anos de arte</p>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:pl-8"
          >
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#f5a8b9]">Sobre o estúdio</p>
            <h2 className="font-serif text-4xl leading-[1.08] sm:text-5xl">
              Um espaço para
              <span className="block italic text-[#f5a8b9]">se sentir especial.</span>
            </h2>
            <p className="mt-7 text-sm leading-7 text-white/65">
              O Beautyhaus combina técnica profissional, produtos de qualidade e uma experiência acolhedora.
              Aqui, cada detalhe é pensado para valorizar o seu estilo sem perder a sua autenticidade.
            </p>
            <div className="mt-9 grid grid-cols-3 border-y border-white/10 py-6">
              <div><strong className="block font-serif text-3xl">500+</strong><span className="mt-1 block text-[9px] uppercase tracking-widest text-white/45">Clientes</span></div>
              <div><strong className="block font-serif text-3xl">12</strong><span className="mt-1 block text-[9px] uppercase tracking-widest text-white/45">Especialistas</span></div>
              <div><strong className="block font-serif text-3xl">98%</strong><span className="mt-1 block text-[9px] uppercase tracking-widest text-white/45">Satisfação</span></div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        id="depoimentos"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="bg-[#efeae3] py-24"
      >
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Quote className="mx-auto h-8 w-8 text-[#c12b52]" />
            <p className="mt-6 font-serif text-3xl leading-snug text-[#17152c] sm:text-4xl">
              “Saí com o visual que imaginei e, principalmente, com a sensação de ter sido ouvida.”
            </p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#777181]">Mariana Costa · Cliente</p>
          </div>
        </div>
      </motion.section>
    </>
  );
}

export function Footer() {
  return (
    <footer id="contacto" className="border-t border-white/10 bg-[#17152c] text-white">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_.8fr_.8fr]">
        <div>
          <p className="font-serif text-xl font-semibold tracking-[0.14em]">BEAUTYHAUS</p>
          <p className="mt-3 max-w-sm text-xs leading-6 text-white/50">
            Beleza contemporânea, técnica cuidadosa e uma experiência feita para você.
          </p>
        </div>
        <div className="space-y-3 text-xs text-white/60">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-[#f5a8b9]">Contacto</p>
          <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" />+244 923 456 789</p>
          <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" />Alvalade, Luanda</p>
        </div>
        <div>
          <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-[#f5a8b9]">Horário</p>
          <p className="text-xs text-white/60">Segunda — Sábado</p>
          <p className="mt-1 text-sm font-bold">09:00 — 19:00</p>
          <a href="#" className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-white/70"><Instagram className="h-4 w-4" />@beautyhaus</a>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-[9px] uppercase tracking-[0.16em] text-white/35">
        © {new Date().getFullYear()} Beautyhaus. Todos os direitos reservados.
      </div>
    </footer>
  );
}

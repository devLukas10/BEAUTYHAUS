"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

type Props = { onBook: () => void };

export function Hero({ onBook }: Props) {
  return (
    <section className="relative min-h-[680px] overflow-hidden bg-[#17152c] text-white sm:min-h-[720px]">
      <div className="absolute inset-y-0 right-0 w-full md:w-[58%]">
        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1500&q=88"
          alt="Modelo com cabelo estilizado"
          className="h-full w-full object-cover object-[center_22%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#17152c] via-[#17152c]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#17152c]/75 via-transparent to-[#17152c]/30" />
      </div>

      <div className="relative mx-auto flex min-h-[680px] max-w-[1180px] items-center px-5 pb-16 pt-28 sm:px-8 sm:min-h-[720px]">
        <div className="relative z-10 max-w-[590px] pt-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-px w-9 bg-[#f5a8b9]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#f5a8b9]">
              Hair • Beauty • Lifestyle
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="font-serif text-[50px] leading-[0.98] tracking-[-0.035em] sm:text-[72px]"
          >
            A sua melhor
            <span className="block italic text-[#f6aec0]">versão começa aqui.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-7 max-w-lg text-sm leading-7 text-white/70 sm:text-base"
          >
            Técnicas modernas, cuidado personalizado e um resultado que combina com a sua essência.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onBook}
              className="flex h-13 items-center gap-3 rounded-full bg-[#c12b52] px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_30px_rgba(193,43,82,.28)] transition hover:-translate-y-1"
            >
              Reservar agora
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#servicos"
              className="flex h-12 items-center px-3 text-xs font-bold uppercase tracking-[0.12em] text-white/80"
            >
              Ver serviços
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.34 }}
            className="mt-12 flex items-center gap-4 border-t border-white/10 pt-6"
          >
            <div className="flex -space-x-2">
              {["photo-1494790108377-be9c29b29330", "photo-1534528741775-53994a69daeb", "photo-1531123897727-8f129e1688ce"].map((id) => (
                <img
                  key={id}
                  src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=80&q=80`}
                  alt=""
                  className="h-9 w-9 rounded-full border-2 border-[#17152c] object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 text-[#f5a8b9]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-3 w-3 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-[11px] text-white/60">Mais de 500 clientes satisfeitas</p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 right-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#17152c]/75 px-4 py-3 backdrop-blur-md sm:flex lg:right-12">
        <div className="h-2 w-2 rounded-full bg-[#72c89a] shadow-[0_0_12px_rgba(114,200,154,.8)]" />
        <div>
          <p className="text-[9px] font-bold uppercase tracking-widest text-white/50">Próximo horário</p>
          <p className="mt-0.5 text-xs font-bold text-white">Hoje às 14:30</p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { ArrowUpRight, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { formatPrice, services } from "./data";

type Props = { onBook: (serviceId: string) => void };

export function Services({ onBook }: Props) {
  return (
    <section id="servicos" className="bg-[#f7f5f2] py-24 sm:py-28">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-[#c12b52]">O nosso menu</p>
            <h2 className="font-serif text-4xl leading-tight text-[#17152c] sm:text-5xl">
              Serviços feitos
              <span className="block italic text-[#c12b52]">para realçar você.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="max-w-md text-sm leading-7 text-[#777181]"
          >
            Cada atendimento começa com uma conversa e termina num resultado personalizado.
          </motion.p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.09 }}
              className="group overflow-hidden rounded-[22px] bg-white shadow-[0_12px_40px_rgba(23,21,44,.06)]"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-[#17152c] backdrop-blur">
                  {service.category}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#9b958f]">
                  <Clock className="h-3.5 w-3.5" />
                  {service.duration} minutos
                </div>
                <h3 className="mt-3 font-serif text-xl text-[#17152c]">{service.name}</h3>
                <p className="mt-2 min-h-[60px] text-xs leading-5 text-[#777181]">{service.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-[#eeeae5] pt-4">
                  <span className="text-sm font-bold text-[#c12b52]">{formatPrice(service.price)}</span>
                  <button
                    type="button"
                    onClick={() => onBook(service.id)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ded9d2] text-[#17152c] transition group-hover:border-[#c12b52] group-hover:bg-[#c12b52] group-hover:text-white"
                    aria-label={`Agendar ${service.name}`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

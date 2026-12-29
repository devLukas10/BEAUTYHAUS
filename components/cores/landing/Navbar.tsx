"use client";

import { CalendarDays, Menu } from "lucide-react";

type Props = { onBook: () => void };

export function Navbar({ onBook }: Props) {
  return (
    <>
      <div className="h-7 bg-[#c12b52] text-[9px] font-bold uppercase tracking-[0.12em] text-white">
        <div className="mx-auto flex h-full max-w-[1180px] items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-5">
            <span>Luanda, Angola</span>
            <span className="hidden sm:inline">Seg — Sáb, 09h — 19h</span>
          </div>
          <span className="hidden sm:inline">WhatsApp: +244 923 456 789</span>
        </div>
      </div>
      <header className="absolute left-0 right-0 top-7 z-40 border-b border-white/10">
        <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5 sm:px-8">
          <a href="#" className="text-center text-white">
            <span className="block font-serif text-[21px] font-semibold tracking-[0.16em]">BEAUTYHAUS</span>
            <span className="mt-0.5 block text-[7px] font-bold uppercase tracking-[0.5em] text-white/60">Hair & Beauty</span>
          </a>
          <nav className="hidden items-center gap-8 text-[11px] font-bold uppercase tracking-[0.12em] text-white/85 md:flex">
            <a href="#servicos" className="hover:text-white">Serviços</a>
            <a href="#sobre" className="hover:text-white">Sobre nós</a>
            <a href="#depoimentos" className="hover:text-white">Experiências</a>
            <a href="#contacto" className="hover:text-white">Contacto</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Abrir menu" className="flex h-10 w-10 items-center justify-center text-white md:hidden">
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onBook}
              className="flex h-10 items-center gap-2 rounded-full bg-[#c12b52] px-4 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#c12b52]/20"
            >
              <CalendarDays className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Agendar</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

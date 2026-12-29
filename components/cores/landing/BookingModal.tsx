"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Download,
  LoaderCircle,
  MapPin,
  Phone,
  UserRound,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ModernCalendar } from "./ModernCalendar";
import { formatPrice, services } from "./data";
import { DesktopBookingModal, MobileBookingFullscreen } from "./BookingShells";

type Props = {
  open: boolean;
  onClose: () => void;
  initialServiceId?: string;
};

const timeSlots = ["09:00", "09:45", "10:30", "11:15", "13:00", "13:45", "14:30", "15:30", "16:15", "17:00"];
const steps = ["Serviço", "Horário", "Seus dados", "Revisão", "Sucesso"];

const stepVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 34 : -34,
  }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -34 : 34,
  }),
};

export function BookingModal({ open, onClose, initialServiceId }: Props) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [scheduleView, setScheduleView] = useState<"date" | "time">("date");
  const [scheduleDirection, setScheduleDirection] = useState(1);
  const [serviceId, setServiceId] = useState(initialServiceId || services[0].id);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [printing, setPrinting] = useState(false);
  const [bookingCode, setBookingCode] = useState("");
  const wasOpen = useRef(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const service = useMemo(
    () => services.find((item) => item.id === serviceId) || services[0],
    [serviceId],
  );

  useEffect(() => {
    if (initialServiceId) setServiceId(initialServiceId);
  }, [initialServiceId]);

  useEffect(() => {
    if (open && !wasOpen.current && initialServiceId) {
      setServiceId(initialServiceId);
      setDirection(1);
      setStep(2);
    }
    wasOpen.current = open;
  }, [open, initialServiceId]);

  const close = useCallback(() => {
    setStep(1);
    setDirection(1);
    setScheduleView("date");
    setScheduleDirection(1);
    setServiceId(initialServiceId || services[0].id);
    setDate(null);
    setTime("");
    setName("");
    setPhone("");
    setBookingCode("");
    onClose();
  }, [initialServiceId, onClose]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const updateViewport = () => setIsDesktop(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  const goToStep = (nextStep: number) => {
    setDirection(nextStep > step ? 1 : -1);
    setStep(nextStep);
  };

  const goBack = () => {
    if (step === 2 && scheduleView === "time") {
      setScheduleDirection(-1);
      setScheduleView("date");
      return;
    }
    goToStep(step - 1);
  };

  const confirmBooking = () => {
    if (!date || !time || !name.trim() || !phone.trim()) return;
    const dateCode = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
    const suffix = Math.random().toString(36).slice(2, 6).padEnd(4, "0").toUpperCase();
    setBookingCode(`BH-${dateCode}-${time.replace(":", "")}-${suffix}`);
    goToStep(5);
  };

  const printReceipt = async () => {
    if (!date || !bookingCode) return;
    setPrinting(true);
    try {
      const { downloadBookingReceipt } = await import("./receipt");
      downloadBookingReceipt({ code: bookingCode, name, phone, date, time, service });
    } finally {
      setPrinting(false);
    }
  };

  const wizard = (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden md:flex-row">
      <aside className="hidden w-64 shrink-0 flex-col bg-[#17152c] px-7 py-9 text-white md:flex">
        <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#f5a8b9]">Seu atendimento</p>
        <h2 className="mt-3 font-serif text-2xl leading-tight">Vamos cuidar de você.</h2>
        <p className="mt-2 text-xs leading-5 text-white/50">Siga as etapas para reservar seu horário.</p>

        <ol className="mt-10">
          {steps.map((label, index) => {
            const stepNumber = index + 1;
            const isComplete = step > stepNumber;
            const isCurrent = step === stepNumber;
            return (
              <li key={label} className="relative flex min-h-[68px] gap-3">
                {stepNumber < steps.length && (
                  <span
                    className={`absolute left-[13px] top-7 h-10 w-px ${
                      isComplete ? "bg-[#f5a8b9]" : "bg-white/15"
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold ${
                    isComplete
                      ? "border-[#f5a8b9] bg-[#f5a8b9] text-[#17152c]"
                      : isCurrent
                        ? "border-[#f5a8b9] bg-[#c12b52] text-white"
                        : "border-white/25 bg-[#17152c] text-white/50"
                  }`}
                >
                  {isComplete ? <Check className="h-3.5 w-3.5" /> : stepNumber}
                </span>
                <span className="pt-1">
                  <span className={`block text-xs font-bold ${isCurrent ? "text-white" : isComplete ? "text-white/75" : "text-white/45"}`}>
                    {label}
                  </span>
                  {isCurrent && (
                    <span className="mt-1 block text-[9px] text-[#f5a8b9]">
                      Etapa atual · {step * 20}%
                    </span>
                  )}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-auto border-t border-white/10 pt-5">
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/40">Serviço selecionado</p>
          <p className="mt-2 font-serif text-sm font-semibold text-white">{service.name}</p>
          <p className="mt-1 text-xs text-[#f5a8b9]">{formatPrice(service.price)}</p>
        </div>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
            <header className="shrink-0 border-b border-[#e9e4de] bg-white">
              <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#17152c] font-serif text-lg font-bold text-white">
                    B
                  </div>
                  <div>
                    <p className="font-serif text-sm font-bold tracking-[0.12em]">BEAUTYHAUS</p>
                    <p className="text-[9px] uppercase tracking-[0.18em] text-[#9993a7]">Agendamento online</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={close}
                  className="flex h-10 items-center gap-2 rounded-full border border-[#e9e4de] px-4 text-xs font-bold text-[#625e6b] transition hover:border-[#c12b52] hover:text-[#c12b52]"
                >
                  <span className="hidden sm:inline">Sair do agendamento</span>
                  <span className="sm:hidden">Fechar</span>
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-8 md:hidden">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#777181]">
                    Etapa {step} de 5 <span className="mx-1 text-[#d0c9c1]">/</span> {steps[step - 1]}
                  </p>
                  <p className="text-[10px] font-semibold text-[#aaa4ac]">{step * 20}% concluído</p>
                </div>
                <div className="grid grid-cols-5 gap-1.5" aria-label="Progresso do agendamento">
                  {steps.map((label, index) => (
                    <div key={label} className="flex flex-col gap-1.5">
                      <div
                        className={`h-1 rounded-full transition-colors duration-300 ${
                          index < step ? "bg-[#c12b52]" : "bg-[#ebe6e0]"
                        }`}
                      />
                      <span className={`hidden text-[9px] font-semibold sm:block ${index + 1 === step ? "text-[#c12b52]" : "text-[#aaa4ac]"}`}>
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </header>

            <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <div className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-10">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.section
                    key={step}
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.24, ease: "easeOut" }}
                  >
                    {step === 1 && (
                      <>
                        <StepHeading
                          eyebrow="Etapa 1 · Serviço"
                          title="O que vamos fazer por você?"
                          description="Escolha o serviço para ver os detalhes e o valor do atendimento."
                        />
                        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {services.map((item, index) => (
                            <motion.button
                              key={item.id}
                              type="button"
                              initial={{ opacity: 0, y: 16 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.28, delay: Math.min(index * 0.035, 0.25) }}
                              onClick={() => {
                                setServiceId(item.id);
                                goToStep(2);
                              }}
                              aria-pressed={serviceId === item.id}
                              className={`group flex min-h-[112px] items-center gap-4 rounded-2xl border p-3 text-left transition sm:p-4 ${
                                serviceId === item.id
                                  ? "border-[#c12b52] bg-[#fff7f8] ring-1 ring-[#c12b52]"
                                  : "border-[#e8e3dc] bg-white hover:border-[#d8a0ad]"
                              }`}
                            >
                              <img
                                src={item.image}
                                alt=""
                                className="h-[88px] w-[88px] shrink-0 rounded-xl object-cover"
                              />
                              <span className="min-w-0 flex-1">
                                <span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-[#a19aa4]">
                                  {item.category}
                                </span>
                                <span className="mt-1 block font-serif text-base font-semibold leading-tight text-[#17152c]">
                                  {item.name}
                                </span>
                                <span className="mt-2 flex items-center gap-1.5 text-[10px] text-[#777181]">
                                  <Clock3 className="h-3 w-3" />
                                  {item.duration} min
                                </span>
                              </span>
                              <span className="shrink-0 self-end text-xs font-bold text-[#c12b52]">
                                {formatPrice(item.price)}
                              </span>
                            </motion.button>
                          ))}
                        </div>
                      </>
                    )}

                    {step === 2 && (
                      <AnimatePresence mode="wait" initial={false} custom={scheduleDirection}>
                        <motion.div
                          key={scheduleView}
                          custom={scheduleDirection}
                          variants={stepVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.22, ease: "easeOut" }}
                        >
                          {scheduleView === "date" ? (
                            <>
                              <StepHeading
                                eyebrow="Etapa 2 · 1 de 2 · Data"
                                title="Escolha o melhor dia."
                                description="Selecione uma data disponível para ver os horários."
                              />
                              <div className="mx-auto mt-7 max-w-xl rounded-3xl border border-[#ebe6e0] bg-white p-5 sm:p-8">
                                <ModernCalendar
                                  value={date}
                                  onChange={(next) => {
                                    setDate(next);
                                    setTime("");
                                    setScheduleDirection(1);
                                    setScheduleView("time");
                                  }}
                                />
                              </div>
                            </>
                          ) : (
                            <>
                              <StepHeading
                                eyebrow="Etapa 2 · 2 de 2 · Horário"
                                title="Escolha o horário."
                                description="Selecione um dos horários disponíveis para a data escolhida."
                              />
                              <div className="mx-auto mt-7 max-w-2xl rounded-3xl border border-[#ebe6e0] bg-white p-5 sm:p-8">
                                <div className="mb-6 flex items-center gap-3 rounded-2xl bg-[#f7f5f2] p-4">
                                  <CalendarDays className="h-5 w-5 shrink-0 text-[#c12b52]" />
                                  <div>
                                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#9993a0]">Data selecionada</p>
                                    <p className="mt-1 text-sm font-bold text-[#17152c]">
                                      {date?.toLocaleDateString("pt-AO", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                                    </p>
                                  </div>
                                </div>
                                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                  {timeSlots.map((slot) => (
                                    <button
                                      type="button"
                                      key={slot}
                                      onClick={() => {
                                        setTime(slot);
                                        goToStep(3);
                                      }}
                                      aria-pressed={time === slot}
                                      className={`rounded-xl border px-3 py-3.5 text-sm font-bold transition ${
                                        time === slot
                                          ? "border-[#c12b52] bg-[#c12b52] text-white"
                                          : "border-[#ded9d2] bg-white text-[#17152c] hover:border-[#c12b52]"
                                      }`}
                                    >
                                      {slot}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    )}

                    {step === 3 && (
                      <>
                        <StepHeading
                          eyebrow="Etapa 3 · Seus dados"
                          title="Como podemos identificar você?"
                          description="Usaremos estes dados para confirmar os detalhes do seu atendimento."
                        />
                        <div className="mx-auto mt-8 grid max-w-4xl gap-8 lg:grid-cols-[1fr_0.8fr]">
                          <div className="space-y-5 rounded-3xl border border-[#ebe6e0] bg-white p-5 sm:p-8">
                            <label className="block">
                              <span className="mb-2 block text-xs font-bold text-[#555160]">Nome completo</span>
                              <span className="flex h-12 items-center gap-3 rounded-xl border border-[#ddd8d2] px-4 focus-within:border-[#c12b52]">
                                <UserRound className="h-4 w-4 text-[#aaa4ac]" />
                                <input
                                  autoComplete="name"
                                  value={name}
                                  onChange={(event) => setName(event.target.value)}
                                  placeholder="Ex.: Ana Silva"
                                  className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#b5afb6]"
                                />
                              </span>
                            </label>
                            <label className="block">
                              <span className="mb-2 block text-xs font-bold text-[#555160]">Telefone / WhatsApp</span>
                              <span className="flex h-12 items-center gap-3 rounded-xl border border-[#ddd8d2] px-4 focus-within:border-[#c12b52]">
                                <Phone className="h-4 w-4 text-[#aaa4ac]" />
                                <input
                                  type="tel"
                                  autoComplete="tel"
                                  value={phone}
                                  onChange={(event) => setPhone(event.target.value)}
                                  onBlur={() => {
                                    if (name.trim() && phone.trim()) goToStep(4);
                                  }}
                                  onKeyDown={(event) => {
                                    if (event.key === "Enter" && name.trim() && phone.trim()) {
                                      event.preventDefault();
                                      goToStep(4);
                                    }
                                  }}
                                  placeholder="+244 9xx xxx xxx"
                                  className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#b5afb6]"
                                />
                              </span>
                            </label>
                            <p className="text-[11px] leading-5 text-[#9993a0]">
                              A confirmação e o comprovativo do agendamento serão associados a este contacto.
                            </p>
                          </div>
                          <BookingSummary service={service} date={date} time={time} />
                        </div>
                      </>
                    )}

                    {step === 4 && (
                      <>
                        <StepHeading
                          eyebrow="Etapa 4 · Revisão"
                          title="Confira os detalhes do agendamento."
                          description="Tudo certo? Confirme para concluir a reserva."
                        />
                        <div className="mx-auto mt-8 grid max-w-4xl gap-6 lg:grid-cols-[1fr_0.75fr]">
                          <div className="rounded-3xl border border-[#ebe6e0] bg-white p-5 sm:p-8">
                            <div className="flex items-center gap-4 border-b border-[#eeeae5] pb-5">
                              <img src={service.image} alt="" className="h-20 w-20 rounded-2xl object-cover" />
                              <div>
                                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#aaa4ac]">{service.category}</p>
                                <h2 className="mt-1 font-serif text-xl font-semibold">{service.name}</h2>
                                <p className="mt-1 text-xs text-[#777181]">{service.duration} minutos</p>
                              </div>
                            </div>
                            <div className="grid gap-5 py-5 sm:grid-cols-2">
                              <ReviewDetail icon={<CalendarDays className="h-4 w-4" />} label="Data e hora">
                                {date?.toLocaleDateString("pt-AO", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                                <span className="mt-1 block font-bold text-[#17152c]">às {time}</span>
                              </ReviewDetail>
                              <ReviewDetail icon={<UserRound className="h-4 w-4" />} label="Cliente">
                                {name}
                                <span className="mt-1 block">{phone}</span>
                              </ReviewDetail>
                              <ReviewDetail icon={<MapPin className="h-4 w-4" />} label="Local">
                                Beautyhaus
                                <span className="mt-1 block">Alvalade, Luanda</span>
                              </ReviewDetail>
                            </div>
                          </div>
                          <div className="flex flex-col justify-between rounded-3xl bg-[#17152c] p-6 text-white sm:p-8">
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5a8b9]">Resumo do pedido</p>
                              <p className="mt-7 flex justify-between gap-3 text-sm text-white/70">
                                <span>{service.name}</span>
                                <span>{formatPrice(service.price)}</span>
                              </p>
                            </div>
                            <div className="mt-10 border-t border-white/15 pt-5">
                              <p className="flex items-center justify-between">
                                <span className="text-xs font-bold uppercase tracking-widest text-white/65">Total</span>
                                <span className="font-serif text-2xl font-bold text-[#f5a8b9]">{formatPrice(service.price)}</span>
                              </p>
                              <p className="mt-3 text-[10px] leading-5 text-white/45">Pagamento realizado diretamente no estúdio após o serviço.</p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {step === 5 && (
                      <div className="mx-auto flex min-h-[55vh] max-w-xl flex-col items-center justify-center py-8 text-center">
                        <motion.div
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: "spring", stiffness: 260, damping: 18 }}
                          className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#dcebe2] text-[#28744f]"
                        >
                          <Check className="h-10 w-10" />
                        </motion.div>
                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#c12b52]">Etapa 5 · Sucesso</p>
                        <h1 id="booking-title" className="font-serif text-4xl font-semibold text-[#17152c] sm:text-5xl">
                          Reserva confirmada, {name.split(" ")[0]}!
                        </h1>
                        <p className="mt-4 max-w-md text-sm leading-6 text-[#777181]">
                          Seu horário está reservado. Guarde o código abaixo e apresente o comprovativo no estúdio.
                        </p>
                        <div className="my-7 w-full rounded-2xl border border-dashed border-[#d6cfc7] bg-white px-5 py-4">
                          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#9993a0]">Código de reserva</p>
                          <p className="mt-2 font-mono text-lg font-bold tracking-wider text-[#17152c]">{bookingCode}</p>
                        </div>
                        <BookingSummary service={service} date={date} time={time} />
                        <button
                          type="button"
                          onClick={printReceipt}
                          disabled={printing}
                          className="mt-6 flex h-12 items-center gap-2 rounded-full bg-[#17152c] px-6 text-sm font-bold text-white transition hover:bg-[#302c4a] disabled:opacity-60"
                        >
                          {printing ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                          Descarregar comprovativo A6
                        </button>
                      </div>
                    )}
                  </motion.section>
                </AnimatePresence>
              </div>
            </main>

            <footer className="shrink-0 border-t border-[#e9e4de] bg-white px-4 py-3 sm:px-8 sm:py-4">
              <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
                {step > 1 && step < 5 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-xs font-bold text-[#777181] transition hover:text-[#17152c] sm:px-5"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    {step === 2 && scheduleView === "time" ? "Alterar data" : "Voltar"}
                  </button>
                ) : (
                  <span className="text-[10px] text-[#aaa4ac] sm:text-xs">
                    {step === 5 ? "Obrigada por escolher o Beautyhaus." : "Agendamento simples, seguro e rápido."}
                  </span>
                )}

                {step === 4 ? (
                  <button
                    type="button"
                    onClick={confirmBooking}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#c12b52] px-5 text-xs font-bold text-white shadow-[0_8px_18px_rgba(193,43,82,.2)] transition hover:bg-[#a92246] disabled:cursor-not-allowed disabled:opacity-40 sm:px-7"
                  >
                    Confirmar reserva
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : step === 5 ? (
                  <button
                    type="button"
                    onClick={close}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#17152c] px-6 text-xs font-bold text-white"
                  >
                    Concluir
                    <Check className="h-4 w-4" />
                  </button>
                ) : (
                  <p className="text-right text-[10px] text-[#aaa4ac] sm:text-xs">
                    {step === 1
                      ? "Escolha um serviço para avançar."
                      : step === 2 && scheduleView === "date"
                        ? "Ao escolher a data, verá os horários."
                        : step === 2
                          ? "Ao escolher o horário, avançará."
                          : "Ao preencher os dados, avançará para a revisão."}
                  </p>
                )}
              </div>
            </footer>
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      {open &&
        (isDesktop ? (
          <DesktopBookingModal key="desktop">{wizard}</DesktopBookingModal>
        ) : (
          <MobileBookingFullscreen key="mobile">{wizard}</MobileBookingFullscreen>
        ))}
    </AnimatePresence>
  );
}

function StepHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#c12b52]">{eyebrow}</p>
      <h1 id="booking-title" className="font-serif text-3xl font-semibold leading-tight text-[#17152c] sm:text-4xl">
        {title}
      </h1>
      <p className="mt-2 text-xs leading-5 text-[#777181] sm:text-sm">{description}</p>
    </div>
  );
}

function BookingSummary({
  service,
  date,
  time,
}: {
  service: (typeof services)[number];
  date: Date | null;
  time: string;
}) {
  return (
    <div className="w-full rounded-2xl border border-[#e8e3dc] bg-white p-4 text-left">
      <p className="font-bold text-[#17152c]">{service.name}</p>
      <p className="mt-2 text-xs text-[#777181]">
        {date?.toLocaleDateString("pt-AO", { weekday: "long", day: "numeric", month: "long" })} às {time}
      </p>
      <p className="mt-3 text-sm font-bold text-[#c12b52]">{formatPrice(service.price)}</p>
    </div>
  );
}

function ReviewDetail({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3 text-xs text-[#777181]">
      <span className="mt-0.5 text-[#c12b52]">{icon}</span>
      <div>
        <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#aaa4ac]">{label}</p>
        {children}
      </div>
    </div>
  );
}

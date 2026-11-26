"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { OrganiaMark } from "./mark";

/** organ-IA WhatsApp number (international format, no +). */
const ORGANIA_WHATSAPP_NUMBER = "34676451731";

const CALENDLY_URL = "https://calendly.com/organ-ia/organ-ia";

const TOTAL_STEPS = 6;
const STEP_DATOS = 4;
const STEP_CALENDLY = 5;

type Option = { value: string; tag: string | null };

const TIPO_OPTIONS: Option[] = [
  { value: "Estudio de interiorismo", tag: null },
  { value: "Reformas y obra integral", tag: null },
  { value: "Tienda de mobiliario o decoración", tag: null },
  { value: "Diseñador/a independiente", tag: null },
  { value: "Otro", tag: "CUÉNTANOS" },
];

const DOLOR_OPTIONS: Option[] = [
  { value: "Se me van horas haciendo presupuestos", tag: null },
  { value: "Clientes que piden info y no vuelven", tag: null },
  { value: "Coordinar proveedores, obra y plazos", tag: null },
  { value: "Fotos, mensajes y cambios por todas partes", tag: null },
  { value: "Todo lo anterior", tag: null },
];

const VOLUMEN_OPTIONS = ["Menos de 10 / mes", "Entre 10 y 30 / mes", "Más de 30 / mes"];

const GESTION_OPTIONS: Option[] = [
  { value: "WhatsApp, email y mucha memoria", tag: null },
  { value: "Excel o Google Sheets", tag: null },
  { value: "Un CRM o programa de gestión", tag: null },
  { value: "Sin un sistema claro", tag: null },
];

const stepVariants = {
  enter: { x: 20, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: -20, opacity: 0 },
};

export function OrganiaFunnel() {
  const [step, setStep] = useState(0);
  const [tipo, setTipo] = useState<string | null>(null);
  const [dolor, setDolor] = useState<string | null>(null);
  const [volumen, setVolumen] = useState<string | null>(null);
  const [gestion, setGestion] = useState<string | null>(null);
  const [nombre, setNombre] = useState("");
  const [clinica, setClinica] = useState("");
  const [telefono, setTelefono] = useState("");
  const [ciudad, setCiudad] = useState("");

  const referencia = useMemo(() => `#ORG-${Date.now().toString(36).toUpperCase()}`, []);

  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const goNext = () => setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  async function submit() {
    if (sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/solicitudes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ referencia, tipo, dolor, volumen, gestion, nombre, clinica, telefono, ciudad }),
      });
      if (!res.ok) throw new Error();
      goNext();
    } catch {
      setError("No hemos podido enviar tu solicitud. Inténtalo de nuevo en unos segundos.");
    } finally {
      setSending(false);
    }
  }

  const datosValid = useMemo(() => {
    const phoneOk = telefono.replace(/[^0-9]/g, "").length >= 9;
    return nombre.trim().length > 1 && phoneOk;
  }, [nombre, telefono]);

  function selectTipo(value: string) {
    setTipo(value);
    setTimeout(goNext, 260);
  }

  function selectDolor(value: string) {
    setDolor(value);
  }

  function selectVolumen(value: string) {
    setVolumen(value);
    setTimeout(goNext, 260);
  }

  function selectGestion(value: string) {
    setGestion(value);
    setTimeout(goNext, 260);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const isInput = (document.activeElement as HTMLElement)?.tagName === "INPUT";
      if (e.key === "Enter") {
        if (step === 0) goNext();
        else if (step === STEP_DATOS && datosValid) submit();
      }
      if (e.key === "Backspace" && !isInput) goBack();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, datosValid, sending]);

  const progress = (step / (TOTAL_STEPS - 1)) * 100;
  const showBotnav = step !== STEP_CALENDLY;
  const showFwd = step === 0 || step === STEP_DATOS;

  const whatsappHref = `https://wa.me/${ORGANIA_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hola, soy ${nombre || "un solicitante"} de ${clinica || "mi estudio"}. Acabo de contaros mi caso en el formulario de organ-IA (ref. ${referencia}).`
  )}`;

  // Prefill the name and tag the booking with the application reference so both can be matched later.
  const calendlySrc = `${CALENDLY_URL}?${new URLSearchParams({
    hide_gdpr_banner: "1",
    ...(nombre.trim() ? { name: nombre.trim() } : {}),
    utm_source: "formulario",
    utm_content: referencia,
  }).toString()}`;

  return (
    <div className="bg-tech-grid relative flex min-h-svh flex-col items-center justify-center bg-background px-4 py-8 sm:px-8">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-sm border border-electric/15 bg-card shadow-[0_30px_60px_-30px_rgba(26,26,62,0.25)]">
        <CircuitCorners />

        <div className="relative h-[1.5px] w-full bg-border/50">
          <motion.div
            className="h-full bg-electric"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
          />
        </div>

        <div className="flex items-center justify-between px-6 py-5 sm:px-9">
          <div className="flex items-center gap-2">
            <OrganiaMark className="h-6 w-auto" />
            <span className="font-display text-base font-semibold text-navy italic">organ-IA</span>
          </div>
          <div className="font-data text-[0.68rem] font-medium tracking-[0.14em] text-text-dim tabular-nums">
            0{step + 1} / {TOTAL_STEPS}
          </div>
        </div>

        <div className={cn("relative min-h-[420px] px-6 sm:px-9", showBotnav ? "pb-24" : "pb-8")}>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex flex-col items-center text-center"
            >
              {step === 0 && (
                <div className="flex flex-col items-center py-8">
                  <p className="font-data text-xs font-semibold tracking-[0.22em] text-foreground/70 uppercase">
                    Solo quedan
                  </p>
                  <div className="mt-3 flex items-end justify-center">
                    <span className="font-display text-[clamp(4rem,16vw,7rem)] font-bold leading-none text-navy">
                      3
                    </span>
                    <span
                      className="font-display text-[clamp(2.4rem,9vw,4rem)] font-bold text-electric"
                      style={{ animation: "cursor-blink 1s steps(1,end) infinite" }}
                    >
                      |
                    </span>
                  </div>
                  <p className="mt-3 font-data text-xs font-semibold tracking-[0.22em] text-foreground/70 uppercase">
                    Plazas disponibles
                  </p>
                  <p className="mt-6 max-w-[40ch] text-sm text-text-muted">
                    Este mes abrimos 3 plazas para estudios de interiorismo que quieran crecer con
                    nosotros. Cuéntanos qué te quita tiempo hoy —presupuestos, clientes,
                    proveedores— y buscamos juntos la solución: tú pones el diseño, nosotros la
                    tecnología.
                  </p>
                  <NavyButton className="mt-8" onClick={goNext}>
                    Cuéntanos tu caso
                  </NavyButton>
                </div>
              )}

              {step === 1 && (
                <div className="flex w-full flex-col items-center py-6">
                  <h2 className="max-w-[20ch] font-display text-[clamp(1.5rem,4vw,2.1rem)] font-semibold text-balance italic">
                    ¿A qué te dedicas?
                  </h2>
                  <div className="mt-9 flex w-full max-w-lg flex-col gap-3">
                    {TIPO_OPTIONS.map((opt) => (
                      <ChoiceCard
                        key={opt.value}
                        selected={tipo === opt.value}
                        onClick={() => selectTipo(opt.value)}
                      >
                        <span className="text-[0.95rem]">{opt.value}</span>
                        {opt.tag && <DataTag>{opt.tag}</DataTag>}
                      </ChoiceCard>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="flex w-full flex-col items-center py-6">
                  <h2 className="max-w-[22ch] font-display text-[clamp(1.5rem,4vw,2.1rem)] font-semibold text-balance italic">
                    ¿Qué es lo que más te frena hoy?
                  </h2>
                  <div className="mt-9 flex w-full max-w-lg flex-col gap-3">
                    {DOLOR_OPTIONS.map((opt) => (
                      <ChoiceCard
                        key={opt.value}
                        selected={dolor === opt.value}
                        onClick={() => selectDolor(opt.value)}
                      >
                        <span className="text-[0.95rem]">{opt.value}</span>
                        {opt.tag && <DataTag>{opt.tag}</DataTag>}
                      </ChoiceCard>
                    ))}
                  </div>
                  <AnimatePresence>
                    {dolor && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                        className="mt-8 w-full max-w-lg border-t border-border/60 pt-6"
                      >
                        <p className="text-xs font-medium text-text-muted">
                          ¿Cuántas consultas de clientes nuevos recibís?
                        </p>
                        <div className="mt-3 flex flex-wrap justify-center gap-2">
                          {VOLUMEN_OPTIONS.map((v) => (
                            <button
                              key={v}
                              onClick={() => selectVolumen(v)}
                              className={cn(
                                "rounded-full border px-4 py-2 text-[0.82rem] transition-colors",
                                volumen === v
                                  ? "border-electric bg-electric-dim text-navy"
                                  : "border-foreground/15 text-foreground/80 hover:border-electric hover:bg-electric-dim"
                              )}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {step === 3 && (
                <div className="flex w-full flex-col items-center py-6">
                  <h2 className="max-w-[22ch] font-display text-[clamp(1.5rem,4vw,2.1rem)] font-semibold text-balance italic">
                    ¿Cómo gestionáis hoy clientes y proyectos?
                  </h2>
                  <div className="mt-9 flex w-full max-w-lg flex-col gap-3">
                    {GESTION_OPTIONS.map((opt) => (
                      <ChoiceCard
                        key={opt.value}
                        selected={gestion === opt.value}
                        onClick={() => selectGestion(opt.value)}
                      >
                        <span className="text-[0.95rem]">{opt.value}</span>
                        {opt.tag && <DataTag>{opt.tag}</DataTag>}
                      </ChoiceCard>
                    ))}
                  </div>
                </div>
              )}

              {step === STEP_DATOS && (
                <div className="flex w-full flex-col items-center py-6">
                  <h2 className="max-w-[22ch] font-display text-[clamp(1.3rem,3.4vw,1.9rem)] font-semibold text-balance italic">
                    Últimos datos para tu solicitud
                  </h2>
                  <div className="mt-8 flex w-full max-w-md flex-col gap-5 text-left">
                    <DataField label="Nombre completo" value={nombre} onChange={setNombre} />
                    <DataField label="Estudio / negocio" value={clinica} onChange={setClinica} />
                    <div className="flex flex-col gap-1.5">
                      <label className="font-data text-[0.62rem] font-semibold tracking-[0.14em] text-text-dim uppercase">
                        Teléfono WhatsApp
                      </label>
                      <div className="flex items-center gap-2 border-b-2 border-foreground/20 focus-within:border-electric">
                        <span className="text-base text-text-dim">+34</span>
                        <input
                          type="tel"
                          value={telefono}
                          onChange={(e) => setTelefono(e.target.value)}
                          placeholder="600 000 000"
                          className="w-full bg-transparent py-2 text-base text-foreground outline-none placeholder:text-text-dim/60"
                        />
                      </div>
                    </div>
                    <DataField label="Ciudad" value={ciudad} onChange={setCiudad} />
                  </div>
                  <p className="mt-5 max-w-md text-[0.68rem] leading-relaxed text-text-dim">
                    En el siguiente paso eliges un momento para charlar con calma: nos cuentas tu
                    proyecto y te proponemos cómo podríamos ayudarte. Sin compromiso y con total
                    transparencia.
                  </p>
                  {error && (
                    <p role="alert" className="mt-4 text-xs text-red-700">
                      {error}
                    </p>
                  )}
                  <NavyButton className="mt-7 mb-16 w-full max-w-md justify-center" disabled={!datosValid || sending} onClick={submit}>
                    {sending ? "Enviando…" : "Elegir día para hablar"}
                  </NavyButton>
                </div>
              )}

              {step === STEP_CALENDLY && (
                <div className="flex w-full flex-col items-center py-4">
                  <p className="font-data text-[0.68rem] font-semibold tracking-[0.14em] text-electric uppercase">
                    Solicitud recibida · {referencia}
                  </p>
                  <h2 className="mt-3 max-w-[24ch] font-display text-[clamp(1.4rem,3.6vw,2rem)] font-semibold text-balance italic">
                    Último paso{nombre ? `, ${nombre.split(" ")[0]}` : ""}: elige cuándo hablamos
                  </h2>
                  <p className="mt-3 max-w-[48ch] text-sm text-text-muted">
                    Una conversación tranquila para entender cómo trabaja tu estudio y ver juntos cómo podemos ayudarte.
                  </p>
                  <iframe
                    src={calendlySrc}
                    title="Elegir cuándo hablamos con organ-IA"
                    className="mt-6 h-[700px] w-full rounded-sm border border-foreground/10 bg-white"
                  />
                  <p className="mt-5 text-xs text-text-dim">
                    ¿No encuentras hueco?{" "}
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#128C7E] underline-offset-4 hover:underline"
                    >
                      Escríbenos por WhatsApp
                    </a>
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {showBotnav && (
          <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-4">
            <button
              onClick={goBack}
              disabled={step === 0}
              aria-label="Anterior"
              className="flex size-9 items-center justify-center rounded-full border border-foreground/15 text-text-muted transition-colors hover:border-electric hover:text-navy disabled:cursor-not-allowed disabled:opacity-25"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              onClick={() => {
                if (step === STEP_DATOS) {
                  if (datosValid) submit();
                } else {
                  goNext();
                }
              }}
              aria-label="Siguiente"
              className={cn(
                "flex size-9 items-center justify-center rounded-full border border-foreground/15 text-text-muted transition-colors hover:border-electric hover:text-navy",
                !showFwd && "invisible"
              )}
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function CircuitCorners() {
  const positions = ["top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3"];
  return (
    <>
      {positions.map((p) => (
        <span
          key={p}
          className={cn("absolute size-1.5 rounded-full bg-electric", p)}
          style={{ animation: "node-pulse 3s ease-in-out infinite" }}
        />
      ))}
    </>
  );
}

function DataTag({ children }: { children: string }) {
  return (
    <span
      className="shrink-0 rounded-[3px] px-2 py-1 font-data text-[0.6rem] font-semibold tracking-[0.12em] text-electric uppercase"
      style={{ background: "var(--electric-dim)" }}
    >
      {children}
    </span>
  );
}

function ChoiceCard({
  children,
  selected,
  onClick,
}: {
  children: React.ReactNode;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.15 }}
      className={cn(
        "flex items-center justify-between gap-4 border-y border-r border-foreground/10 bg-transparent px-5 py-4 text-left transition-colors",
        selected ? "border-l-[3px] border-l-electric bg-electric-dim" : "border-l border-l-foreground/10"
      )}
    >
      {children}
    </motion.button>
  );
}

function DataField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-data text-[0.62rem] font-semibold tracking-[0.14em] text-text-dim uppercase">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border-b-2 border-foreground/20 bg-transparent py-2 text-base text-foreground outline-none focus:border-electric"
      />
    </div>
  );
}

function NavyButton({
  children,
  disabled,
  onClick,
  className,
}: {
  children: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-sm border border-navy bg-navy px-7 py-3 text-sm font-medium tracking-wide text-primary-foreground uppercase transition-[background-color,border-color] duration-150 hover:border-electric hover:bg-[color-mix(in_srgb,var(--navy)_95%,white)] disabled:cursor-not-allowed disabled:opacity-35",
        className
      )}
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
    </button>
  );
}

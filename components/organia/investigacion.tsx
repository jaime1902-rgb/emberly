"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { OrganiaMark } from "./mark";
import { SECTIONS, type Question } from "@/lib/investigacion-preguntas";

/**
 * Investigación de mercado de organ-IA (/investigacion?t=<token>).
 * Mismo mundo visual que el funnel: tarjeta-invitación, Bodoni italic, navy + índigo.
 * Una pregunta por pantalla; cada idea (demo) se explica encima de su pregunta de valoración.
 * Primero las preguntas; el contacto (nombre, Instagram, WhatsApp) solo al final y solo si
 * responden «Sí, avisadme». Sin enlace personal ni contacto, el envío llega anónimo a n8n.
 * Al enviar → /api/investigacion → webhook de n8n → Supabase (research_responses).
 */

const IG_LABEL = "Tu usuario de Instagram";
const NAME_LABEL = "Nombre del estudio o profesional";
const WA_LABEL = "Tu WhatsApp";
const AVISO_LABEL = "¿Quieres que te avisemos cuando esté lista?";
const AVISO_SI = "Sí, avisadme";

type Answers = Record<string, Record<string, string | string[]>>;
type Screen =
  | { kind: "intro" }
  | { kind: "q"; s: number; q: Question; idea?: number }
  | { kind: "contacto" }
  | { kind: "done" };

const stepVariants = {
  enter: { x: 20, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: -20, opacity: 0 },
};

function buildScreens(): Screen[] {
  const out: Screen[] = [{ kind: "intro" }];
  SECTIONS.forEach((sec, s) => {
    sec.questions.forEach((q, i) => out.push({ kind: "q", s, q, idea: sec.intro && i === 0 ? s - 1 : undefined }));
  });
  out.push({ kind: "contacto" });
  out.push({ kind: "done" });
  return out;
}

const isEmpty = (v: string | string[] | undefined) =>
  v == null || (Array.isArray(v) ? v.length === 0 : v.trim() === "");

export function OrganiaInvestigacion() {
  const screens = useMemo(buildScreens, []);
  const [token, setToken] = useState("");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Enlace personal (?t=) y progreso guardado en este navegador
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("t") ?? "";
    setToken(/^[0-9a-f-]{36}$/i.test(t) ? t : "");
    try {
      const saved = JSON.parse(localStorage.getItem(`organia-inv-${t}`) ?? "null");
      if (saved?.answers) { setAnswers(saved.answers); setStep(Math.min(saved.step ?? 0, screens.length - 2)); }
    } catch { /* sin almacenamiento */ }
    // Solo en local: ?paso=N abre directamente esa pantalla (para revisar el diseño)
    const paso = Number(new URLSearchParams(window.location.search).get("paso"));
    if (process.env.NODE_ENV === "development" && paso > 0) setStep(Math.min(paso, screens.length - 1));
  }, [screens.length]);
  useEffect(() => {
    if (screens[step]?.kind === "done") return;
    try { localStorage.setItem(`organia-inv-${token}`, JSON.stringify({ answers, step })); } catch { /* sin almacenamiento */ }
  }, [answers, step, token, screens]);

  const screen = screens[step];
  const last = SECTIONS.length - 1;
  const sectionIdx = "s" in screen ? screen.s : screen.kind === "done" || screen.kind === "contacto" ? last : -1;
  const progress = (step / (screens.length - 1)) * 100;

  const get = (s: number, label: string) => answers[SECTIONS[s].key]?.[label];
  const set = (s: number, label: string, v: string | string[]) =>
    setAnswers((a) => ({ ...a, [SECTIONS[s].key]: { ...(a[SECTIONS[s].key] ?? {}), [label]: v } }));

  const goNext = () => setStep((x) => Math.min(x + 1, screens.length - 1));
  const goBack = () => setStep((x) => Math.max(x - 1, 0));
  const goDone = () => setStep(screens.length - 1);

  // La última pregunta decide: «Sí, avisadme» → pantalla de contacto; si no → se envía ya.
  const isAviso = screen.kind === "q" && screen.q.label === AVISO_LABEL;
  const wantsAviso = get(last, AVISO_LABEL) === AVISO_SI;
  const contactoValid = token !== "" || !isEmpty(get(0, IG_LABEL)) || !isEmpty(get(0, WA_LABEL));
  const canContinue =
    screen.kind === "q" ? !screen.q.required || !isEmpty(get(screen.s, screen.q.label))
    : screen.kind === "contacto" ? contactoValid : true;

  async function submit() {
    if (sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/investigacion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ t: token, username: get(0, IG_LABEL) ?? "", answers }),
      });
      if (!res.ok) throw new Error();
      try { localStorage.removeItem(`organia-inv-${token}`); } catch { /* sin almacenamiento */ }
      goDone();
    } catch {
      setError("No hemos podido enviar tus respuestas. Inténtalo de nuevo en unos segundos.");
    } finally {
      setSending(false);
    }
  }

  const sendsNow = (isAviso && !wantsAviso) || screen.kind === "contacto";
  const advance = () => { if (!canContinue) return; if (sendsNow) submit(); else goNext(); };

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const tag = (document.activeElement as HTMLElement)?.tagName;
      if (e.key === "Enter" && tag !== "TEXTAREA" && tag !== "BUTTON") advance();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  });

  const firstName = String(get(0, NAME_LABEL) ?? "").trim().split(/\s+/)[0];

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

        <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-9">
          <div className="flex items-center gap-2">
            <OrganiaMark className="h-6 w-auto" />
            <span className="font-display text-base font-semibold text-navy italic">organ-IA</span>
          </div>
          {sectionIdx >= 0 && screen.kind !== "done" && (
            <div className="truncate text-right font-data text-[0.68rem] font-medium tracking-[0.14em] text-text-dim uppercase tabular-nums">
              <span className="hidden sm:inline">{SECTIONS[sectionIdx].key.replace(/ · .*/, "")} · </span>
              0{sectionIdx + 1} / 0{SECTIONS.length}
            </div>
          )}
        </div>

        <div className={cn("relative min-h-[460px] px-6 sm:px-9", screen.kind === "done" || screen.kind === "intro" ? "pb-10" : "pb-24")}>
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
              {screen.kind === "intro" && (
                <div className="flex flex-col items-center py-8">
                  <p className="font-data text-xs font-semibold tracking-[0.22em] text-foreground/70 uppercase">
                    Investigación · 3 minutos
                  </p>
                  <h1 className="mt-5 max-w-[18ch] font-display text-[clamp(2rem,6vw,3.1rem)] leading-[1.05] font-semibold text-balance text-navy italic">
                    Ayúdanos a construir algo que de verdad te sirva
                  </h1>
                  <p className="mt-6 max-w-[44ch] text-sm text-text-muted">
                    Estamos desarrollando herramientas para estudios de interiorismo y queremos construirlas
                    con vosotros, no a ciegas. Te preguntamos por tu día a día y te enseñamos 4 ideas en las
                    que trabajamos para que nos digas si te servirían.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    <DataTag>No es una venta</DataTag>
                    <DataTag>{`${screens.filter((x) => x.kind === "q").length} preguntas rápidas`}</DataTag>
                    <DataTag>Solo para la investigación</DataTag>
                  </div>
                  <NavyButton className="mt-9" onClick={goNext}>
                    {Object.keys(answers).length ? "Continuar donde lo dejé" : "Empezar"}
                  </NavyButton>
                </div>
              )}

              {screen.kind === "contacto" && (
                <div className="flex w-full flex-col items-center py-6">
                  <Headline>¡Genial! ¿Dónde te avisamos?</Headline>
                  <p className="mt-4 max-w-[42ch] text-sm text-text-muted">
                    {token
                      ? "Ya sabemos quién eres. Si prefieres que te escribamos por WhatsApp, déjanoslo aquí."
                      : "Déjanos tu Instagram o tu WhatsApp y te escribimos cuando esté lista. Nada más."}
                  </p>
                  <div className="mt-8 flex w-full max-w-md flex-col gap-6 text-left">
                    {!token && (
                      <DataField label={IG_LABEL} value={String(get(0, IG_LABEL) ?? "")} onChange={(v) => set(0, IG_LABEL, v)} placeholder="@tuestudio" autoFocus />
                    )}
                    <DataField label={WA_LABEL} value={String(get(0, WA_LABEL) ?? "")} onChange={(v) => set(0, WA_LABEL, v)} placeholder="+34 600 000 000" />
                    <DataField label={`${NAME_LABEL} (opcional)`} value={String(get(0, NAME_LABEL) ?? "")} onChange={(v) => set(0, NAME_LABEL, v)} />
                  </div>
                  {!token && <p className="mt-4 text-xs text-text-dim">Con uno de los dos (Instagram o WhatsApp) es suficiente.</p>}
                  <NavyButton className="mt-8" disabled={!contactoValid || sending} onClick={advance}>
                    {sending ? "Enviando…" : "Enviar respuestas"}
                  </NavyButton>
                  {error && <p className="mt-4 mb-6 text-sm text-red-600">{error}</p>}
                </div>
              )}

              {screen.kind === "q" && screen.idea != null && (
                <div className="flex w-full flex-col items-center pt-6">
                  <DataTag>{`Idea ${screen.idea} de 4`}</DataTag>
                  <h2 className="mt-4 max-w-[24ch] font-display text-[clamp(1.4rem,3.8vw,2rem)] leading-tight font-semibold text-balance text-navy italic">
                    {SECTIONS[screen.s].title.replace(/^Idea \d · /, "")}
                  </h2>
                  <div className="mt-5 w-full max-w-lg border-l-[3px] border-l-electric bg-electric-dim px-5 py-4 text-left">
                    <p className="text-[0.92rem] leading-relaxed text-foreground/85">{SECTIONS[screen.s].intro}</p>
                  </div>
                </div>
              )}

              {screen.kind === "q" && (
                <QuestionScreen
                  q={screen.q}
                  value={get(screen.s, screen.q.label)}
                  onChange={(v) => {
                    set(screen.s, screen.q.label, v);
                    if (isAviso && v === AVISO_SI) setTimeout(goNext, 260);
                  }}
                  onPick={() => setTimeout(() => (isAviso ? undefined : goNext()), 260)}
                  canContinue={canContinue}
                  last={isAviso && !wantsAviso}
                  sending={sending}
                  onContinue={advance}
                  error={isAviso ? error : null}
                />
              )}

              {screen.kind === "done" && (
                <div className="flex flex-col items-center py-10">
                  <motion.div
                    initial={{ scale: 1.3, opacity: 0, rotate: -8 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 160, damping: 14 }}
                    className="flex size-20 items-center justify-center rounded-full border-2 border-gold bg-navy text-paper"
                  >
                    <Check className="size-9" strokeWidth={2.2} />
                  </motion.div>
                  <p className="mt-6 font-data text-[0.68rem] font-semibold tracking-[0.14em] text-electric uppercase">Respuestas recibidas</p>
                  <h2 className="mt-3 max-w-[22ch] font-display text-[clamp(1.6rem,4.4vw,2.4rem)] font-semibold text-balance text-navy italic">
                    ¡Mil gracias{firstName ? `, ${firstName}` : ""}!
                  </h2>
                  <p className="mt-4 max-w-[44ch] text-sm text-text-muted">
                    Tus respuestas nos ayudan a construir algo que de verdad sirva a los estudios de
                    interiorismo. Si nos has dicho que quieres probarlo, te escribiremos cuando esté listo.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {screen.kind !== "intro" && screen.kind !== "done" && (
          <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-4">
            <button
              onClick={goBack}
              aria-label="Anterior"
              className="flex size-9 items-center justify-center rounded-full border border-foreground/15 text-text-muted transition-colors hover:border-electric hover:text-navy"
            >
              <ArrowLeft className="size-4" />
            </button>
            <span className="font-data text-[0.62rem] tracking-[0.14em] text-text-dim tabular-nums">
              {Math.round(progress)}%
            </span>
            <button
              onClick={advance}
              disabled={!canContinue || sending}
              aria-label="Siguiente"
              className="flex size-9 items-center justify-center rounded-full border border-foreground/15 text-text-muted transition-colors hover:border-electric hover:text-navy disabled:cursor-not-allowed disabled:opacity-25"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function QuestionScreen({
  q, value, onChange, onPick, canContinue, last, sending, onContinue, error,
}: {
  q: Question;
  value: string | string[] | undefined;
  onChange: (v: string | string[]) => void;
  onPick: () => void;
  canContinue: boolean;
  last: boolean;
  sending: boolean;
  onContinue: () => void;
  error: string | null;
}) {
  const many = (q.options?.length ?? 0) > 6;
  const needsButton = q.type !== "single" || last;
  return (
    <div className="flex w-full flex-col items-center py-6">
      <Headline>{q.label}</Headline>
      {q.type === "multi" && <p className="mt-3 text-xs text-text-dim">Puedes elegir varias.</p>}
      {!q.required && <p className="mt-3 text-xs text-text-dim">Opcional</p>}

      {(q.type === "single" || q.type === "multi") && (
        <div className={cn("flex w-full max-w-lg flex-col", many ? "mt-7 gap-2" : "mt-9 gap-3")}>
          {q.options!.map((opt) => {
            const selected = q.type === "multi" ? Array.isArray(value) && value.includes(opt) : value === opt;
            return (
              <ChoiceCard
                key={opt}
                selected={selected}
                compact={many}
                onClick={() => {
                  if (q.type === "multi") {
                    const cur = Array.isArray(value) ? value : [];
                    onChange(selected ? cur.filter((x) => x !== opt) : [...cur, opt]);
                  } else {
                    onChange(opt);
                    onPick();
                  }
                }}
              >
                <span className="text-[0.95rem]">{opt}</span>
                {q.type === "multi" && (
                  <span className={cn("flex size-5 shrink-0 items-center justify-center rounded-[3px] border", selected ? "border-electric bg-electric text-white" : "border-foreground/20")}>
                    {selected && <Check className="size-3.5" />}
                  </span>
                )}
              </ChoiceCard>
            );
          })}
        </div>
      )}

      {q.type === "textarea" && (
        <textarea
          autoFocus
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          placeholder={q.placeholder ?? "Escribe aquí…"}
          rows={4}
          className="mt-9 w-full max-w-lg resize-none border-b-2 border-foreground/20 bg-transparent py-2 text-left text-base text-foreground outline-none placeholder:text-text-dim/60 focus:border-electric"
        />
      )}

      {q.type === "text" && (
        <div className="mt-9 w-full max-w-md text-left">
          <DataField label="Tu respuesta" value={String(value ?? "")} onChange={onChange} placeholder={q.placeholder} autoFocus />
        </div>
      )}

      {error && <p role="alert" className="mt-5 text-xs text-red-700">{error}</p>}

      {needsButton && (
        <NavyButton className="mt-9 mb-10" disabled={!canContinue || sending} onClick={onContinue}>
          {last ? (sending ? "Enviando…" : "Enviar respuestas") : !q.required && Array.isArray(value) ? "Continuar" : !q.required && !value ? "Saltar" : "Continuar"}
        </NavyButton>
      )}
    </div>
  );
}

function Headline({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="max-w-[24ch] font-display text-[clamp(1.4rem,3.8vw,2rem)] leading-snug font-semibold text-balance italic">
      {children}
    </h2>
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
  children, selected, onClick, compact,
}: {
  children: React.ReactNode;
  selected: boolean;
  onClick: () => void;
  compact?: boolean;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.15 }}
      aria-pressed={selected}
      className={cn(
        "flex items-center justify-between gap-4 border-y border-r border-foreground/10 bg-transparent px-5 text-left transition-colors",
        compact ? "py-3" : "py-4",
        selected ? "border-l-[3px] border-l-electric bg-electric-dim" : "border-l border-l-foreground/10"
      )}
    >
      {children}
    </motion.button>
  );
}

function DataField({
  label, value, onChange, placeholder, autoFocus,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-data text-[0.62rem] font-semibold tracking-[0.14em] text-text-dim uppercase">{label}</label>
      <input
        type="text"
        value={value}
        autoFocus={autoFocus}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="border-b-2 border-foreground/20 bg-transparent py-2 text-base text-foreground outline-none placeholder:text-text-dim/60 focus:border-electric"
      />
    </div>
  );
}

function NavyButton({
  children, disabled, onClick, className,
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

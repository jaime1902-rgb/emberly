# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui + Framer Motion (step transitions, spring-animated progress bar, choice-card hover).

## Users

**Launch-campaign audience (current, overrides the earlier broad-audience decision for this phase):** owners/decision-makers of aesthetic medicine, hair (capilar), or dental clinics, high average ticket, already capturing patients via WhatsApp, who feel leads slip through or that staff loses too much time answering messages manually. Not targeting the biggest clinics — targeting the clearest pain + willingness to pilot.

The earlier broad "decided-on-AI, comparing vendors" audience still describes organ-IA's eventual general positioning once past this launch campaign; record both, current campaign wins for now.

## Product Purpose

organ-IA is an AI automation studio. The site's only job is lead capture. Current campaign: **las 3 plazas del mes** — organ-IA only takes on 3 new businesses per month (focused on interior design: estudios de interiorismo, reformas, tiendas de mobiliario/decoración, freelance designers — no longer clinics) to implement (paid) its WhatsApp booking/response assistant. The funnel collects business info, pain points and how they handle patient messages today, then sends the lead straight to book a call on Calendly (https://calendly.com/organ-ia/organ-ia), where the sale happens.

> Changed 2026-11-26 at the user's direction: the earlier free 30-day pilot / case-study trade is gone. Do not reintroduce "gratis" / "sin coste" language for the implementation. The call itself is free and no-commitment.

## Positioning

organ-IA builds the automation for the clinic (done-for-you, paid). Scarcity comes from capacity: each implementation needs personal attention, so only 3 new clinics a month. Longer-term: deep technical specialization in AI/automation, custom-built agents and complex integrations rather than templated setups.

## Operating Context

Visitor is a clinic owner/manager. Funnel (6 screens, one question per screen, inside a single card — see DESIGN.md): hero (terminal-style "3 plazas" counter) → clinic type → pain point (+ message-volume follow-up) → who answers WhatsApp today → contact details (nombre, clínica, teléfono WhatsApp, ciudad) → saved to DB, then inline Calendly to book the call (name prefilled, application reference passed as `utm_content`), with a WhatsApp fallback link.

## The 3-Spots Offer — durable facts (do not alter without the user)

- **What:** organ-IA implements its WhatsApp assistant for the clinic (paid service). Only 3 new clinics accepted per month.
- **Why only 3:** each implementation needs personalized attention; quality requires limiting scope.
- **Next step:** a free, no-commitment call to review the case, what would be automated and the price.
- **The trust lock:** price is closed before starting — no surprises.
- **Target:** aesthetic/hair/dental clinics, high ticket, capturing patients via WhatsApp, leads slipping or staff overloaded.

## Capabilities and Constraints

- Applications are saved to Neon Postgres (`/api/solicitudes`), emailed via Resend, and viewable/exportable at `/admin`.
- The Calendly step's WhatsApp fallback link uses organ-IA's real number (`ORGANIA_WHATSAPP_NUMBER` in `components/organia/funnel.tsx`).
- No real client case studies exist yet. Do not present any example/illustrative content as if it were a completed real case study from this campaign.
- Cookie consent / RGPD banner is deliberately deferred to the production build; not present in the current demo.
- Spanish-only for now (no i18n).

## Brand Commitments

- Name: **organ-IA**, subtitle **AI Automation Studio**. Tagline: "Automatizamos procesos. Multiplicamos resultados."
- Mark: the studio's real horse-head logo asset (black, circuit-trace mane), extracted with a transparent background at `public/organia-mark.png`; the full lockup with wordmark lives at `public/organia-logo.png`. Not a redrawn approximation — use the real asset for the mark everywhere.
- Current visual system (palette, type, components) is recorded in `DESIGN.md`, not here — this file changed once already (an earlier tech/navy palette was fully replaced by an editorial-luxury direction) and product truth should not duplicate or re-describe it.
- Services offered for this campaign: a WhatsApp booking/response assistant. (Longer-term service line beyond the campaign — Chatbots, Voice Agents, Automatizaciones, Integraciones — still applies once past launch.)

## Evidence on Hand

None yet. No real customers, testimonials, case studies, or metrics exist. Nothing in the funnel may claim a completed real result; the offer language itself is the only "proof" on hand (a genuine, specific commitment, not a fabricated stat).

## Product Principles

- One goal per screen: move the applicant toward booking the call, never toward passive reading.
- Scarcity is real, not decorative: 3 spots, stated plainly, never inflated or fake-urgency'd.
- Radical transparency is the trust mechanic: the offer explains what it is, why it's free, why only 3, and locks pricing upfront — nothing hidden for later.
- Never present fabricated cases, clients, or metrics as real.
- Minimize friction: qualify in a handful of quick steps, not a long interrogation.

## Voice (2026-11-26, user direction)

Not a sales pitch: community tone, organ-IA as the vehicle for the business's own solution ("tú conoces tu negocio, nosotros ponemos la tecnología"). Audience is interior design businesses; pains are presupuestos, clientes que no vuelven, coordinar proveedores/obra/plazos, fotos y cambios dispersos. Talk about "estudio", "proyecto", "clientes" — never "clínicas"/"pacientes". Avoid price/ticket language in the funnel.

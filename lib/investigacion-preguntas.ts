// Preguntas de la investigación Organ-IA (generado desde el workflow de n8n:
// «Organ-IA · Lead Intelligence + Market Insights»). Las claves (sección y pregunta)
// son las que usa el análisis con IA: si cambias un texto aquí, cámbialo también allí.
// Versión corta (~3 min). Claves que el workflow lee por nombre y no deben cambiar:
// «Tu usuario de Instagram», «Nombre del estudio o profesional», «¿Cuánto te ayudaría esta idea?»
// en cada «Idea N · …» y «¿Usarías una herramienta que resolviera tus principales problemas?».

export type Question = { label: string; type: "text" | "textarea" | "single" | "multi"; options?: string[]; required: boolean; placeholder?: string };
export type Section = { key: string; title: string; intro: string | null; questions: Question[] };

const AYUDA = ["1 · Nada", "2 · Poco", "3 · Algo", "4 · Bastante", "5 · Muchísimo"];

export const SECTIONS: Section[] = [
  {
    key: "Tu estudio",
    title: "Investigación Organ-IA · Diseño de interiores",
    intro: null,
    questions: [
      { label: "Tu usuario de Instagram", type: "text", required: true, placeholder: "@tuestudio" },
      { label: "Nombre del estudio o profesional", type: "text", required: true },
      {
        label: "¿Cómo trabajas?",
        type: "single",
        options: [
          "Diseñador/a independiente",
          "Estudio de interiorismo (2–5 personas)",
          "Estudio de interiorismo (6 o más)",
          "Estudio de arquitectura",
          "Interiorismo con ejecución de obra / reformas",
          "Otro",
        ],
        required: true,
      },
      { label: "¿Cuántos proyectos llevas a la vez?", type: "single", options: ["1–2", "3–5", "6–10", "Más de 10"], required: true },
    ],
  },
  {
    key: "Tu día a día",
    title: "Tu día a día",
    intro: null,
    questions: [
      {
        label: "¿Qué procesos te consumen más tiempo?",
        type: "multi",
        options: [
          "Responder a clientes nuevos",
          "Preparar presupuestos",
          "Pedir y comparar presupuestos a proveedores",
          "Compras, pedidos y seguimiento de materiales",
          "Coordinar gremios y visitas de obra",
          "Mantener informado al cliente",
          "Organizar las tareas del equipo",
          "Documentación y entrega final",
          "Facturación y cobros",
          "Redes sociales y captación",
        ],
        required: true,
      },
      {
        label: "¿Cuántas horas a la semana se te van en tareas administrativas?",
        type: "single",
        options: ["Menos de 5", "5–10", "10–20", "Más de 20"],
        required: true,
      },
    ],
  },
  {
    key: "Idea 1 · Captación",
    title: "Idea 1 · Ningún cliente sin respuesta",
    intro: "Todo lo que te escriben por Instagram, WhatsApp, email o la web llega a un mismo sitio y recibe respuesta en minutos, aunque estés en obra. Y te dice qué clientes encajan mejor.",
    questions: [{ label: "¿Cuánto te ayudaría esta idea?", type: "single", options: AYUDA, required: true }],
  },
  {
    key: "Idea 2 · Mensajes y visitas → tareas",
    title: "Idea 2 · Mensajes y visitas de obra que se convierten en tareas",
    intro: "Lo que se habla por WhatsApp, email o en una visita de obra se convierte solo en tareas con responsable y fecha. Grabas un audio al salir de la obra y listo.",
    questions: [{ label: "¿Cuánto te ayudaría esta idea?", type: "single", options: AYUDA, required: true }],
  },
  {
    key: "Idea 3 · Cierre, entrega y posventa",
    title: "Idea 3 · Cierre, entrega y posventa sin olvidos",
    intro: "Antes de entregar, revisa que no falte nada (planos, garantías, acta, factura), prepara el dossier del cliente y luego hace el seguimiento solo: mensajes, encuestas y reseñas.",
    questions: [{ label: "¿Cuánto te ayudaría esta idea?", type: "single", options: AYUDA, required: true }],
  },
  {
    key: "Idea 4 · Cerebro del estudio",
    title: "Idea 4 · El cerebro del estudio",
    intro: "Le preguntas por mensaje «¿qué tengo pendiente en la obra de Marta?» y te responde con datos reales. Cada lunes, un informe del estudio y avisos solo cuando algo se atasca.",
    questions: [{ label: "¿Cuánto te ayudaría esta idea?", type: "single", options: AYUDA, required: true }],
  },
  {
    key: "Para terminar",
    title: "Para terminar",
    intro: null,
    questions: [
      {
        label: "Si pudieras automatizar una sola tarea mañana, ¿cuál sería?",
        type: "text",
        required: true,
        placeholder: "Con una frase basta",
      },
      {
        label: "¿Usarías una herramienta que resolviera tus principales problemas?",
        type: "single",
        options: ["Sí, sin duda", "Probablemente", "Depende del precio", "No lo creo"],
        required: true,
      },
      {
        label: "¿Cuánto estarías dispuesto a invertir al mes?",
        type: "single",
        options: ["Menos de 50 €", "50–100 €", "100–200 €", "Más de 200 €", "Prefiero no decirlo"],
        required: false,
      },
      {
        label: "¿Te gustaría probarla antes que nadie cuando esté lista?",
        type: "single",
        options: ["Sí, avisadme", "No, gracias"],
        required: false,
      },
    ],
  },
];

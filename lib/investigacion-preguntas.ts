// Preguntas de la investigación Organ-IA (generado desde el workflow de n8n:
// «Organ-IA · Lead Intelligence + Market Insights»). Las claves (sección y pregunta)
// son las que usa el análisis con IA: si cambias un texto aquí, cámbialo también allí.

export type Question = { label: string; type: "text" | "textarea" | "single" | "multi"; options?: string[]; required: boolean; placeholder?: string };
export type Section = { key: string; title: string; intro: string | null; questions: Question[] };

export const SECTIONS: Section[] = [
  {
    "key": "Tu estudio",
    "title": "Investigación Organ-IA · Diseño de interiores",
    "intro": null,
    "questions": [
      {
        "label": "Tu usuario de Instagram",
        "type": "text",
        "required": true,
        "placeholder": "@tuestudio"
      },
      {
        "label": "Nombre del estudio o profesional",
        "type": "text",
        "required": true
      },
      {
        "label": "¿Cómo trabajas?",
        "type": "single",
        "options": [
          "Diseñador/a independiente",
          "Estudio de interiorismo (2–5 personas)",
          "Estudio de interiorismo (6 o más)",
          "Estudio de arquitectura",
          "Interiorismo con ejecución de obra / reformas",
          "Otro"
        ],
        "required": true
      },
      {
        "label": "¿Cuántos proyectos llevas a la vez?",
        "type": "single",
        "options": [
          "1–2",
          "3–5",
          "6–10",
          "Más de 10"
        ],
        "required": true
      },
      {
        "label": "¿Cuántos proyectos cerráis al año, aproximadamente?",
        "type": "single",
        "options": [
          "Menos de 10",
          "10–25",
          "25–50",
          "Más de 50"
        ],
        "required": false
      },
      {
        "label": "¿Qué herramientas usas hoy?",
        "type": "multi",
        "options": [
          "WhatsApp",
          "Email",
          "Excel / Google Sheets",
          "Notion, Trello o Asana",
          "Un CRM",
          "Programa de presupuestos (Presto, Arquímedes…)",
          "AutoCAD, SketchUp, 3D…",
          "Google Drive / Dropbox",
          "Papel y libreta",
          "Ninguna en especial"
        ],
        "required": false
      },
      {
        "label": "¿Alguna otra herramienta?",
        "type": "text",
        "required": false,
        "placeholder": "Opcional"
      }
    ]
  },
  {
    "key": "Tu día a día",
    "title": "Tu día a día",
    "intro": null,
    "questions": [
      {
        "label": "¿Qué procesos te consumen más tiempo?",
        "type": "multi",
        "options": [
          "Responder a clientes nuevos",
          "Preparar presupuestos",
          "Pedir y comparar presupuestos a proveedores",
          "Compras, pedidos y seguimiento de materiales",
          "Coordinar gremios y visitas de obra",
          "Mantener informado al cliente",
          "Organizar las tareas del equipo",
          "Documentación y entrega final",
          "Facturación y cobros",
          "Redes sociales y captación"
        ],
        "required": true
      },
      {
        "label": "¿Cuántas horas a la semana se te van en tareas administrativas?",
        "type": "single",
        "options": [
          "Menos de 5",
          "5–10",
          "10–20",
          "Más de 20"
        ],
        "required": true
      },
      {
        "label": "¿Qué es lo más difícil de gestionar un proyecto?",
        "type": "textarea",
        "required": true,
        "placeholder": "Cuéntalo con tus palabras"
      },
      {
        "label": "¿Qué problemas tienes con proveedores y presupuestos?",
        "type": "textarea",
        "required": false,
        "placeholder": "Retrasos, comparar precios, cambios de última hora…"
      },
      {
        "label": "¿Cómo organizas las compras y los materiales?",
        "type": "single",
        "options": [
          "Excel o tabla propia",
          "Por email / WhatsApp con cada proveedor",
          "Con un programa específico",
          "Lo lleva otra persona",
          "Sin un sistema claro"
        ],
        "required": false
      },
      {
        "label": "¿Cómo haces el seguimiento de tus clientes?",
        "type": "single",
        "options": [
          "Con un CRM",
          "Excel o notas",
          "De memoria / por WhatsApp",
          "No hago un seguimiento ordenado"
        ],
        "required": false
      },
      {
        "label": "Del 1 al 5, ¿cuánto te cuesta tenerlo todo bajo control?",
        "type": "single",
        "options": [
          "1 · Nada",
          "2 · Poco",
          "3 · Algo",
          "4 · Bastante",
          "5 · Muchísimo"
        ],
        "required": true
      }
    ]
  },
  {
    "key": "Idea 1 · Captación",
    "title": "Idea 1 · Ningún cliente sin respuesta",
    "intro": "Imagina que cada persona que te escribe —por Instagram, WhatsApp, email o la web— entra sola en un mismo sitio y recibe respuesta en minutos, aunque estés en obra. La IA detecta qué tipo de proyecto es y su presupuesto, y te dice cuáles encajan mejor para que llames primero a esos.",
    "questions": [
      {
        "label": "¿Te pasa que tardas en responder o se te escapa algún cliente?",
        "type": "single",
        "options": [
          "Sí, a menudo",
          "A veces",
          "Casi nunca"
        ],
        "required": true
      },
      {
        "label": "¿Por dónde te llegan los clientes?",
        "type": "multi",
        "options": [
          "Instagram",
          "WhatsApp",
          "Email",
          "Web",
          "Recomendaciones",
          "Houzz u otros portales",
          "Otro"
        ],
        "required": false
      },
      {
        "label": "¿Cuánto te ayudaría esta idea?",
        "type": "single",
        "options": [
          "1 · Nada",
          "2 · Poco",
          "3 · Algo",
          "4 · Bastante",
          "5 · Muchísimo"
        ],
        "required": true
      },
      {
        "label": "¿Qué cambiarías o añadirías?",
        "type": "textarea",
        "required": false,
        "placeholder": "Opcional"
      }
    ]
  },
  {
    "key": "Idea 2 · Mensajes y visitas → tareas",
    "title": "Idea 2 · Mensajes y visitas de obra que se convierten en tareas",
    "intro": "Lo que se habla por WhatsApp, email o en una visita de obra se convierte solo en tareas con responsable y fecha. Grabas un audio al salir de la obra y te llega la lista de tareas para aprobarla con un toque. Nada se queda en «ya te lo dije por WhatsApp».",
    "questions": [
      {
        "label": "¿Se te pierden cosas entre WhatsApp, emails y visitas?",
        "type": "single",
        "options": [
          "Sí, a menudo",
          "A veces",
          "Casi nunca"
        ],
        "required": true
      },
      {
        "label": "¿Cómo apuntas lo que se decide en una visita de obra?",
        "type": "single",
        "options": [
          "Notas en el móvil",
          "En una libreta",
          "Audios o fotos sueltas",
          "En un programa",
          "No lo apunto"
        ],
        "required": false
      },
      {
        "label": "¿Cuánto te ayudaría esta idea?",
        "type": "single",
        "options": [
          "1 · Nada",
          "2 · Poco",
          "3 · Algo",
          "4 · Bastante",
          "5 · Muchísimo"
        ],
        "required": true
      },
      {
        "label": "¿Qué cambiarías o añadirías?",
        "type": "textarea",
        "required": false,
        "placeholder": "Opcional"
      }
    ]
  },
  {
    "key": "Idea 3 · Cierre, entrega y posventa",
    "title": "Idea 3 · Cierre, entrega y posventa sin olvidos",
    "intro": "Antes de entregar una obra, el sistema revisa que no falte nada: planos finales, boletín eléctrico, garantías, acta de entrega, factura… Te prepara el dossier para el cliente y, después, hace el seguimiento solo: un mensaje a la semana, una encuesta al mes y avisos antes de que venzan las garantías. De ahí salen las reseñas y las recomendaciones.",
    "questions": [
      {
        "label": "¿Te cuesta reunir toda la documentación al cerrar una obra?",
        "type": "single",
        "options": [
          "Sí, a menudo",
          "A veces",
          "Casi nunca"
        ],
        "required": true
      },
      {
        "label": "¿Haces seguimiento al cliente después de entregar?",
        "type": "single",
        "options": [
          "Sí, siempre",
          "A veces",
          "Casi nunca"
        ],
        "required": false
      },
      {
        "label": "¿Cuánto te ayudaría esta idea?",
        "type": "single",
        "options": [
          "1 · Nada",
          "2 · Poco",
          "3 · Algo",
          "4 · Bastante",
          "5 · Muchísimo"
        ],
        "required": true
      },
      {
        "label": "¿Qué cambiarías o añadirías?",
        "type": "textarea",
        "required": false,
        "placeholder": "Opcional"
      }
    ]
  },
  {
    "key": "Idea 4 · Cerebro del estudio",
    "title": "Idea 4 · El cerebro del estudio",
    "intro": "Un asistente al que preguntas por mensaje «¿qué tengo pendiente en la obra de Marta?» y te responde con los datos reales del estudio. Cada lunes te llega un informe de clientes, ventas y proyectos, y solo te avisa cuando algo se atasca: un cliente sin respuesta, una tarea vencida o una obra con retraso.",
    "questions": [
      {
        "label": "¿Te cuesta saber de un vistazo cómo va todo el estudio?",
        "type": "single",
        "options": [
          "Sí, a menudo",
          "A veces",
          "Casi nunca"
        ],
        "required": true
      },
      {
        "label": "¿Cuánto te ayudaría esta idea?",
        "type": "single",
        "options": [
          "1 · Nada",
          "2 · Poco",
          "3 · Algo",
          "4 · Bastante",
          "5 · Muchísimo"
        ],
        "required": true
      },
      {
        "label": "¿Qué cambiarías o añadirías?",
        "type": "textarea",
        "required": false,
        "placeholder": "Opcional"
      }
    ]
  },
  {
    "key": "Para terminar",
    "title": "Para terminar",
    "intro": null,
    "questions": [
      {
        "label": "Si pudieras automatizar una sola tarea mañana, ¿cuál sería?",
        "type": "textarea",
        "required": true
      },
      {
        "label": "¿Qué funcionalidades te parecen más interesantes?",
        "type": "multi",
        "options": [
          "Respuesta automática a clientes nuevos",
          "Saber qué clientes encajan mejor",
          "Tareas automáticas desde WhatsApp y audios",
          "Seguimiento de proveedores y pedidos",
          "Presupuestos más rápidos",
          "Checklist y dossier de entrega",
          "Posventa y reseñas automáticas",
          "Asistente que responde sobre el estudio",
          "Informe semanal y avisos"
        ],
        "required": true
      },
      {
        "label": "¿Usarías una herramienta que resolviera tus principales problemas?",
        "type": "single",
        "options": [
          "Sí, sin duda",
          "Probablemente",
          "Depende del precio",
          "No lo creo"
        ],
        "required": true
      },
      {
        "label": "¿Cuánto estarías dispuesto a invertir al mes?",
        "type": "single",
        "options": [
          "Menos de 50 €",
          "50–100 €",
          "100–200 €",
          "Más de 200 €",
          "Prefiero no decirlo"
        ],
        "required": false
      },
      {
        "label": "¿Te gustaría probarla antes que nadie cuando esté lista?",
        "type": "single",
        "options": [
          "Sí, avisadme",
          "No, gracias"
        ],
        "required": false
      },
      {
        "label": "¿Algo más que quieras contarnos?",
        "type": "textarea",
        "required": false,
        "placeholder": "Opcional"
      }
    ]
  }
];

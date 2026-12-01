import type { Area, Credential, Faq, Plan, Stat, Testimonial, TimelineStep } from "@/types";

export const areas: Area[] = [
  {
    key: "ansiedad",
    title: "Ansiedad",
    text: "Cuando la mente no se apaga: preocupación constante, opresión en el pecho, ataques de pánico o noches dando vueltas en la cama.",
    signs: ["Insomnio", "Pensamientos que se repiten", "Ataques de pánico"],
    tone: "sage",
    icon: "M6 20c4-5 8-5 12 0s8 5 12 0 8-5 12 0M6 30c4-5 8-5 12 0s8 5 12 0 8-5 12 0",
  },
  {
    key: "depresion",
    title: "Depresión",
    text: "Un cansancio que no se va durmiendo, perder el interés por lo que antes disfrutabas, sentir que la vida está en pausa.",
    signs: ["Desgano", "Aislamiento", "Llanto frecuente"],
    tone: "sand",
    icon: "M14 30h20a7 7 0 0 0 0-14 10 10 0 0 0-19-2 8 8 0 0 0-1 16zM18 36l-2 5M26 36l-2 5M34 36l-2 5",
  },
  {
    key: "pareja",
    title: "Terapia de pareja",
    text: "Discusiones que se repiten, distancia, una infidelidad o una decisión difícil. Trabajamos con los dos, sin buscar culpables.",
    signs: ["Comunicación", "Celos", "Separación"],
    tone: "terra",
    icon: "M28 24a10 10 0 1 1-20 0 10 10 0 1 1 20 0zM40 24a10 10 0 1 1-20 0 10 10 0 1 1 20 0z",
  },
  {
    key: "duelo",
    title: "Duelo",
    text: "La muerte de alguien cercano, una ruptura o haber dejado tu país. Acompaño el proceso a tu ritmo, sin plazos para “estar bien”.",
    signs: ["Pérdida de un familiar", "Ruptura", "Migración"],
    tone: "terra",
    icon: "M12 36C12 20 22 10 38 10c0 16-10 26-26 26zM12 36l14-14",
  },
  {
    key: "autoestima",
    title: "Autoestima",
    text: "La voz interna que exige demasiado, la dificultad para decir que no o la sensación de nunca ser suficiente.",
    signs: ["Autoexigencia", "Poner límites", "Comparación"],
    tone: "sand",
    icon: "M24 40V22M24 26c0-7-5-12-12-12 0 7 5 12 12 12zM24 22c0-6 4-10 11-10 0 6-4 10-11 10zM14 40h20",
  },
  {
    key: "estres",
    title: "Estrés laboral",
    text: "Jornadas que se alargan, irritabilidad, el domingo por la tarde con angustia. Revisamos límites, carga de trabajo y descanso.",
    signs: ["Burnout", "Irritabilidad", "Domingos difíciles"],
    tone: "sage",
    icon: "M40 24a16 16 0 1 1-32 0 16 16 0 1 1 32 0zM24 14v10l7 5",
  },
];

export const credentials: Credential[] = [
  { year: "2013", title: "Licenciatura en Psicología", place: "Pontificia Universidad Católica del Perú" },
  { year: "2017", title: "Maestría en Psicología Clínica y de la Salud", place: "Universidad Peruana Cayetano Heredia" },
  { year: "2019", title: "Certificación en Terapia Cognitivo-Conductual", place: "Beck Institute, modalidad virtual" },
  { year: "2022", title: "Terapia Focalizada en la Emoción para parejas", place: "Formación clínica de 120 horas" },
];

export const stats: Stat[] = [
  { value: 12, label: "años de práctica clínica" },
  { value: 900, suffix: "+", label: "personas acompañadas" },
  { value: 24, suffix: " h", label: "máximo para responderte" },
];

export const firstSession: TimelineStep[] = [
  {
    moment: "Antes",
    title: "Me escribes y coordinamos",
    text: "Por WhatsApp o con el formulario de abajo. Te envío un cuestionario corto (unos 5 minutos) y, si es online, el enlace privado de la videollamada.",
  },
  {
    moment: "Minutos 0 a 10",
    title: "Encuadre y confidencialidad",
    text: "Te explico cómo trabajo, qué pasa con lo que me cuentas y en qué casos la ley me obliga a romper la confidencialidad. Son muy pocos.",
  },
  {
    moment: "Minutos 10 a 40",
    title: "Hablamos de lo que te trae",
    text: "Tú eliges por dónde empezar. Te pregunto por tu historia, tus rutinas y lo que ya has intentado. No hace falta tenerlo todo claro.",
  },
  {
    moment: "Minutos 40 a 50",
    title: "Una propuesta, no un compromiso",
    text: "Te digo qué podemos trabajar, con qué frecuencia y por cuánto tiempo aproximado. Decides con calma si seguimos.",
  },
];

export const plans: Plan[] = [
  {
    key: "presencial",
    name: "Sesión presencial",
    price: 160,
    duration: "50 min",
    where: "Consultorio en Miraflores",
    features: [
      "Sala privada con aislamiento acústico",
      "Agua, té y pañuelos, siempre a la mano",
      "Estacionamiento en Calle Schell (S/ 6 la hora)",
    ],
  },
  {
    key: "online",
    name: "Sesión online",
    price: 140,
    duration: "50 min",
    where: "Google Meet o Zoom",
    featured: true,
    features: [
      "Desde cualquier ciudad del Perú o del extranjero",
      "Enlace privado y distinto para cada sesión",
      "Mismo enfoque y duración que en consultorio",
    ],
  },
  {
    key: "pareja",
    name: "Terapia de pareja",
    price: 220,
    duration: "75 min",
    where: "Presencial u online",
    features: [
      "Primera sesión con ambos",
      "Una sesión individual con cada uno",
      "Acuerdos y plan de trabajo por escrito",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    quote: "Llegué pensando que lo mío era “solo estrés”. En ocho sesiones entendí de dónde venían los ataques de pánico y, sobre todo, qué hacer cuando empiezan.",
    initials: "C. M.",
    detail: "31 años · Ansiedad",
  },
  {
    quote: "Lo que más valoro es que nunca sentí apuro. Pude hablar de mi mamá recién en la cuarta sesión y estuvo bien así.",
    initials: "R. T.",
    detail: "46 años · Duelo",
  },
  {
    quote: "Llegamos casi decididos a separarnos. Seguimos juntos, pero lo importante es que ahora discutimos sin herirnos.",
    initials: "A. y J.",
    detail: "38 y 40 años · Pareja",
  },
  {
    quote: "Hago las sesiones online desde Arequipa, a la hora del almuerzo. Pensé que por pantalla no iba a funcionar y funcionó.",
    initials: "L. P.",
    detail: "27 años · Estrés laboral",
  },
  {
    quote: "Me ayudó a dejar de pedir perdón por todo. Parece poco, pero cambió la forma en que me trato.",
    initials: "G. V.",
    detail: "35 años · Autoestima",
  },
];

export const faqs: Faq[] = [
  {
    question: "¿Cuántas sesiones voy a necesitar?",
    answer: "Depende del motivo. Para ansiedad o estrés laboral, la mayoría de procesos dura entre 10 y 16 sesiones semanales; un duelo o temas de autoestima pueden tomar más. En la primera sesión te doy un estimado y lo revisamos juntos cada mes.",
  },
  {
    question: "¿Lo que cuento es confidencial?",
    answer: "Sí. Lo que hablamos queda entre nosotros, según el Código de Ética del Colegio de Psicólogos del Perú. Las únicas excepciones son situaciones de riesgo grave para tu vida o la de otra persona, y te las explico desde el inicio.",
  },
  {
    question: "¿La terapia online funciona igual?",
    answer: "Para la mayoría de motivos de consulta, sí: los estudios muestran resultados comparables. Solo necesitas un lugar donde puedas hablar sin que te escuchen y una conexión estable. Si la llamada se corta, te llamo por teléfono.",
  },
  {
    question: "¿Qué pasa si no puedo asistir?",
    answer: "Puedes reprogramar sin costo avisando con 24 horas de anticipación. Si avisas después, la sesión se cobra, salvo emergencias.",
  },
  {
    question: "¿Trabajas con seguros o EPS?",
    answer: "No tengo convenio directo, pero emito recibo por honorarios electrónico. Varias EPS reembolsan parte del costo de la terapia psicológica según tu plan; consulta con la tuya antes de empezar.",
  },
  {
    question: "¿Atiendes a adolescentes?",
    answer: "Atiendo desde los 16 años, con autorización de madre, padre o apoderado. Para menores de 16 te puedo recomendar colegas que trabajan con niños y adolescentes.",
  },
  {
    question: "¿Y si estoy pasando por una crisis ahora mismo?",
    answer: "Este consultorio no atiende emergencias. Llama gratis a la Línea 113, opción 5 (salud mental del MINSA), disponible las 24 horas, o acude a la emergencia del hospital más cercano.",
  },
];

export const booking = {
  reasons: [...areas.map((a) => a.title), "Aún no lo sé"],
  modes: [
    { key: "Presencial", price: 160, detail: "Calle Schell 343, Miraflores" },
    { key: "Online", price: 140, detail: "Videollamada por Google Meet o Zoom" },
  ],
  hours: {
    weekday: ["9:00", "10:00", "11:30", "16:00", "17:30", "19:00"],
    saturday: ["9:00", "10:00", "11:30"],
  },
} as const;

/**
 * CONFIGURACIÓN CENTRAL - Hospital Clínico Veterinario Limache (HCV Limache)
 * Datos oficiales extraídos de Instagram @hcvlimache y fuentes oficiales del negocio.
 * Este archivo es la única fuente de verdad para personalizar el sitio en 5 minutos.
 */

// ========== DATOS INSTITUCIONALES ==========
export const SITE_NAME = "Hospital Clínico Veterinario Limache"
export const SITE_SHORT_NAME = "HCV Limache"
export const SITE_TAGLINE = "Más de 6 años cuidando mascotas en Limache"
export const SITE_DESCRIPTION =
  "Atención veterinaria integral con urgencias nocturnas 20:00 a 08:00 hrs. Más de 6 años de trayectoria en Limache, Valparaíso."

// ========== DIRECCIÓN OFICIAL ==========
export const ADDRESS = {
  street: "República 1985",
  locals: "Local 1 y 2",
  city: "Limache",
  region: "Valparaíso",
  country: "Chile",
  full: "República 1985, Local 1 y 2, Limache, Valparaíso, Chile",
  reference: "Sector Av. República, Limache (fácil acceso y estacionamiento)",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.+Republica+1985,+Limache,+Valparaiso,+Chile",
  wazeUrl: "https://waze.com/ul?q=Av.%20Republica%201985%20Limache",
}

// ========== CONTACTO OFICIAL ==========
export const CONTACT = {
  whatsapp: "+56 9 8837 3192",
  whatsappFormatted: "+56 988373192",
  whatsappUrl: "https://wa.me/56988373192",
  instagram: "@hcvlimache",
  instagramUrl: "https://www.instagram.com/hcvlimache/?hl=es",
  email: "contacto@veterinarialimache.cl",
  phone: "+56 9 8837 3192",
}

// ========== HORARIOS OFICIALES ==========
export const SCHEDULE = {
  // Atención diurna Lunes a Domingo
  dayOpen: "09:30",
  dayClose: "19:30",
  dayMorning: "09:30 - 13:30",
  dayAfternoon: "15:00 - 19:30",
  // Colación
  lunchStart: "13:30",
  lunchEnd: "15:00",
  lunchNote: "Clínica cerrada por colación de nuestro equipo",
  // Urgencias nocturnas
  emergencyStart: "20:00",
  emergencyEnd: "08:00",
  emergencyNote: "Urgencias nocturnas todos los días",
}

// ========== PALETA DE COLORS IDENTIDAD ==========
export const COLORS = {
  primary: "#0D3B66", // Azul Clínico Profundo
  secondary: "#1D70B8", // Celeste Institucional
  accent: "#F59E0B", // Ámbar/Dorado urgencias
  white: "#F8FAFC", // Blanco Clínico
}

// ========== SERVICIOS OFICIALES ==========
export const SERVICES = [
  {
    id: "1",
    title: "Consultas Médicas",
    description: "Evaluación clínica completa y preventiva para perros y gatos con atención personalizada.",
    icon: "Stethoscope",
    color: "primary",
    whatsappMessage: "Hola HCV Limache, quiero agendar una consulta médica para mi mascota. Por favor indíquenme disponibilidad de horarios.",
  },
  {
    id: "2",
    title: "Radiografías",
    description: "Diagnóstico por imágenes con equipo de rayos X para evaluación ósea y torácica.",
    icon: "Microscope",
    color: "secondary",
    whatsappMessage: "Hola HCV Limache, necesito información sobre servicio de radiografías para mi mascota.",
  },
  {
    id: "3",
    title: "Ecografías",
    description: "Ecografía veterinaria para diagnóstico de abdomen, tórax y control de gestación.",
    icon: "Camera",
    color: "primary",
    whatsappMessage: "Hola HCV Limache, quiero agendar una ecografía para mi mascota.",
  },
  {
    id: "4",
    title: "Hospitalización",
    description: "Internación y cuidados intensivos para pacientes que requieren atención médica continua y monitoreo.",
    icon: "Bed",
    color: "secondary",
    whatsappMessage: "Hola HCV Limache, consulto por servicio de hospitalización para mi mascota.",
  },
  {
    id: "5",
    title: "Especialidades",
    description: "Atención en especialidades veterinarias con equipo multidisciplinario para casos complejos.",
    icon: "User",
    color: "primary",
    whatsappMessage: "Hola HCV Limache, necesito una consulta de especialidad para mi mascota.",
  },
  {
    id: "6",
    title: "Atención a Domicilio",
    description: "Visitas veterinarias a domicilio para consultas y seguimiento en la comodidad de tu hogar.",
    icon: "Home",
    color: "secondary",
    whatsappMessage: "Hola HCV Limache, quiero solicitar atención veterinaria a domicilio.",
  },
  {
    id: "7",
    title: "Urgencias Nocturnas",
    description: "Atención de emergencias veterinarias de 20:00 a 08:00 hrs todos los días.",
    icon: "AlertCircle",
    color: "accent",
    whatsappMessage: "Hola HCV Limache, es una URGENCIA NOCTURNA. Necesito atención veterinaria inmediata para mi mascota.",
  },
]

// ========== SEÑALES DE ALERTA (educativo) ==========
export const ALERT_SIGNALS = [
  {
    id: "1",
    title: "Signos urinarios en gatos",
    description: "Si tu gato va seguido al arenero, hace poco orina o se lame excesivamente los genitales, puede ser obstrucción urinaria (emergencia).",
    icon: "Droplet",
    color: "accent",
    whatsappMessage: "Hola HCV Limache, mi gato tiene signos urinarios (va seguido al arenero, orina poco). ¿Es urgente? Necesito orientación.",
  },
  {
    id: "2",
    title: "Vómitos y decaimiento (Parvovirus)",
    description: "Cachorros con vómitos, diarrea con sangre, decaimiento y falta de apetito pueden tener parvovirus. ¡Es una emergencia vital!",
    icon: "AlertTriangle",
    color: "accent",
    whatsappMessage: "Hola HCV Limache, mi cachorro tiene vómitos, diarrea con sangre y decaimiento. Sospecho de parvovirus. ¿Puedo llevarlo de urgencia?",
  },
  {
    id: "3",
    title: "Espigas de primavera",
    description: "Las espigas pueden entrar en oídos, ojos, nariz o patas de perros y gatos causando infecciones graves si no se retiran a tiempo.",
    icon: "Leaf",
    color: "secondary",
    whatsappMessage: "Hola HCV Limache, creo que mi mascota tiene una espiga clavada en el oído/ojo/patas. ¿Me pueden atender?",
  },
  {
    id: "4",
    title: "Golpes de calor",
    description: "Jadeo excesivo, encías rojas, vómitos y desmayo en días calurosos pueden indicar golpe de calor. Enfria y ven de inmediato.",
    icon: "Sun",
    color: "accent",
    whatsappMessage: "Hola HCV Limache, mi mascota muestra signos de golpe de calor (jadeo, encías rojas). ¿Qué debo hacer?",
  },
  {
    id: "5",
    title: "Dolor articular / Artrosis",
    description: "Perros mayores que se cuesta levantarse, evitan escalas o cojean pueden tener artrosis. Hay tratamientos que mejoran su calidad de vida.",
    icon: "Bone",
    color: "secondary",
    whatsappMessage: "Hola HCV Limache, mi perro mayor tiene dificultad para caminar y se cuesta levantarse. Quiero una consulta para evaluar artrosis.",
  },
]

// ========== TESTIMONIOS ==========
export const TESTIMONIALS = [
  {
    id: "1",
    text: "Excelente atención y muy profesionales. Llevamos a nuestra perra con una urgencia nocturna y nos atendieron de inmediato. ¡Muy recomendado!",
    author: "Carmen M.",
    location: "Limache",
    rating: 5,
  },
  {
    id: "2",
    text: "Más de 6 años confiando en ellos. El equipo es cariñoso con nuestras mascotas y siempre nos explican todo con claridad.",
    author: "Roberto L.",
    location: "Olmué",
    rating: 5,
  },
  {
    id: "3",
    text: "Atención a domicilio espectacular. No tuvimos que llevar al gato al clinic y el veterinario fue muy amable y profesional.",
    author: "Patricia S.",
    location: "Villa Alemana",
    rating: 5,
  },
]

// ========== FAQS ==========
export const FAQS = [
  {
    id: "1",
    question: "¿Atienden sin hora previa en horario diurno?",
    answer: "Sí, atendemos sin hora previa de 09:30 a 13:30 y de 15:00 a 19:30 hrs. Para procedimientos y cirugías es recomendable agendar con anticipación.",
  },
  {
    id: "2",
    question: "¿A qué hora están cerrados por colación?",
    answer: "La clínica cierra de 13:30 a 15:00 hrs por colación de nuestro equipo. Te recomendamos evitar viajar en ese horario.",
  },
  {
    id: "3",
    question: "¿Atienden urgencias nocturnas?",
    answer: "Sí, contamos con servicio de urgencias nocturnas de 20:00 a 08:00 hrs todos los días, incluidos fines de semana y feriados.",
  },
  {
    id: "4",
    question: "¿Qué servicios ofrecen?",
    answer: "Consultas médicas, radiografías, ecografías, hospitalización, especialidades, atención a domicilio y urgencias nocturnas.",
  },
  {
    id: "5",
    question: "¿Dónde están exactamente y hay estacionamiento?",
    answer: "Estamos en República 1985, Local 1 y 2, Limache, Valparaíso, Chile. Contamos con fácil acceso y estacionamiento en la zona.",
  },
]

// ========== IMÁGENES (Unsplash con fallback) ==========
export const IMAGES = {
  hero:
    "https://images.unsplash.com/photo-1583511655450-23989090a76e?w=1600&h=900&fit=crop",
  heroAlt: "Hospital Clínico Veterinario Limache - Atención veterinaria profesional",
  clinic:
    "https://images.unsplash.com/photo-1552660717-b9f851f5b430?w=800&h=600&fit=crop",
  clinicAlt: "Clínica veterinaria moderna con recepción limpia",
  vetDog:
    "https://images.unsplash.com/photo-1552048913-74749186266e?w=800&h=600&fit=crop",
  vetDogAlt: "Médico veterinario examinando perro con estetoscopio",
  vetCat:
    "https://images.unsplash.com/photo-1576091160550-2173dba70077?w=800&h=600&fit=crop",
  vetCatAlt: "Médico veterinario examinando gato",
  emergency:
    "https://images.unsplash.com/photo-1570506172483-6227566215dd?w=800&h=600&fit=crop",
  emergencyAlt: "Urgencias veterinarias nocturnas",
}

// Comentario para el cliente: reemplazar IMAGES.hero por foto real de la fachada de República 1985, Local 1 y 2, Limache
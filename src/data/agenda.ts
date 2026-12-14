export interface BookableService {
  id: string;
  label: string;
  category: string;
  priceLabel: string;
  durationMinutes: number;
}

/**
 * Horarios reales de atención por día de la semana (0 = domingo .. 6 = sábado).
 * Se generan turnos cada 1 hora dentro del rango horario del salón.
 */
export const WEEKDAY_SLOTS: Record<number, string[]> = {
  0: [], // Domingo cerrado
  1: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"], // Lunes 10–19
  2: ["15:00", "16:00", "17:00", "18:00"], // Martes 15–19
  3: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"], // Miércoles 10–19
  4: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"], // Jueves 10–19
  5: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"], // Viernes 10–19
  6: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"], // Sábado 10–19
};

/**
 * Días cerrados o con agenda completa configurables desde datos (formato YYYY-MM-DD).
 * Cuando un día figura acá o se ocupan todos sus turnos, el calendario lo marca sin disponibilidad.
 */
export const BLOCKED_DATES: string[] = [];

/**
 * Turnos ocupados configurables desde datos por fecha (YYYY-MM-DD -> ["10:00", ...]).
 */
export const PREBOOKED_SLOTS: Record<string, string[]> = {};

export const BOOKABLE_SERVICES: BookableService[] = [
  { id: "corte-dama", label: "Corte dama", category: "Peluquería y color", priceLabel: "$750", durationMinutes: 60 },
  { id: "corte-cerquillo", label: "Corte de cerquillo", category: "Peluquería y color", priceLabel: "$250", durationMinutes: 30 },
  { id: "corte-hombre", label: "Corte hombre", category: "Peluquería y color", priceLabel: "$390", durationMinutes: 30 },
  { id: "corte-hombre-barba", label: "Corte hombre y barba", category: "Peluquería y color", priceLabel: "$550", durationMinutes: 45 },
  { id: "oferta-color-corte", label: "Oferta lun–mié: Color en raíces + corte + lavado y brushing", priceLabel: "$1.920", category: "Ofertas", durationMinutes: 120 },
  { id: "oferta-color-brushing", label: "Oferta lun–mié: Color en raíces + lavado y brushing", priceLabel: "$1.320", category: "Ofertas", durationMinutes: 90 },
  { id: "oferta-lavado-corte", label: "Oferta lun–mié: Lavado + corte y brushing", priceLabel: "$980", category: "Ofertas", durationMinutes: 60 },
  { id: "color-raices", label: "Color en raíces", category: "Peluquería y color", priceLabel: "Desde $990", durationMinutes: 90 },
  { id: "balayage", label: "Balayage / Claritos", category: "Peluquería y color", priceLabel: "Desde $2.500", durationMinutes: 150 },
  { id: "brushing", label: "Brushing", category: "Peluquería y color", priceLabel: "Desde $450", durationMinutes: 45 },
  { id: "peinados-trenzas", label: "Peinados / trenzas", category: "Peluquería y color", priceLabel: "Desde $1.200", durationMinutes: 60 },
  { id: "maquillaje", label: "Maquillaje social o de novia", category: "Peluquería y color", priceLabel: "Desde $1.200", durationMinutes: 60 },
  { id: "botox", label: "Botox capilar", category: "Tratamientos capilares", priceLabel: "$1.300", durationMinutes: 90 },
  { id: "brushing-progresivo", label: "Brushing progresivo", category: "Tratamientos capilares", priceLabel: "Desde $1.200", durationMinutes: 120 },
  { id: "hidrocauterizacion", label: "Hidrocauterización", category: "Tratamientos capilares", priceLabel: "$3.050", durationMinutes: 90 },
  {
    id: "tratamiento-expres",
    label: "Tratamiento exprés (ampollas, argán o caviar)",
    category: "Tratamientos capilares",
    priceLabel: "Desde $480",
    durationMinutes: 30,
  },
  { id: "manicura", label: "Manicura o esmaltado semipermanente", category: "Uñas y podología", priceLabel: "Desde $450", durationMinutes: 60 },
  { id: "podologia", label: "Podología (M.S.P.)", category: "Uñas y podología", priceLabel: "$810", durationMinutes: 45 },
  { id: "cejas-pestanas", label: "Cejas en henna / Pestañas en ramilletes", category: "Cejas y pestañas", priceLabel: "Desde $990", durationMinutes: 60 },
  { id: "facial-punta-diamante", label: "Limpieza facial / Punta de diamante", category: "Faciales y corporales", priceLabel: "Desde $850", durationMinutes: 60 },
  { id: "masaje-silla", label: "Masaje en silla (20 min)", category: "Faciales y corporales", priceLabel: "$630", durationMinutes: 30 },
  {
    id: "corporales",
    label: "Tratamientos corporales (electrodos, crioterapia o yesoterapia)",
    category: "Faciales y corporales",
    priceLabel: "Desde $480",
    durationMinutes: 60,
  },
  { id: "depilacion", label: "Depilación descartable", category: "Depilación", priceLabel: "Desde $230", durationMinutes: 30 },
];

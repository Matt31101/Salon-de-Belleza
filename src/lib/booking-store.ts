import { BLOCKED_DATES, PREBOOKED_SLOTS, WEEKDAY_SLOTS } from "@/data/agenda";

export interface StoredBooking {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  serviceId: string;
  serviceLabel: string;
  priceLabel: string;
  clientName: string;
  createdAt: string;
}

export interface AgendaState {
  bookings: StoredBooking[];
  blockedDates: string[];
}

export type DayAvailabilityStatus = "past" | "closed" | "full" | "low" | "available";

export interface TimeSlotStatus {
  time: string;
  available: boolean;
  bookedBy?: string;
}

const STORAGE_KEY = "maira-estilista-agenda-v1";
const SERVER_SNAPSHOT: AgendaState = { bookings: [], blockedDates: [...BLOCKED_DATES] };

let cachedRaw: string | null | undefined;
let cachedState: AgendaState = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDateKey(dateKey: string): Date {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatLongDateEs(dateKey: string): string {
  const date = parseDateKey(dateKey);
  return new Intl.DateTimeFormat("es-UY", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

export function getServerAgendaSnapshot(): AgendaState {
  return SERVER_SNAPSHOT;
}

export function getAgendaSnapshot(): AgendaState {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedState;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedState = SERVER_SNAPSHOT;
      return cachedState;
    }
    const parsed = JSON.parse(raw) as Partial<AgendaState>;
    const bookings = Array.isArray(parsed.bookings) ? parsed.bookings : [];
    const customBlocked = Array.isArray(parsed.blockedDates) ? parsed.blockedDates : [];
    const mergedBlocked = Array.from(new Set([...BLOCKED_DATES, ...customBlocked]));
    cachedState = { bookings, blockedDates: mergedBlocked };
    return cachedState;
  } catch {
    return SERVER_SNAPSHOT;
  }
}

export function subscribeAgenda(callback: () => void): () => void {
  listeners.add(callback);
  if (typeof window === "undefined") {
    return () => {
      listeners.delete(callback);
    };
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cachedRaw = undefined;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function persistAgendaState(state: AgendaState): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(state);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedState = state;
  } catch {
    cachedState = state;
  }
  listeners.forEach((listener) => listener());
}

export function getDaySlots(dateKey: string, state: AgendaState): TimeSlotStatus[] {
  const date = parseDateKey(dateKey);
  const weekday = date.getDay();
  const baseSlots = WEEKDAY_SLOTS[weekday] ?? [];

  if (baseSlots.length === 0 || state.blockedDates.includes(dateKey)) {
    return [];
  }

  const prebooked = new Set(PREBOOKED_SLOTS[dateKey] ?? []);
  const bookingsForDay = state.bookings.filter((b) => b.date === dateKey);
  const bookedMap = new Map(bookingsForDay.map((b) => [b.time, b.clientName]));

  return baseSlots.map((time) => {
    const bookedName = bookedMap.get(time);
    const isOccupied = prebooked.has(time) || Boolean(bookedName);
    return {
      time,
      available: !isOccupied,
      bookedBy: bookedName,
    };
  });
}

export function getDayStatus(
  dateKey: string,
  todayKey: string,
  state: AgendaState
): { status: DayAvailabilityStatus; freeCount: number; totalCount: number } {
  if (dateKey < todayKey) {
    return { status: "past", freeCount: 0, totalCount: 0 };
  }
  const date = parseDateKey(dateKey);
  const weekday = date.getDay();
  const baseSlots = WEEKDAY_SLOTS[weekday] ?? [];

  if (baseSlots.length === 0) {
    return { status: "closed", freeCount: 0, totalCount: 0 };
  }

  if (state.blockedDates.includes(dateKey)) {
    return { status: "full", freeCount: 0, totalCount: baseSlots.length };
  }

  const slots = getDaySlots(dateKey, state);
  const freeCount = slots.filter((s) => s.available).length;

  if (freeCount === 0) {
    return { status: "full", freeCount: 0, totalCount: slots.length };
  }
  if (freeCount <= 2) {
    return { status: "low", freeCount, totalCount: slots.length };
  }
  return { status: "available", freeCount, totalCount: slots.length };
}

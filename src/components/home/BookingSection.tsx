"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import FadeContent from "@/components/react-bits/FadeContent/FadeContent";
import { BOOKABLE_SERVICES } from "@/data/agenda";
import { BOOKING_STEPS, buildWhatsAppUrl, SITE } from "@/data/site";
import {
  formatLongDateEs,
  getAgendaSnapshot,
  getDaySlots,
  getDayStatus,
  getServerAgendaSnapshot,
  persistAgendaState,
  subscribeAgenda,
  toDateKey,
  type AgendaState,
  type StoredBooking,
} from "@/lib/booking-store";

const WEEKDAY_HEADERS = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"];

const subscribeEmpty = () => () => {};

function buildMonthGrid(year: number, monthIndex: number): Array<string | null> {
  const firstDay = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const leadingEmpty = (firstDay.getDay() + 6) % 7;

  const cells: Array<string | null> = [];
  for (let i = 0; i < leadingEmpty; i++) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(toDateKey(new Date(year, monthIndex, day)));
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
}

function findFirstAvailableDate(startDate: Date, state: AgendaState): string {
  const todayKey = toDateKey(startDate);
  for (let offset = 0; offset < 45; offset++) {
    const candidate = new Date(startDate);
    candidate.setDate(startDate.getDate() + offset);
    const key = toDateKey(candidate);
    const { status } = getDayStatus(key, todayKey, state);
    if (status === "available" || status === "low") {
      return key;
    }
  }
  return todayKey;
}

export function BookingSection() {
  const [today] = useState<Date>(() => new Date());
  const todayKey = useMemo(() => toDateKey(today), [today]);

  const hydrated = useSyncExternalStore(
    subscribeEmpty,
    () => true,
    () => false
  );
  const agenda = useSyncExternalStore(
    subscribeAgenda,
    getAgendaSnapshot,
    getServerAgendaSnapshot
  );

  const [viewYear, setViewYear] = useState(() => today.getFullYear());
  const [viewMonth, setViewMonth] = useState(() => today.getMonth());

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    BOOKABLE_SERVICES[0]?.id ?? "corte-dama"
  );
  const [pickedDate, setPickedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [clientName, setClientName] = useState<string>("");
  const [formError, setFormError] = useState<string>("");
  const [lastBooked, setLastBooked] = useState<StoredBooking | null>(null);
  const [showSalonTools, setShowSalonTools] = useState(false);

  const selectedDate = useMemo(
    () => pickedDate ?? findFirstAvailableDate(today, agenda),
    [pickedDate, today, agenda]
  );

  const selectedService = useMemo(
    () => BOOKABLE_SERVICES.find((s) => s.id === selectedServiceId) ?? BOOKABLE_SERVICES[0],
    [selectedServiceId]
  );

  const monthGrid = useMemo(() => buildMonthGrid(viewYear, viewMonth), [viewYear, viewMonth]);

  const monthLabel = useMemo(
    () =>
      new Intl.DateTimeFormat("es-UY", {
        month: "long",
        year: "numeric",
      }).format(new Date(viewYear, viewMonth, 1)),
    [viewYear, viewMonth]
  );

  const selectedDayInfo = useMemo(
    () => getDayStatus(selectedDate, todayKey, agenda),
    [selectedDate, todayKey, agenda]
  );

  const selectedDaySlots = useMemo(
    () => getDaySlots(selectedDate, agenda),
    [selectedDate, agenda]
  );

  const isDayBlocked = agenda.blockedDates.includes(selectedDate);

  const canGoPrevMonth =
    viewYear > today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth > today.getMonth());

  const handleMonthChange = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const handleSelectDate = (dateKey: string) => {
    setPickedDate(dateKey);
    setSelectedTime("");
    setFormError("");
    setLastBooked(null);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!selectedService) {
      setFormError("Elegí un servicio para continuar.");
      return;
    }

    if (selectedDayInfo.status === "closed" || selectedDayInfo.status === "past") {
      setFormError("Ese día no está disponible. Elegí otra fecha en el calendario.");
      return;
    }

    if (selectedDayInfo.status === "full" || selectedDayInfo.freeCount === 0) {
      setFormError("No quedan turnos disponibles para este día. Elegí otra fecha.");
      return;
    }

    if (!selectedTime) {
      setFormError("Elegí un horario disponible antes de confirmar.");
      return;
    }

    const slotStillFree = selectedDaySlots.some((s) => s.time === selectedTime && s.available);
    if (!slotStillFree) {
      setFormError("Ese horario ya está ocupado. Elegí otro turno disponible.");
      setSelectedTime("");
      return;
    }

    const trimmedName = clientName.trim();
    if (!trimmedName) {
      setFormError("Escribí tu nombre para anotar el turno.");
      return;
    }

    const booking: StoredBooking = {
      id: `${selectedDate}-${selectedTime}-${Date.now()}`,
      date: selectedDate,
      time: selectedTime,
      serviceId: selectedService.id,
      serviceLabel: selectedService.label,
      priceLabel: selectedService.priceLabel,
      clientName: trimmedName,
      createdAt: new Date().toISOString(),
    };

    const nextState: AgendaState = {
      ...agenda,
      bookings: [...agenda.bookings, booking],
    };

    persistAgendaState(nextState);
    setPickedDate(selectedDate);
    setLastBooked(booking);
    setSelectedTime("");

    const message = `Hola Maira, soy ${trimmedName}. Quiero confirmar mi turno de ${selectedService.label} (${selectedService.priceLabel}) para el ${formatLongDateEs(selectedDate)} a las ${booking.time}.`;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const handleCancelBooking = (bookingId: string) => {
    const nextState: AgendaState = {
      ...agenda,
      bookings: agenda.bookings.filter((b) => b.id !== bookingId),
    };
    persistAgendaState(nextState);
    if (lastBooked?.id === bookingId) {
      setLastBooked(null);
    }
  };

  const handleToggleDayFull = () => {
    const nextBlocked = isDayBlocked
      ? agenda.blockedDates.filter((d) => d !== selectedDate)
      : [...agenda.blockedDates, selectedDate];

    const nextState: AgendaState = {
      ...agenda,
      blockedDates: nextBlocked,
    };
    persistAgendaState(nextState);
    setPickedDate(selectedDate);
    setSelectedTime("");
    setFormError("");
  };

  const handleResetDemoAgenda = () => {
    persistAgendaState({ bookings: [], blockedDates: [] });
    setLastBooked(null);
    setSelectedTime("");
    setFormError("");
  };

  return (
    <section id="agenda" className="border-t border-line bg-sand/40 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <FadeContent duration={0.65} threshold={0.12} once>
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-terracotta">Cómo agendar</p>
            <h2 className="font-display text-[clamp(1.85rem,4vw,2.75rem)] font-normal leading-[1.1] tracking-tight text-ink">
              Trabajamos con agenda previa
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Elegí día y horario disponible en el calendario. Cuando un turno se reserva o un día se completa, queda marcado sin disponibilidad.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {BOOKING_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-line bg-cream p-6"
              >
                <span className="font-display text-sm font-medium tabular-nums text-terracotta">
                  Paso {item.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-medium text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-line bg-cream p-5 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-medium text-ink"
                  >
                    1. Elegí el servicio
                  </label>
                  <select
                    id="booking-service"
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="mt-2 min-h-[48px] w-full rounded-2xl border border-line bg-cream px-4 text-sm text-ink transition-colors focus:border-terracotta"
                  >
                    {BOOKABLE_SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.label} — {service.priceLabel}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-medium text-ink">2. Elegí un día en el calendario</p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleMonthChange(-1)}
                        disabled={!canGoPrevMonth}
                        aria-label="Mes anterior"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-cream text-ink transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        ←
                      </button>
                      <span className="min-w-[140px] text-center font-display text-base font-medium text-ink first-letter:uppercase">
                        {monthLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleMonthChange(1)}
                        aria-label="Mes siguiente"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-cream text-ink transition-colors hover:bg-sand"
                      >
                        →
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-xs font-medium text-muted">
                    {WEEKDAY_HEADERS.map((wd) => (
                      <div key={wd} className="py-1.5">
                        {wd}
                      </div>
                    ))}
                  </div>

                  <div className="mt-1 grid grid-cols-7 gap-1.5" role="grid" aria-label="Calendario de turnos">
                    {monthGrid.map((dateKey, idx) => {
                      if (!dateKey) {
                        return <div key={`empty-${idx}`} aria-hidden="true" className="h-14 sm:h-16" />;
                      }

                      const dayNumber = Number(dateKey.split("-")[2]);
                      const { status, freeCount } = getDayStatus(dateKey, todayKey, agenda);
                      const isSelected = selectedDate === dateKey;
                      const isClosedOrPast = status === "closed" || status === "past";
                      const isFull = status === "full";

                      let statusLabel = "";
                      if (status === "closed") statusLabel = "Cerrado";
                      else if (status === "full") statusLabel = "Sin turnos";
                      else if (status === "low") statusLabel = `${freeCount} lib.`;
                      else if (status === "available") statusLabel = "Disp.";

                      return (
                        <button
                          key={dateKey}
                          type="button"
                          disabled={isClosedOrPast}
                          onClick={() => handleSelectDate(dateKey)}
                          aria-pressed={isSelected}
                          aria-label={`${formatLongDateEs(dateKey)}: ${
                            status === "closed"
                              ? "Cerrado"
                              : status === "past"
                                ? "Fecha pasada"
                                : status === "full"
                                  ? "Sin turnos disponibles"
                                  : `${freeCount} turnos disponibles`
                          }`}
                          className={`flex min-h-[56px] flex-col items-center justify-center rounded-2xl border px-1 py-1.5 transition-colors sm:min-h-[62px] ${
                            isSelected
                              ? isFull
                                ? "border-ink bg-sand text-ink"
                                : "border-terracotta bg-terracotta text-white"
                              : isClosedOrPast
                                ? "cursor-not-allowed border-transparent bg-sand/30 text-muted/50"
                                : isFull
                                  ? "border-line bg-sand/65 text-muted hover:border-ink/50"
                                  : "border-line bg-cream text-ink hover:border-terracotta hover:bg-sand/40"
                          }`}
                        >
                          <span
                            className={`text-sm font-medium tabular-nums ${
                              isFull ? "line-through opacity-75" : ""
                            }`}
                          >
                            {dayNumber}
                          </span>
                          {status !== "past" && (
                            <span
                              className={`mt-0.5 text-[10px] leading-none ${
                                isSelected
                                  ? isFull
                                    ? "font-medium text-terracotta"
                                    : "text-white/90"
                                  : isFull
                                    ? "font-medium text-terracotta"
                                    : status === "low"
                                      ? "font-medium text-terracotta"
                                      : "text-muted"
                              }`}
                            >
                              {statusLabel}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full border border-line bg-cream" />
                      Disponible
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-terracotta" />
                      Seleccionado
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-sand ring-1 ring-line" />
                      Sin turnos (completo)
                    </span>
                    <span>Domingos cerrado</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-6 rounded-2xl border border-line bg-sand/35 p-5 lg:col-span-5">
                <form onSubmit={handleConfirmBooking} className="space-y-5">
                  <div className="border-b border-line pb-4">
                    <p className="text-xs font-medium text-terracotta">3. Horarios disponibles</p>
                    <h3 className="mt-1 font-display text-xl font-medium text-ink first-letter:uppercase">
                      {formatLongDateEs(selectedDate)}
                    </h3>
                    <p className="mt-1 text-xs text-muted">
                      {selectedDayInfo.status === "closed"
                        ? "Domingos el salón permanece cerrado."
                        : selectedDayInfo.status === "full"
                          ? "Agenda completa para esta fecha (0 turnos disponibles)."
                          : `${selectedDayInfo.freeCount} de ${selectedDayInfo.totalCount} horarios disponibles`}
                    </p>
                  </div>

                  {!hydrated ? (
                    <p className="text-sm text-muted">Cargando horarios...</p>
                  ) : selectedDayInfo.status === "closed" || selectedDayInfo.status === "past" ? (
                    <div className="rounded-2xl border border-line bg-cream p-4 text-sm text-muted">
                      No atendemos en la fecha seleccionada. Elegí un día hábil de lunes a sábado en el calendario.
                    </div>
                  ) : selectedDayInfo.status === "full" || selectedDayInfo.freeCount === 0 ? (
                    <div
                      role="status"
                      className="rounded-2xl border border-terracotta/40 bg-cream p-4 text-sm text-ink"
                    >
                      <p className="font-medium text-terracotta">
                        No hay turnos disponibles para este día.
                      </p>
                      <p className="mt-1 text-muted">
                        Todos los horarios están ocupados. Elegí otra fecha en el calendario o escribinos por WhatsApp por si se libera un lugar.
                      </p>
                      <a
                        href={buildWhatsAppUrl(
                          `Hola Maira, vi que el ${formatLongDateEs(selectedDate)} está completo. ¿Tenés lugar o lista de espera para ${selectedService?.label ?? "un turno"}?`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-[40px] items-center rounded-full border border-line px-4 text-xs font-medium text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                      >
                        Consultar lista de espera por WhatsApp
                      </a>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-3 gap-2">
                        {selectedDaySlots.map((slot) => {
                          const active = selectedTime === slot.time;
                          return (
                            <button
                              key={slot.time}
                              type="button"
                              disabled={!slot.available}
                              onClick={() => {
                                setSelectedTime(slot.time);
                                setFormError("");
                              }}
                              className={`flex min-h-[46px] flex-col items-center justify-center rounded-xl border px-2 py-1.5 text-sm font-medium tabular-nums transition-colors ${
                                !slot.available
                                  ? "cursor-not-allowed border-line/70 bg-sand/70 text-muted/70 line-through"
                                  : active
                                    ? "border-terracotta bg-terracotta text-white"
                                    : "border-line bg-cream text-ink hover:border-terracotta"
                              }`}
                            >
                              <span>{slot.time}</span>
                              {!slot.available && (
                                <span className="text-[10px] font-normal no-underline">
                                  Ocupado
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-client-name"
                          className="block text-sm font-medium text-ink"
                        >
                          4. Tu nombre para reservar
                        </label>
                        <input
                          id="booking-client-name"
                          type="text"
                          value={clientName}
                          onChange={(e) => {
                            setClientName(e.target.value);
                            setFormError("");
                          }}
                          placeholder="Ej: Sofía"
                          className="mt-1.5 min-h-[46px] w-full rounded-2xl border border-line bg-cream px-4 text-sm text-ink placeholder:text-muted/60 focus:border-terracotta"
                        />
                      </div>

                      {formError && (
                        <p role="alert" className="text-sm font-medium text-terracotta">
                          {formError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-terracotta px-6 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
                      >
                        Agendar turno y enviar por WhatsApp
                      </button>
                    </>
                  )}
                </form>

                {lastBooked && (
                  <div
                    role="status"
                    className="rounded-2xl border border-line bg-cream p-4 text-sm text-ink"
                  >
                    <p className="font-medium text-terracotta">¡Turno anotado!</p>
                    <p className="mt-1 text-muted">
                      {lastBooked.serviceLabel} · {formatLongDateEs(lastBooked.date)} a las{" "}
                      <span className="tabular-nums font-medium text-ink">{lastBooked.time}</span>.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={buildWhatsAppUrl(
                          `Hola Maira, soy ${lastBooked.clientName}. Quiero confirmar mi turno de ${lastBooked.serviceLabel} (${lastBooked.priceLabel}) para el ${formatLongDateEs(lastBooked.date)} a las ${lastBooked.time}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center rounded-full bg-terracotta px-4 text-xs font-medium text-white transition-colors hover:bg-terracotta-hover"
                      >
                        Abrir WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCancelBooking(lastBooked.id)}
                        className="inline-flex min-h-[40px] items-center rounded-full border border-line px-4 text-xs font-medium text-muted transition-colors hover:border-ink hover:text-ink"
                      >
                        Liberar este turno
                      </button>
                    </div>
                  </div>
                )}

                <div className="border-t border-line pt-3 text-xs text-muted">
                  <p>
                    Al confirmar, el horario queda marcado como ocupado y se envía tu solicitud al{" "}
                    <span className="font-medium text-ink">{SITE.whatsappDisplay}</span>.
                  </p>

                  <button
                    type="button"
                    onClick={() => setShowSalonTools((prev) => !prev)}
                    className="mt-2 font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-terracotta"
                  >
                    {showSalonTools
                      ? "Ocultar opciones del salón"
                      : "Gestión de agenda del día (vista salón)"}
                  </button>

                  {showSalonTools && (
                    <div className="mt-3 flex flex-wrap gap-2 rounded-2xl border border-line bg-cream p-3">
                      {selectedDayInfo.status !== "closed" && selectedDayInfo.status !== "past" && (
                        <button
                          type="button"
                          onClick={handleToggleDayFull}
                          className="inline-flex min-h-[38px] items-center rounded-full border border-line px-3.5 text-xs font-medium text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                        >
                          {isDayBlocked
                            ? "Volver a habilitar este día"
                            : "Marcar este día sin turnos"}
                        </button>
                      )}
                      {(agenda.bookings.length > 0 || agenda.blockedDates.length > 0) && (
                        <button
                          type="button"
                          onClick={handleResetDemoAgenda}
                          className="inline-flex min-h-[38px] items-center rounded-full border border-line px-3.5 text-xs font-medium text-muted transition-colors hover:border-ink hover:text-ink"
                        >
                          Limpiar turnos guardados
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}

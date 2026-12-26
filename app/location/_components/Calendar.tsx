"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { DayPicker, type DayButtonProps } from "react-day-picker";
import { fr } from "react-day-picker/locale";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import styles from "../location.module.css";
import { EVENT_TYPES, TYPE_ORDER, eventsOn, type CalEvent, type EventType } from "../data";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const monthLabel = (d: Date) => cap(new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(d));
const longDay = (d: Date) =>
  new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" }).format(d);

/** Types d'échéances actuellement affichés (puces de filtre), lus par chaque case du calendrier. */
const VisibleTypes = createContext<EventType[]>(TYPE_ORDER);

/** Case d'un jour : numéro + pastilles de couleur des échéances (remplace le bouton par défaut de DayPicker). */
function EventDayButton({ day, modifiers, className, children, ...buttonProps }: DayButtonProps) {
  void children; // on dessine nous-mêmes le numéro du jour
  const visible = useContext(VisibleTypes);
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (modifiers.focused) ref.current?.focus(); // navigation au clavier (comme le bouton d'origine)
  }, [modifiers.focused]);

  const evs = eventsOn(day.date).filter((e) => visible.includes(e.type));
  const types = Array.from(new Set(evs.map((e) => e.type)));

  return (
    <button ref={ref} className={className} title={evs.map((e) => e.title).join(" · ") || undefined} {...buttonProps}>
      <span className={styles.num}>{day.date.getDate()}</span>
      <span className={styles.dots}>
        {types.map((t) => <i key={t} style={{ background: EVENT_TYPES[t].color }} />)}
      </span>
    </button>
  );
}

/** Classes du module CSS appliquées aux éléments de react-day-picker (aucun CSS de la librairie n'est importé). */
const RDP_CLASSES = {
  root: styles.rdp,
  months: styles.rdpMonths,
  month: styles.rdpMonth,
  month_caption: styles.rdpHidden, // le titre du mois est dans notre en-tête
  nav: styles.rdpHidden,
  month_grid: styles.rdpGrid,
  weekdays: styles.rdpWeekdays,
  weekday: styles.rdpWeekday,
  weeks: styles.rdpWeeks,
  week: styles.rdpWeek,
  day: styles.rdpDay,
  day_button: styles.dayButton,
  today: styles.rdpToday,
  outside: styles.rdpOutside,
  selected: styles.rdpSelected,
};

const FORMATTERS = {
  formatWeekdayName: (d: Date) =>
    new Intl.DateTimeFormat("fr-FR", { weekday: "short" }).format(d).replace(".", "").slice(0, 3).toUpperCase(),
};

export default function Calendar() {
  // La date est lue côté navigateur : évite un décalage serveur / client (fuseaux horaires).
  const [today, setToday] = useState<Date | null>(null);
  const [month, setMonth] = useState<Date | null>(null);
  const [selected, setSelected] = useState<Date | undefined>();
  const [visible, setVisible] = useState<EventType[]>(TYPE_ORDER);

  useEffect(() => {
    const t = new Date();
    setToday(t);
    setMonth(new Date(t.getFullYear(), t.getMonth(), 1));
  }, []);

  const upcoming = useMemo<CalEvent[]>(() => {
    if (!today) return [];
    const out: CalEvent[] = [];
    for (let i = 0; i < 90 && out.length < 12; i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      for (const e of eventsOn(d)) if (visible.includes(e.type)) out.push(e);
    }
    return out.slice(0, 12);
  }, [today, visible]);

  const list = useMemo<CalEvent[]>(
    () => (selected ? eventsOn(selected).filter((e) => visible.includes(e.type)) : upcoming),
    [selected, visible, upcoming]
  );

  const shift = (delta: number) =>
    setMonth((m) => (m ? new Date(m.getFullYear(), m.getMonth() + delta, 1) : m));

  const toggle = (t: EventType) =>
    setVisible((v) => (v.includes(t) ? v.filter((x) => x !== t) : [...v, t]));

  return (
    <section className={styles.panel}>
      <div className={styles.panelHead}>
        <h2 className={styles.panelTitle}>
          <CalendarDays size={18} strokeWidth={1.8} /> Prochaines échéances
        </h2>
        {month && today && (
          <div className={styles.calNav}>
            <button type="button" className={styles.iconBtn} aria-label="Mois précédent" onClick={() => shift(-1)}>
              <ChevronLeft size={16} />
            </button>
            <span className={styles.calMonth}>{monthLabel(month)}</span>
            <button type="button" className={styles.iconBtn} aria-label="Mois suivant" onClick={() => shift(1)}>
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              className={styles.btnOutline}
              onClick={() => {
                setMonth(new Date(today.getFullYear(), today.getMonth(), 1));
                setSelected(undefined);
              }}
            >
              Aujourd&apos;hui
            </button>
          </div>
        )}
      </div>

      <div className={styles.chips}>
        {TYPE_ORDER.map((t) => {
          const on = visible.includes(t);
          return (
            <button
              key={t}
              type="button"
              aria-pressed={on}
              className={`${styles.chip} ${on ? "" : styles.chipOff}`}
              onClick={() => toggle(t)}
            >
              <i style={{ background: EVENT_TYPES[t].color }} />
              {EVENT_TYPES[t].label}
            </button>
          );
        })}
      </div>

      {!month || !today ? (
        <div className={styles.calSkeleton} aria-hidden />
      ) : (
        <>
          <VisibleTypes.Provider value={visible}>
            <DayPicker
              mode="single"
              selected={selected}
              onSelect={(d) => {
                setSelected(d);
                if (d) setMonth(new Date(d.getFullYear(), d.getMonth(), 1));
              }}
              month={month}
              onMonthChange={setMonth}
              today={today}
              locale={fr}
              weekStartsOn={1}
              showOutsideDays
              fixedWeeks
              hideNavigation
              classNames={RDP_CLASSES}
              formatters={FORMATTERS}
              components={{ DayButton: EventDayButton }}
            />
          </VisibleTypes.Provider>

          <div className={styles.subRow}>
            <h3 className={styles.sub}>{selected ? cap(longDay(selected)) : "À venir"}</h3>
            {selected && (
              <button type="button" className={styles.linkBtn} onClick={() => setSelected(undefined)}>
                Tout voir
              </button>
            )}
          </div>
          {list.length === 0 && <p className={styles.empty}>Aucune échéance.</p>}
          <div className={styles.eventList}>
          {list.map((e) => (
            <article
              key={`${e.date.getTime()}-${e.title}`}
              className={styles.event}
              style={{ "--c": EVENT_TYPES[e.type].color } as CSSProperties}
            >
              <div>
                <strong>{e.title}</strong>
                <p>{longDay(e.date)} · {EVENT_TYPES[e.type].label} · {e.property}</p>
              </div>
              <button type="button" className={styles.btnOutline}>Voir</button>
            </article>
          ))}
          </div>
        </>
      )}
    </section>
  );
}
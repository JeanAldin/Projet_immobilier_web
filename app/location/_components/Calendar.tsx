"use client";
 
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import styles from "../location.module.css";
import { EVENT_TYPES, TYPE_ORDER, eventsOn, type CalEvent, type EventType } from "../data";
 
const DOW = ["LUN", "MAR", "MER", "JEU", "VEN", "SAM", "DIM"];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const monthLabel = (y: number, m: number) =>
  cap(new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(new Date(y, m, 1)));
const longDay = (d: Date) =>
  new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" }).format(d);
 
export default function Calendar() {
  // La date est lue côté navigateur : évite un décalage serveur / client (fuseaux horaires).
  const [today, setToday] = useState<Date | null>(null);
  const [view, setView] = useState<{ y: number; m: number } | null>(null);
  const [visible, setVisible] = useState<EventType[]>(TYPE_ORDER);
 
  useEffect(() => {
    const t = new Date();
    setToday(t);
    setView({ y: t.getFullYear(), m: t.getMonth() });
  }, []);
 
  /** 42 cases (6 semaines), la semaine commence le lundi. */
  const cells = useMemo(() => {
    if (!view) return [];
    const offset = (new Date(view.y, view.m, 1).getDay() + 6) % 7;
    return Array.from({ length: 42 }, (_, i) => new Date(view.y, view.m, 1 - offset + i));
  }, [view]);
 
  const upcoming = useMemo<CalEvent[]>(() => {
    if (!today) return [];
    const out: CalEvent[] = [];
    for (let i = 0; i < 60 && out.length < 4; i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      for (const e of eventsOn(d)) if (visible.includes(e.type)) out.push(e);
    }
    return out.slice(0, 4);
  }, [today, visible]);
 
  const shift = (delta: number) =>
    setView((v) => {
      if (!v) return v;
      const d = new Date(v.y, v.m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });
 
  const toggle = (t: EventType) =>
    setVisible((v) => (v.includes(t) ? v.filter((x) => x !== t) : [...v, t]));
 
  return (
    <section className={styles.panel}>
      <div className={styles.panelHead}>
        <h2 className={styles.panelTitle}>
          <CalendarDays size={18} strokeWidth={1.8} /> Prochaines échéances
        </h2>
        {view && today && (
          <div className={styles.calNav}>
            <button type="button" className={styles.iconBtn} aria-label="Mois précédent" onClick={() => shift(-1)}>
              <ChevronLeft size={16} />
            </button>
            <span className={styles.calMonth}>{monthLabel(view.y, view.m)}</span>
            <button type="button" className={styles.iconBtn} aria-label="Mois suivant" onClick={() => shift(1)}>
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              className={styles.btnOutline}
              onClick={() => setView({ y: today.getFullYear(), m: today.getMonth() })}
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
 
      {!view || !today ? (
        <div className={styles.calSkeleton} aria-hidden />
      ) : (
        <>
          <div className={styles.dow}>
            {DOW.map((d) => <span key={d}>{d}</span>)}
          </div>
          <div className={styles.days}>
            {cells.map((d) => {
              const out = d.getMonth() !== view.m;
              const isToday = sameDay(d, today);
              const evs = eventsOn(d).filter((e) => visible.includes(e.type));
              const types = Array.from(new Set(evs.map((e) => e.type)));
              return (
                <div
                  key={d.getTime()}
                  className={`${styles.day} ${out ? styles.dayOut : ""}`}
                  title={evs.map((e) => e.title).join(" · ") || undefined}
                  aria-label={`${longDay(d)}${evs.length ? ` : ${evs.map((e) => e.title).join(", ")}` : ""}`}
                >
                  <span className={isToday ? styles.todayNum : styles.num}>{d.getDate()}</span>
                  <span className={styles.dots}>
                    {types.map((t) => <i key={t} style={{ background: EVENT_TYPES[t].color }} />)}
                  </span>
                </div>
              );
            })}
          </div>
 
          <h3 className={styles.sub}>À venir</h3>
          {upcoming.length === 0 && <p className={styles.empty}>Aucune échéance à venir.</p>}
          {upcoming.map((e) => (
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
        </>
      )}
    </section>
  );
}
 
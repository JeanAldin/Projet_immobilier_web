"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Save, Trash2 } from "lucide-react";
import styles from "../ajouter.module.css";
import { createBien } from "../api";
 import { SERVICES , STEPS, STEP_FIELDS, TYPES, initialValues, toFormData, validateStep, type Errors, type Values } from "../form";
import PhotoField from "./PhotoField";

const PickMap = dynamic(() => import("./PickMap"), {
  ssr: false,
  loading: () => <div className={styles.mapLoading} aria-hidden />,
});

const LAST = STEPS.length - 1;

export default function BienForm() {
  const [step, setStep] = useState(0);
  const [v, setV] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [done, setDone] = useState(false);
  const [height, setHeight] = useState<number | undefined>();
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const prevStep = useRef(step);

  /* ---- Hauteur du carrousel = hauteur de l'étape affichée (animée en CSS) ---- */
  useEffect(() => {
    const el = panels.current[step];
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    setHeight(el.offsetHeight);
    return () => ro.disconnect();
  }, [step, done]);

  /* ---- Au changement d'étape, le focus passe au premier champ de la nouvelle étape ---- */
  useEffect(() => {
    if (prevStep.current === step) return;
    prevStep.current = step;
    panels.current[step]
      ?.querySelector<HTMLElement>("input:not([type=file]):not(:disabled), select")
      ?.focus({ preventScroll: true });
  }, [step]);

  /* ---- Aides ---- */
  const clearError = (...keys: string[]) =>
    setErrors((e) => {
      if (!keys.some((k) => k in e)) return e;
      const n = { ...e };
      keys.forEach((k) => delete n[k]);
      return n;
    });

  const setField = <K extends keyof Values>(key: K, value: Values[K]) => {
    setV((s) => ({ ...s, [key]: value }));
    clearError(key as string);
  };

  const setType = (type: string) => {
    setV((s) => ({ ...s, type, chambres: type === "terrain" ? "" : s.chambres }));
    clearError("type", "chambres");
  };

  const setPhoto = (i: number, file: File | null) => {
    setV((s) => ({ ...s, photos: s.photos.map((p, j) => (j === i ? file : p)) }));
    clearError(`photo${i}`);
  };

  const setPos = (lat: number | null, lng: number | null) => {
    setV((s) => ({ ...s, lat, lng }));
    clearError("gps");
  };

  const a11y = (id: string) => ({
    id,
    "aria-invalid": errors[id] ? (true as const) : undefined,
    "aria-describedby": errors[id] ? `${id}-err` : undefined,
  });

  const err = (id: string) =>
    errors[id] ? <p className={styles.error} id={`${id}-err`} role="alert">{errors[id]}</p> : null;

  // Fait défiler la page jusqu'au premier champ invalide, puis lui donne le focus
  const focusInvalid = (stepIndex: number) =>
    requestAnimationFrame(() => {
      const el = panels.current[stepIndex]?.querySelector<HTMLElement>('[aria-invalid="true"]');
      if (!el) return;
      el.scrollIntoView({ block: "center", behavior: "smooth" });
      el.focus({ preventScroll: true });
    });

  // Message visible à côté des boutons quand l'étape contient des erreurs
  const stepAlert = (i: number) => {
    const n = STEP_FIELDS[i].filter((k) => errors[k]).length;
    if (!n) return null;
    return (
      <p className={styles.stepAlert} role="status">
        {n > 1 ? `${n} champs sont à corriger` : "1 champ est à corriger"} : ils sont signalés en rouge.
      </p>
    );
  };

  /* ---- Navigation ---- */
  const next = () => {
    const e = validateStep(step, v);
    setErrors(e);
    if (Object.keys(e).length) {
      focusInvalid(step);
      return;
    }
    setStep((s) => Math.min(s + 1, LAST));
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const save = async () => {
    for (let i = 0; i <= LAST; i++) {
      const e = validateStep(i, v);
      if (Object.keys(e).length) {
        setErrors(e);
        setStep(i);
        focusInvalid(i);
        return;
      }
    }
    setSubmitError("");
    setSaving(true);
    try {
      await createBien(toFormData(v));
      setDone(true);
    } catch {
      setSubmitError("L'enregistrement a échoué. Vérifiez votre connexion puis réessayez.");
    } finally {
      setSaving(false);
    }
  };

  // Touche Entrée : on passe à l'étape suivante, on n'enregistre qu'à la dernière étape.
  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (step < LAST) next();
    else void save();
  };

  const reset = () => {
    setV(initialValues());
    setErrors({});
    setSubmitError("");
    setStep(0);
    prevStep.current = 0;
    setDone(false);
  };

  const panelProps = (i: number) => ({
    ref: (el: HTMLDivElement | null) => {
      panels.current[i] = el;
    },
    className: styles.panel,
    "aria-hidden": step !== i,
    ...(step !== i ? { inert: true } : {}), // les étapes masquées ne reçoivent ni clic ni focus
  });

  /* ---- Écran de confirmation ---- */
  if (done) {
    const typeLabel = TYPES.find((t) => t.value === v.type)?.label ?? v.type;
    const serviceLabel = SERVICES.find((s) => s.value === v.service)?.label ?? v.service;
    const rooms = v.type !== "terrain" ? ` · ${v.chambres} chambre${Number(v.chambres) > 1 ? "s" : ""}` : "";
    return (
      <section className={styles.card}>
        <div className={styles.success}>
          <span className={styles.successIcon}><Check size={28} strokeWidth={3} /></span>
          <h2>Bien enregistré</h2>
          <p>{typeLabel}{rooms} · {v.superficie} m² — {v.quartier} · {serviceLabel}</p>
          <div className={styles.successActions}>
            <button type="button" className={`${styles.btn} ${styles.btnGhost}`} onClick={reset}>Ajouter un autre bien</button>
            <Link href="/dashboard" className={`${styles.btn} ${styles.btnPrimary}`}>Voir le dashboard</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <form className={styles.card} noValidate onSubmit={onSubmit} aria-label="Ajouter un bien">
      {/* Indicateur d'étapes */}
      <ol className={styles.stepper}>
        {STEPS.map((s, i) => (
          <li key={s.id} className={`${styles.stepItem} ${i < step ? styles.stepDone : ""} ${i === step ? styles.stepActive : ""}`}>
            <button
              type="button"
              className={styles.step}
              disabled={i > step}
              aria-current={i === step ? "step" : undefined}
              onClick={() => i < step && setStep(i)}
            >
              <span className={styles.stepNum}>{i < step ? <Check size={14} strokeWidth={3} /> : i + 1}</span>
              <span className={styles.stepLabel}>{s.label}</span>
            </button>
            {i < LAST && <span className={`${styles.stepLine} ${i < step ? styles.stepLineDone : ""}`} aria-hidden />}
          </li>
        ))}
      </ol>

      {/* Carrousel horizontal : une étape par panneau */}
      <div className={styles.viewport} style={{ height }}>
        <div className={styles.track} style={{ transform: `translateX(-${step * 100}%)` }}>

          {/* ───────── Étape 1 : le bien ───────── */}
          <div {...panelProps(0)}>
            <h2 className={styles.panelTitle}>{STEPS[0].title}</h2>
            <p className={styles.panelSub}>{STEPS[0].sub}</p>
            <div className={styles.grid}>
              <div className={styles.field}>
                <label htmlFor="type">Type de bien</label>
                <select {...a11y("type")} className={styles.select} value={v.type} onChange={(e) => setType(e.target.value)}>
                  <option value="" disabled>Sélectionner…</option>
                  {TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
                {err("type")}
              </div>

              <div className={styles.field}>
                <label htmlFor="chambres">Nombre de chambres</label>
                <input
                  {...a11y("chambres")}
                  className={styles.input}
                  type="number" inputMode="numeric" min={0} max={50}
                  disabled={v.type === "terrain"}
                  placeholder={v.type === "terrain" ? "Non applicable" : "Ex. 3"}
                  value={v.chambres}
                  onChange={(e) => setField("chambres", e.target.value)}
                />
                {err("chambres")}
              </div>

              <div className={styles.field}>
                <label htmlFor="superficie">Superficie (m²)</label>
                <input
                  {...a11y("superficie")}
                  className={styles.input}
                  type="number" inputMode="decimal" min={1} step="any"
                  placeholder="Ex. 85"
                  value={v.superficie}
                  onChange={(e) => setField("superficie", e.target.value)}
                />
                {err("superficie")}
              </div>

              <div className={`${styles.field} ${styles.full}`}>
                <span className={styles.label} id="photos-label">Photos (facultatif, 3 maximum, la première est la photo principale)</span>
                <div className={styles.photos} role="group" aria-labelledby="photos-label">
                  {v.photos.map((file, i) => (
                    <PhotoField
                      key={i}
                      index={i}
                      file={file}
                      error={errors[`photo${i}`]}
                      onChange={(f) => setPhoto(i, f)}
                      onReject={(msg) => setErrors((e) => ({ ...e, [`photo${i}`]: msg }))}
                    />
                  ))}
                </div>
              </div>
            </div>

            {stepAlert(0)}
            <div className={styles.actions}>
              <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={next}>
                Suivant <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* ───────── Étape 2 : propriétaire ───────── */}
          <div {...panelProps(1)}>
            <h2 className={styles.panelTitle}>{STEPS[1].title}</h2>
            <p className={styles.panelSub}>{STEPS[1].sub}</p>
            <div className={styles.grid}>
              <div className={styles.field}>
                <label htmlFor="nom">Nom</label>
                <input {...a11y("nom")} className={styles.input} type="text" autoComplete="family-name" value={v.nom} onChange={(e) => setField("nom", e.target.value)} />
                {err("nom")}
              </div>
              <div className={styles.field}>
                <label htmlFor="prenom">Prénom</label>
                <input {...a11y("prenom")} className={styles.input} type="text" autoComplete="given-name" value={v.prenom} onChange={(e) => setField("prenom", e.target.value)} />
                {err("prenom")}
              </div>
              <div className={styles.field}>
                <label htmlFor="tel">Téléphone</label>
                <input {...a11y("tel")} className={styles.input} type="tel" inputMode="tel" autoComplete="tel" placeholder="Ex. 034 00 000 00" value={v.tel} onChange={(e) => setField("tel", e.target.value)} />
                {err("tel")}
              </div>
              <div className={styles.field}>
                <label htmlFor="service">Type de service</label>
                <select {...a11y("service")} className={styles.select} value={v.service} onChange={(e) => setField("service", e.target.value)}>
                  <option value="" disabled>Sélectionner…</option>
                  {SERVICES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
                {err("service")}
              </div>
            </div>

            {stepAlert(1)}
            <div className={styles.actions}>
              <button type="button" className={`${styles.btn} ${styles.btnGhost}`} onClick={back}>
                <ArrowLeft size={16} /> Retour
              </button>
              <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={next}>
                Suivant <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* ───────── Étape 3 : localisation ───────── */}
          <div {...panelProps(2)}>
            <h2 className={styles.panelTitle}>{STEPS[2].title}</h2>
            <p className={styles.panelSub}>{STEPS[2].sub}</p>
            <div className={styles.grid}>
              <div className={`${styles.field} ${styles.full}`}>
                <label htmlFor="quartier">Quartier</label>
                <input {...a11y("quartier")} className={styles.input} type="text" placeholder="Ex. Analakely" value={v.quartier} onChange={(e) => setField("quartier", e.target.value)} />
                {err("quartier")}
              </div>

              <div className={`${styles.field} ${styles.full}`}>
                <span className={styles.label}>Position GPS : cliquez sur la carte, puis déplacez le repère si besoin</span>
                <div className={styles.mapBox}>
                  <PickMap
                    position={v.lat !== null && v.lng !== null ? { lat: v.lat, lng: v.lng } : null}
                    onPick={(p) => setPos(p.lat, p.lng)}
                  />
                </div>
                <div className={styles.coords}>
                  <div className={styles.field}>
                    <label htmlFor="lat">Latitude</label>
                    <input id="lat" className={styles.input} readOnly placeholder="—" value={v.lat !== null ? v.lat.toFixed(6) : ""} />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="lng">Longitude</label>
                    <input id="lng" className={styles.input} readOnly placeholder="—" value={v.lng !== null ? v.lng.toFixed(6) : ""} />
                  </div>
                  <button type="button" className={`${styles.btn} ${styles.btnGhost}`} disabled={v.lat === null} onClick={() => setPos(null, null)}>
                    <Trash2 size={15} /> Effacer
                  </button>
                </div>
                {err("gps")}
              </div>
            </div>

            {stepAlert(2)}
            {submitError && <p className={styles.submitError} role="alert">{submitError}</p>}

            <div className={styles.actions}>
              <button type="button" className={`${styles.btn} ${styles.btnGhost}`} onClick={back} disabled={saving}>
                <ArrowLeft size={16} /> Retour
              </button>
              <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} disabled={saving}>
                <Save size={16} /> {saving ? "Enregistrement…" : "Enregistrer"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
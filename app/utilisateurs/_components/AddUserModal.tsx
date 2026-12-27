"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import styles from "../utilisateurs.module.css";
import { createUser } from "../api";
import { STATUS_LABEL, digits, type Status, type User } from "../data";
import PasswordInput from "./PasswordInput";

const MIN_PASSWORD = 8;

interface Props {
  open: boolean;
  existingPhones: string[]; // numéros déjà utilisés (chiffres uniquement)
  onClose: () => void;
  onAdded: (user: User) => void;
}

type Errors = Partial<Record<"name" | "tel" | "status" | "password" | "confirm", string>>;

export default function AddUserModal({ open, existingPhones, onClose, onAdded }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [tel, setTel] = useState("");
  const [status, setStatus] = useState<Status>("user"); // « User » par défaut : le droit le plus limité
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [formKey, setFormKey] = useState(0); // remet les champs mot de passe à « masqué » à chaque fermeture
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // La fenêtre native <dialog> gère le focus, la touche Échap et le fond assombri
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      nameRef.current?.focus();
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  const reset = () => {
    setName("");
    setTel("");
    setStatus("user");
    setPassword("");
    setConfirm("");
    setFormKey((k) => k + 1);
    setErrors({});
    setSubmitError("");
  };

  // Appelé à chaque fermeture (bouton, Échap, clic sur le fond, ajout réussi)
  const handleClosed = () => {
    reset();
    onClose();
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = "Saisissez le nom et le prénom.";
    const d = digits(tel);
    if (d.length < 8 || d.length > 15) e.tel = "Numéro de téléphone invalide.";
    else if (existingPhones.includes(d)) e.tel = "Ce numéro est déjà utilisé.";
    if (status !== "admin" && status !== "user") e.status = "Choisissez un statut.";
    if (password.length < MIN_PASSWORD) e.password = `Le mot de passe doit contenir au moins ${MIN_PASSWORD} caractères.`;
    if (confirm === "") e.confirm = "Retapez le mot de passe.";
    else if (confirm !== password) e.confirm = "Les mots de passe ne correspondent pas.";
    return e;
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      dialogRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    setSubmitError("");
    setSaving(true);
    try {
      const created = await createUser({ name: name.trim().replace(/\s+/g, " "), tel: tel.trim(), status, password });
      onAdded(created);
      onClose();
    } catch {
      setSubmitError("L'ajout a échoué. Vérifiez votre connexion puis réessayez.");
    } finally {
      setSaving(false);
    }
  };

  const a11y = (id: keyof Errors) => ({
    id: `user-${id}`,
    "aria-invalid": errors[id] ? (true as const) : undefined,
    "aria-describedby": errors[id] ? `user-${id}-err` : undefined,
  });
  const err = (id: keyof Errors) =>
    errors[id] ? <p className={styles.error} id={`user-${id}-err`} role="alert">{errors[id]}</p> : null;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="add-user-title"
      onClose={handleClosed}
      onClick={(e) => e.target === e.currentTarget && !saving && onClose()} // clic sur le fond
    >
      <form className={styles.dialogBody} noValidate onSubmit={submit}>
        <div className={styles.dialogHead}>
          <h2 id="add-user-title">Ajouter un utilisateur</h2>
          <button type="button" className={styles.iconBtn} aria-label="Fermer" onClick={onClose} disabled={saving}>
            <X size={18} />
          </button>
        </div>

        <div className={styles.field}>
          <label htmlFor="user-name">Nom &amp; prénom</label>
          <input
            {...a11y("name")}
            ref={nameRef}
            className={styles.input}
            type="text"
            autoComplete="name"
            placeholder="Ex. Rakoto Jean"
            value={name}
            onChange={(e) => { setName(e.target.value); setErrors((x) => ({ ...x, name: undefined })); }}
          />
          {err("name")}
        </div>

        <div className={styles.field}>
          <label htmlFor="user-tel">Téléphone</label>
          <input
            {...a11y("tel")}
            className={styles.input}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Ex. 034 00 000 00"
            value={tel}
            onChange={(e) => { setTel(e.target.value); setErrors((x) => ({ ...x, tel: undefined })); }}
          />
          {err("tel")}
        </div>

        <div className={styles.field}>
          <label htmlFor="user-status">Statut</label>
          <select
            {...a11y("status")}
            className={styles.select}
            value={status}
            onChange={(e) => setStatus(e.target.value as Status)}
          >
            {(Object.keys(STATUS_LABEL) as Status[]).map((s) => (
              <option key={s} value={s}>{STATUS_LABEL[s]}</option>
            ))}
          </select>
          {err("status")}
        </div>

        <PasswordInput
          key={`pw-${formKey}`}
          id="user-password"
          label="Mot de passe"
          hint={`${MIN_PASSWORD} caractères minimum.`}
          value={password}
          error={errors.password}
          onChange={(v) => { setPassword(v); setErrors((x) => ({ ...x, password: undefined, confirm: undefined })); }}
        />
        <PasswordInput
          key={`pw2-${formKey}`}
          id="user-confirm"
          label="Retapez le mot de passe"
          value={confirm}
          error={errors.confirm}
          onChange={(v) => { setConfirm(v); setErrors((x) => ({ ...x, confirm: undefined })); }}
        />

        {submitError && <p className={styles.submitError} role="alert">{submitError}</p>}

        <div className={styles.dialogActions}>
          <button type="button" className={`${styles.btn} ${styles.btnGhost}`} onClick={onClose} disabled={saving}>Annuler</button>
          <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} disabled={saving}>
            {saving ? "Ajout…" : "Ajouter"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
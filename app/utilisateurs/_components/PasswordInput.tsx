"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import styles from "../utilisateurs.module.css";

interface Props {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  autoComplete?: string;
}

/** Champ mot de passe avec bouton « afficher / masquer ». */
export default function PasswordInput({ id, label, value, onChange, error, hint, autoComplete = "new-password" }: Props) {
  const [visible, setVisible] = useState(false);
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <div className={styles.pwdWrap}>
        <input
          id={id}
          className={styles.input}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />
        <button
          type="button"
          className={styles.pwdToggle}
          aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          aria-pressed={visible}
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {error ? (
        <p className={styles.error} id={`${id}-err`} role="alert">{error}</p>
      ) : hint ? (
        <p className={styles.hint} id={`${id}-hint`}>{hint}</p>
      ) : null}
    </div>
  );
}
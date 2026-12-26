"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { ImagePlus, X } from "lucide-react";
import styles from "../ajouter.module.css";
import { MAX_PHOTO_MB } from "../form";

interface Props {
  index: number;
  file: File | null;
  error?: string;
  onChange: (file: File | null) => void;
  onReject: (message: string) => void;
}

export default function PhotoField({ index, file, error, onChange, onReject }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState<string | null>(null);
  const name = index === 0 ? "Photo principale" : `Photo ${index + 1}`;

  // Aperçu de l'image choisie (l'URL temporaire est libérée au changement / démontage)
  useEffect(() => {
    if (!file) {
      setUrl(null);
      return;
    }
    const u = URL.createObjectURL(file);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);

  const pick = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      e.target.value = "";
      onReject("Le fichier doit être une image.");
      return;
    }
    if (f.size > MAX_PHOTO_MB * 1024 * 1024) {
      e.target.value = "";
      onReject(`Image trop lourde (max ${MAX_PHOTO_MB} Mo).`);
      return;
    }
    onChange(f);
  };

  const remove = () => {
    if (inputRef.current) inputRef.current.value = "";
    onChange(null);
  };

  return (
    <div className={styles.photoWrap}>
      <label className={`${styles.photo} ${error ? styles.photoInvalid : ""}`}>
        <input
          ref={inputRef}
          id={`photo${index}`}
          type="file"
          accept="image/*"
          className={styles.srOnly}
          aria-label={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `photo${index}-err` : undefined}
          onChange={pick}
        />
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt={`Aperçu : ${name.toLowerCase()}`} />
        ) : (
          <span className={styles.photoEmpty}>
            <ImagePlus size={22} />
            <span>{name}</span>
            <small>JPG, PNG · {MAX_PHOTO_MB} Mo max</small>
          </span>
        )}
      </label>
      {file && (
        <button type="button" className={styles.photoRemove} aria-label={`Retirer : ${name.toLowerCase()}`} onClick={remove}>
          <X size={14} />
        </button>
      )}
      {error && <p className={styles.error} id={`photo${index}-err`} role="alert">{error}</p>}
    </div>
  );
}
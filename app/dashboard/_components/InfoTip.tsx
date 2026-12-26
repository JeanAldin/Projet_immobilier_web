import { Info } from "lucide-react";
import styles from "../dashboard.module.css";

export default function InfoTip({ text }: { text: string }) {
  return (
    <span className={styles.info} title={text} role="img" aria-label={text}>
      <Info size={14} />
    </span>
  );
}
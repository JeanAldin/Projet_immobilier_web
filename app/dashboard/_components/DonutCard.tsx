"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import styles from "../dashboard.module.css";
import InfoTip from "./InfoTip";
import { useMounted } from "./useMounted";

interface Slice { name: string; value: number; color: string }
interface Props { title: string; info: string; slices: Slice[]; unit: string }

export default function DonutCard({ title, info, slices, unit }: Props) {
  const mounted = useMounted();
  const total = slices.reduce((a, s) => a + s.value, 0);

  return (
    <article className={styles.card}>
      <h2 className={styles.cardTitle}>{title}</h2>
      <InfoTip text={info} />
      <div className={styles.donutBody}>
        <div className={styles.donutChart}>
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={slices} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="90%" paddingAngle={3} cornerRadius={6} startAngle={90} endAngle={-270} stroke="none">
                  {slices.map((s) => <Cell key={s.name} fill={s.color} />)}
                </Pie>
                <Tooltip formatter={(v, n) => [`${v} ${unit}`, n]} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className={styles.skeleton} aria-hidden />
          )}
          <div className={styles.donutCenter}>
            <strong>{total}</strong>
            <span>{unit}</span>
          </div>
        </div>
        <ul className={styles.legendList}>
          {slices.map((s) => (
            <li key={s.name}>
              <i style={{ background: s.color }} />
              {s.name} <b>{s.value}</b>
              <span>({Math.round((s.value / total) * 100)} %)</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
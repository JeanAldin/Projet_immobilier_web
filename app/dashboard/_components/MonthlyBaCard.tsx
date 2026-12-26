"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import styles from "../dashboard.module.css";
import { MONTHS, eur } from "../data";
import InfoTip from "./InfoTip";
import { useMounted } from "./useMounted";

interface Props {
  title: string;
  info: string;
  values: number[]; // 12 valeurs, de janvier à décembre
  color: string;
  seriesName: string;
}

const TICK = { fontSize: 11, fill: "#8b9290" };

export default function MonthlyBarCard({ title, info, values, color, seriesName }: Props) {
  const mounted = useMounted();
  const rows = MONTHS.map((m, i) => ({ short: m.short, full: m.full, value: values[i] ?? 0 }));
  const total = values.reduce((a, b) => a + b, 0);

  return (
    <article className={styles.card}>
      <h2 className={styles.cardTitle}>{title}</h2>
      <InfoTip text={info} />
      <p className={styles.cardSub}>Total sur 12 mois : <strong>{eur(total)}</strong></p>
      <div className={styles.chartBox}>
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rows} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#eef1ef" />
              <XAxis dataKey="short" interval={0} tickLine={false} axisLine={false} tick={TICK} />
              <YAxis width={38} tickLine={false} axisLine={false} tick={TICK} tickFormatter={(v: number) => `${Math.round(v / 1000)}k`} />
              <Tooltip
                cursor={{ fill: "#f4f6f5" }}
                labelFormatter={(_l, payload) => (payload?.[0]?.payload as { full?: string } | undefined)?.full ?? ""}
                formatter={(v) => [eur(Number(v)), seriesName]}
              />
              <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]} maxBarSize={18} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className={styles.skeleton} aria-hidden />
        )}
      </div>
    </article>
  );
}
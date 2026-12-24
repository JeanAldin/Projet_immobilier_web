"use client";

const BARS = [3, 5, 4, 8, 6, 10, 14, 9, 12, 20, 16, 11, 7, 9, 5, 4, 6, 3, 2, 4, 2, 1, 2, 1];
const f = (n: number) => Math.round(n).toLocaleString("en-US").replace(/,/g, " ");

interface Props {
  bounds: [number, number];
  value: [number, number];
  onChange: (v: [number, number]) => void;
}

export default function PriceRange({ bounds, value, onChange }: Props) {
  const [min, max] = bounds;
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  const step = (max - min) / 100;

  return (
    <div>
      <div className="hist" aria-hidden>
        {BARS.map((h, i) => {
          const at = min + ((i + 0.5) / BARS.length) * (max - min);
          const on = at >= value[0] && at <= value[1];
          return <i key={i} className={on ? "on" : ""} style={{ height: `${h * 4.5}%` }} />;
        })}
      </div>
      <div className="slider">
        <div className="slider__track" />
        <div className="slider__fill" style={{ left: `${pct(value[0])}%`, right: `${100 - pct(value[1])}%` }} />
        <input type="range" aria-label="Minimum price" min={min} max={max} step={step} value={value[0]}
          onChange={(e) => onChange([Math.min(+e.target.value, value[1] - step), value[1]])} />
        <input type="range" aria-label="Maximum price" min={min} max={max} step={step} value={value[1]}
          onChange={(e) => onChange([value[0], Math.max(+e.target.value, value[0] + step)])} />
      </div>
      <div className="price-boxes">
        <label><span>$</span><input readOnly value={f(value[0])} />JJ</label>
        <label><span>$</span><input readOnly value={f(value[1])} /></label>
      </div>
    </div>
  );
}

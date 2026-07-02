import { useRef, useState } from "react";

export interface ChartSeries {
  name: string;
  color: string;
  values: (number | null)[];
}

/**
 * Score-trend line chart. Custom SVG per the dataviz spec: 2px lines,
 * r≥4 markers with a 2px surface ring, hairline gridlines, legend +
 * direct end labels (the aqua series is sub-3:1 on this surface, so
 * labels + the table view below provide the required relief).
 */
export function ScoreChart(props: { labels: string[]; series: ChartSeries[] }) {
  const { labels, series } = props;
  const [hover, setHover] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const W = 680;
  const H = 260;
  const M = { l: 34, r: 152, t: 14, b: 26 };
  const iw = W - M.l - M.r;
  const ih = H - M.t - M.b;

  const x = (i: number) => M.l + (labels.length === 1 ? 0 : (i / (labels.length - 1)) * iw);
  const y = (v: number) => M.t + (1 - v / 100) * ih;

  const ticks = [0, 25, 50, 75, 100];

  function pathFor(values: (number | null)[]) {
    let d = "";
    values.forEach((v, i) => {
      if (v === null) return;
      d += (d === "" ? "M" : "L") + `${x(i).toFixed(1)},${y(v).toFixed(1)} `;
    });
    return d;
  }

  function onMove(e: React.MouseEvent<SVGRectElement>) {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const i = Math.round(((px - M.l) / iw) * (labels.length - 1));
    setHover(Math.max(0, Math.min(labels.length - 1, i)));
  }

  const hoverHasData =
    hover !== null && series.some((s) => s.values[hover] !== null);

  return (
    <div>
      <div className="chart-legend">
        {series.map((s) => (
          <span key={s.name} className="legend-item">
            <span className="legend-swatch" style={{ background: s.color }} />
            {s.name}
          </span>
        ))}
      </div>
      <div className="chart-wrap" ref={wrapRef}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Verification score by exercise, versus class median">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={M.l} x2={M.l + iw} y1={y(t)} y2={y(t)}
                stroke={t === 0 ? "var(--baseline)" : "var(--gridline)"} strokeWidth="1" />
              <text x={M.l - 8} y={y(t) + 3.5} textAnchor="end" className="axis-text">{t}</text>
            </g>
          ))}
          {labels.map((l, i) => (
            <text key={l} x={x(i)} y={H - 8} textAnchor="middle" className="axis-text">{l}</text>
          ))}

          {hoverHasData && (
            <line x1={x(hover!)} x2={x(hover!)} y1={M.t} y2={M.t + ih}
              stroke="var(--gridline)" strokeWidth="1" />
          )}

          {series.map((s) => (
            <path key={s.name} d={pathFor(s.values)} fill="none" stroke={s.color}
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          ))}

          {series.map((s) =>
            s.values.map((v, i) =>
              v === null ? null : (
                <circle key={`${s.name}-${i}`} cx={x(i)} cy={y(v)}
                  r={hover === i ? 5 : 4} fill={s.color}
                  stroke="var(--surface)" strokeWidth="2" />
              ),
            ),
          )}

          {/* direct end labels at each series' last data point */}
          {series.map((s) => {
            let last = -1;
            s.values.forEach((v, i) => { if (v !== null) last = i; });
            if (last === -1) return null;
            return (
              <text key={`lbl-${s.name}`} x={x(last) + 10} y={y(s.values[last]!) + 3.5} className="end-label">
                {s.name} · {s.values[last]}
              </text>
            );
          })}

          <rect x={M.l} y={M.t} width={iw} height={ih} fill="transparent"
            onMouseMove={onMove} onMouseLeave={() => setHover(null)} />
        </svg>

        {hoverHasData && (
          <div className="chart-tooltip" style={{ left: `${(x(hover!) / W) * 100}%` }}>
            <div className="tooltip-title">{labels[hover!]}</div>
            {series.map((s) =>
              s.values[hover!] === null ? null : (
                <div key={s.name} className="tooltip-row">
                  <span className="legend-swatch" style={{ background: s.color }} />
                  {s.name}: <strong>{s.values[hover!]}</strong>
                </div>
              ),
            )}
          </div>
        )}
      </div>

      <details className="chart-table">
        <summary>View data as table</summary>
        <table>
          <thead>
            <tr>
              <th>Exercise</th>
              {series.map((s) => <th key={s.name}>{s.name}</th>)}
            </tr>
          </thead>
          <tbody>
            {labels.map((l, i) => (
              <tr key={l}>
                <td>{l}</td>
                {series.map((s) => (
                  <td key={s.name}>{s.values[i] ?? "—"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

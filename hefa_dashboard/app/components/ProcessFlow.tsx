"use client";

import { useState } from "react";
import type { CaseData } from "../data/cases";

type Kind = "pump" | "vessel" | "heater" | "cooler" | "reactor" | "mix" | "valve" | "column" | "comp";
type Node = { id: string; label: string; x: number; y: number; kind: Kind; tags: string[]; st: string[]; note?: string; dx?: number };
type Edge = { pts: [number, number][]; s?: string; text?: string; lx?: number; ly?: number; anchor?: "start" | "middle" | "end" };

const Y1 = 240, Y2 = 450, YG = 95, YL = 185;

// Layout and names follow the DWSIM flowsheet; `tags` are the equivalent equipment in the case workbook.
const nodes: Node[] = [
  { id: "PUMP-1", label: "PUMP-1", x: 110, y: Y1, kind: "pump", tags: ["P-101"], st: ["S01", "S02"] },
  { id: "PRE", label: "Pre Treatment", x: 215, y: Y1, kind: "vessel", tags: ["H-101", "SEP-101"], st: ["S03", "S04", "S05"], note: "Feed heater and dryer; impurities leave as waste water (S04)." },
  { id: "MIX-1", label: "MIX-1", x: 320, y: Y1, kind: "mix", tags: ["MIX-101"], st: ["S06", "S07", "S08"] },
  { id: "H-1", label: "H-1", x: 410, y: Y1, kind: "heater", tags: ["H-102"], st: ["S08", "S09"] },
  { id: "HDO", label: "Hydrodeoxygenation", x: 520, y: Y1, kind: "reactor", tags: ["R-101"], st: ["S09", "S10"] },
  { id: "COOL-7", label: "Effluent Cooler-7", x: 630, y: Y1, kind: "cooler", tags: ["E-101"], st: ["S10", "S11"] },
  { id: "SEP-100", label: "SEP-100", x: 725, y: Y1, kind: "vessel", dx: 55, tags: ["VLV-101", "V-101"], st: ["S11", "S12", "S14"], note: "Water-removal separator (workbook three-phase separator V-101): sour water leaves as S14; the hydrocarbon stream goes to SEPARATOR." },
  { id: "SEPARATOR", label: "SEPARATOR", x: 830, y: Y1, kind: "vessel", dx: 45, tags: ["V-101"], st: ["S13", "S15"], note: "Gas / organic-liquid split of the same workbook separator V-101: H₂-rich gas (S13) overhead, organic liquid (S15) to P-103." },
  { id: "P-103", label: "P-103", x: 755, y: Y2, kind: "pump", tags: ["P-103"], st: ["S15", "S16"] },
  { id: "MIX-102", label: "MIX-102", x: 840, y: Y2, kind: "mix", tags: ["MIX-102"], st: ["S16", "S17", "S18"] },
  { id: "HEATER", label: "HEATER", x: 930, y: Y2, kind: "heater", tags: ["H-103"], st: ["S18", "S19"] },
  { id: "ISOM", label: "Isomerization", x: 1030, y: Y2, kind: "reactor", tags: ["R-102"], st: ["S19", "S20"] },
  { id: "H-5", label: "H-5", x: 1125, y: Y2, kind: "heater", tags: ["H-104"], st: ["S20", "S21"] },
  { id: "HCR", label: "Hydrocracking", x: 1225, y: Y2, kind: "reactor", tags: ["R-103"], st: ["S21", "S22"] },
  { id: "COOL-B", label: "Cooler", x: 1320, y: Y2, kind: "cooler", tags: ["E-102"], st: ["S22", "S23"] },
  { id: "VALVE-1", label: "VALVE-1", x: 1395, y: Y2, kind: "valve", tags: ["VLV-102"], st: ["S23", "S24"] },
  { id: "SEP-B", label: "Separator", x: 1470, y: Y2, kind: "vessel", tags: ["V-102"], st: ["S24", "S25", "S26"] },
  { id: "SCOL-1", label: "SCOL-1", x: 1590, y: Y2, kind: "column", tags: ["COL-101"], st: ["S29", "S30", "S31"], note: "Naphtha splitter." },
  { id: "DCOL-1", label: "DCOL-1", x: 1710, y: Y2, kind: "column", tags: ["COL-102"], st: ["S32", "S33", "S34"], note: "Jet / diesel fractionator." },
  { id: "MIX-103", label: "MIX-103", x: 900, y: YG, kind: "mix", tags: ["MIX-103"], st: ["S13", "S25", "S35"] },
  { id: "C3", label: "C3 gas cooler", x: 1000, y: YG, kind: "cooler", tags: [], st: ["S35"], note: "Not itemised in the workbook; gas stream S35 shown." },
  { id: "CS", label: "Gas clean-up", x: 1100, y: YG, kind: "vessel", tags: ["CS-101", "SPL-101"], st: ["S35", "S36", "S37", "S38", "S39"] },
  { id: "C1", label: "C1 compressor", x: 1200, y: YG, kind: "comp", tags: ["K-101", "MIX-104", "SPL-102"], st: ["S39", "S40", "S41", "S42"] },
];

const edges: Edge[] = [
  { pts: [[30, Y1], [88, Y1]], s: "S01", text: "Oil feed", lx: 30, ly: Y1 - 32, anchor: "start" },
  { pts: [[132, Y1], [190, Y1]], s: "S02", lx: 160, ly: Y1 - 10 },
  { pts: [[240, Y1], [298, Y1]], s: "S05", lx: 268, ly: Y1 - 10 },
  { pts: [[215, Y1 + 36], [215, Y1 + 100]], s: "S04", text: "Impurities", lx: 225, ly: Y1 + 80, anchor: "start" },
  { pts: [[320, Y1 + 100], [320, Y1 + 24]], s: "S40", text: "Pure H2", lx: 330, ly: Y1 + 90, anchor: "start" },
  { pts: [[1200, YG - 22], [1200, 20], [320, 20], [320, Y1 - 24]], s: "S42", text: "29 recycle H2 gas", lx: 760, ly: 12 },
  { pts: [[342, Y1], [388, Y1]], s: "S08", lx: 365, ly: Y1 - 10 },
  { pts: [[432, Y1], [492, Y1]], s: "S09", lx: 462, ly: Y1 - 10 },
  { pts: [[548, Y1], [608, Y1]], s: "S10", lx: 578, ly: Y1 - 10 },
  { pts: [[652, Y1], [698, Y1]], s: "S11", lx: 675, ly: Y1 - 10 },
  { pts: [[747, Y1], [808, Y1]], text: "Hydrocarbon", lx: 778, ly: Y1 - 10 },
  { pts: [[725, Y1 + 36], [725, Y1 + 100]], s: "S14", text: "S14 sour water", lx: 715, ly: Y1 + 90, anchor: "end" },
  { pts: [[830, Y1 + 36], [830, 360], [755, 360], [755, Y2 - 24]], s: "S15", lx: 840, ly: 335, anchor: "start" },
  { pts: [[830, Y1 - 36], [830, YG], [878, YG]], s: "S13", text: "H2-rich gas", lx: 820, ly: 150, anchor: "end" },
  { pts: [[779, Y2], [818, Y2]], s: "S16", lx: 798, ly: Y2 - 10 },
  { pts: [[840, Y2 + 100], [840, Y2 + 22]], s: "S17", text: "S17 H2", lx: 850, ly: Y2 + 90, anchor: "start" },
  { pts: [[862, Y2], [906, Y2]], s: "S18", lx: 884, ly: Y2 - 10 },
  { pts: [[954, Y2], [1002, Y2]], s: "S19", lx: 978, ly: Y2 - 10 },
  { pts: [[1058, Y2], [1100, Y2]], s: "S20", lx: 1079, ly: Y2 - 10 },
  { pts: [[1150, Y2], [1198, Y2]], s: "S21", lx: 1174, ly: Y2 - 10 },
  { pts: [[1252, Y2], [1296, Y2]], s: "S22", lx: 1274, ly: Y2 - 10 },
  { pts: [[1344, Y2], [1376, Y2]] },
  { pts: [[1414, Y2], [1448, Y2]], s: "S24", lx: 1431, ly: Y2 - 10 },
  { pts: [[1470, Y2 - 36], [1470, YL], [900, YL], [900, YG + 22]], s: "S25", text: "gas", lx: 1480, ly: 260, anchor: "start" },
  { pts: [[1492, Y2], [1560, Y2]], s: "S29", text: "28", lx: 1526, ly: Y2 - 10 },
  { pts: [[1590, Y2 - 62], [1590, Y2 - 120]], s: "S30", text: "36 naphtha", lx: 1590, ly: Y2 - 128 },
  { pts: [[1590, Y2 + 62], [1590, Y2 + 100], [1655, Y2 + 100], [1655, Y2], [1680, Y2]], s: "S31", text: "37", lx: 1620, ly: Y2 + 92 },
  { pts: [[1710, Y2 - 62], [1710, Y2 - 120]], s: "S33", text: "38 jet / SAF", lx: 1710, ly: Y2 - 128 },
  { pts: [[1710, Y2 + 62], [1710, Y2 + 120]], s: "S34", text: "39 diesel", lx: 1710, ly: Y2 + 136 },
  { pts: [[922, YG], [976, YG]], s: "S35", lx: 949, ly: YG - 10 },
  { pts: [[1024, YG], [1076, YG]] },
  { pts: [[1122, YG], [1176, YG]], s: "S36", lx: 1149, ly: YG - 10 },
  { pts: [[1100, YG - 22], [1100, 45]], s: "S37", text: "CO2/H2O/C3+ out", lx: 1090, ly: 52, anchor: "end" },
];

const f = (n: unknown, d = 0) => (typeof n === "number" ? n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }) : "n/a");
const S = "#6b7280";

function Shape({ n, active }: { n: Node; active: boolean }) {
  const st = { fill: n.kind === "reactor" ? "#e5e7eb" : "#f9fafb", stroke: active ? "#2563eb" : "#4b5563", strokeWidth: active ? 3 : 1.5 };
  const { x, y } = n;
  switch (n.kind) {
    case "pump": return <><circle cx={x} cy={y} r={22} {...st} /><path d={`M${x} ${y - 22}L${x + 20} ${y - 8}`} stroke={S} /></>;
    case "vessel": return <rect x={x - 22} y={y - 36} width={44} height={72} rx={20} {...st} />;
    case "reactor": return <><rect x={x - 26} y={y - 36} width={52} height={72} rx={8} {...st} /><path d={`M${x - 26} ${y - 36}L${x + 26} ${y + 36}M${x + 26} ${y - 36}L${x - 26} ${y + 36}`} stroke={S} /></>;
    case "heater": case "cooler": return <><rect x={x - 17} y={y - 17} width={34} height={34} transform={`rotate(45 ${x} ${y})`} {...st} /><text x={x} y={y + 5} textAnchor="middle" fontSize="13" fontWeight="600" fill="#374151">{n.kind === "heater" ? "H" : "C"}</text></>;
    case "mix": return <polygon points={`${x - 22},${y - 22} ${x + 22},${y} ${x - 22},${y + 22}`} {...st} />;
    case "valve": return <polygon points={`${x - 18},${y - 14} ${x + 18},${y + 14} ${x + 18},${y - 14} ${x - 18},${y + 14}`} {...st} />;
    case "column": return <><rect x={x - 30} y={y - 62} width={60} height={124} rx={14} {...st} />{[-36, -12, 12, 36].map((d) => <path key={d} d={`M${x - 30} ${y + d}H${x + 30}`} stroke={S} />)}</>;
    default: return <polygon points={`${x - 22},${y - 22} ${x + 22},${y - 12} ${x + 22},${y + 12} ${x - 22},${y + 22}`} {...st} />;
  }
}

export default function ProcessFlow({ c }: { c: CaseData }) {
  const [sel, setSel] = useState("HDO");
  const node = nodes.find((n) => n.id === sel)!;
  const eq = (t: string) => c.equipment[t];
  const sub = (n: Node) => {
    const e = n.tags.length ? eq(n.tags[n.tags.length - 1]) : undefined;
    if (!e) return "";
    if (n.kind === "pump" || n.kind === "comp") return `${f(e.Pin, 0)}→${f(e.Pout, 0)} bar`;
    return `${f(e.Tout, 0)} °C · ${f(e.Pout, 1)} bar`;
  };
  const kpis: [string, string, string][] = [
    ["SAF (S33)", f(c.saf), "kg/h"], ["Diesel / heavy (S34)", f(c.diesel), "kg/h"], ["Naphtha (S30)", f(c.naphtha), "kg/h"],
    ["Fresh H₂ (S40)", f(c.freshH2, 1), "kg/h"], ["Recycle H₂ purity", f(c.recPurity, 1), "mol%"],
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {kpis.map(([l, v, u]) => (
          <div key={l} className="rounded border border-gray-300 p-3">
            <p className="text-xs text-gray-600">{l}</p>
            <p className="mt-1"><span className="text-xl font-semibold tabular-nums">{v}</span> <span className="text-xs text-gray-600">{u}</span></p>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded border border-gray-300 bg-white">
        <svg viewBox="0 0 1800 620" className="h-auto min-w-[1100px] w-full" role="group" aria-label="HEFA process flow diagram">
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={S} /></marker>
          </defs>
          {edges.map((e, i) => {
            const stm = e.s ? c.streams[e.s] : undefined;
            const t = e.text ?? "";
            const v = stm ? `${t ? t + " · " : ""}${f(stm.kgh)} kg/h` : t;
            return (
              <g key={i}>
                <polyline points={e.pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={S} strokeWidth="1.6" markerEnd="url(#arr)" />
                {v && <text x={e.lx} y={e.ly} textAnchor={e.anchor ?? "middle"} fontSize="11" fill="#374151">{v}</text>}
              </g>
            );
          })}
          {nodes.map((n) => (
            <g key={n.id} role="button" tabIndex={0} aria-label={n.label} aria-pressed={sel === n.id} className="cursor-pointer outline-none focus-visible:opacity-80"
              onClick={() => setSel(n.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSel(n.id)}>
              <Shape n={n} active={sel === n.id} />
              <text x={n.x + (n.dx ?? 0)} y={n.y + (n.kind === "column" ? 80 : 54)} textAnchor="middle" fontSize="12" fontWeight="600" fill="#111827">{n.label}</text>
              <text x={n.x + (n.dx ?? 0)} y={n.y + (n.kind === "column" ? 95 : 69)} textAnchor="middle" fontSize="10.5" fill="#4b5563">{sub(n)}</text>
            </g>
          ))}
        </svg>
      </div>

      <div className="rounded border border-gray-300 p-4" aria-live="polite">
        <p className="font-medium">{node.label}</p>
        {node.note && <p className="mt-1 text-sm text-gray-600">{node.note}</p>}
        {node.tags.length > 0 && <p className="mt-1 text-xs text-gray-500">Workbook equipment: {node.tags.join(", ")}</p>}

        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-gray-100"><tr>{["Equipment", "T in → out (°C)", "P in → out (bar)", "Duty (kW)", "Operating basis"].map((h) => <th key={h} className="whitespace-nowrap border-b border-gray-300 px-3 py-2">{h}</th>)}</tr></thead>
            <tbody>
              {node.tags.filter(eq).map((t) => { const e = eq(t); return (
                <tr key={t} className="align-top">
                  <td className="border-b border-gray-200 px-3 py-2">{t} <span className="text-gray-500">{e.name}</span></td>
                  <td className="border-b border-gray-200 px-3 py-2 tabular-nums">{f(e.Tin, 1)} → {f(e.Tout, 1)}</td>
                  <td className="border-b border-gray-200 px-3 py-2 tabular-nums">{f(e.Pin, 1)} → {f(e.Pout, 1)}</td>
                  <td className="border-b border-gray-200 px-3 py-2 tabular-nums">{typeof e.duty === "number" ? `${f(e.duty, 1)} (${e.type})` : "Not available"}</td>
                  <td className="border-b border-gray-200 px-3 py-2">{e.param}</td>
                </tr>); })}
              {node.tags.length === 0 && <tr><td className="px-3 py-2 text-gray-600" colSpan={5}>No equipment row in the workbook.</td></tr>}
            </tbody>
          </table>
        </div>

        {c.reactors[node.tags[0]] && (() => { const r = c.reactors[node.tags[0]]; return (
          <p className="mt-3 text-sm text-gray-700">Feed {f(r.feed)} kg/h · H₂ in {f(r.h2in, 1)} kg/h · H₂ used {f(r.h2used, 1)} kg/h · conversion {f(r.conv * 100)}% · local H₂:oil {f(r.h2oil, 2)} mol/mol</p>); })()}
        {c.columns[node.tags[0]] && (() => { const k = c.columns[node.tags[0]]; return (
          <p className="mt-3 text-sm text-gray-700">Reflux ratio {k.reflux} · top {f(k.Ttop, 0)} °C / bottom {f(k.Tbot, 0)} °C · condenser {f(k.qc)} kW · reboiler {f(k.qr)} kW · distillate {f(k.dist)} kg/h ({f(k.purity * 100, 1)} wt% main product)</p>); })()}

        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-gray-100"><tr>{["Stream", "Name", "Phase", "T (°C)", "P (bar)", "Flow (kg/h)", "H₂ (kg/h)"].map((h) => <th key={h} className="whitespace-nowrap border-b border-gray-300 px-3 py-2">{h}</th>)}</tr></thead>
            <tbody>
              {node.st.map((id) => { const s = c.streams[id]; return s ? (
                <tr key={id}>
                  <td className="border-b border-gray-200 px-3 py-2 font-mono text-xs">{id}</td>
                  <td className="border-b border-gray-200 px-3 py-2">{s.name}</td>
                  <td className="border-b border-gray-200 px-3 py-2">{s.phase}</td>
                  <td className="border-b border-gray-200 px-3 py-2 tabular-nums">{f(s.T, 1)}</td>
                  <td className="border-b border-gray-200 px-3 py-2 tabular-nums">{f(s.P, 2)}</td>
                  <td className="border-b border-gray-200 px-3 py-2 tabular-nums">{f(s.kgh, 1)}</td>
                  <td className="border-b border-gray-200 px-3 py-2 tabular-nums">{f(s.h2, 1)}</td>
                </tr>) : null; })}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-xs text-gray-500">Layout follows the DWSIM flowsheet. Values come from the steady-state case workbook, matched by function (for example SCOL-1 is workbook COL-101). Phases are assumed, not flashed.</p>
    </div>
  );
}
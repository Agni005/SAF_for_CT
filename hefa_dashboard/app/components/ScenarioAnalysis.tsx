"use client";

import { useState } from "react";
import { scenarios, basis, trends, sources } from "../data/scenarios";

const BASE_ID = "TP-02";
const FILTERS = [
  { label: "All cases", match: () => true },
  {
    label: "Temperature / pressure",
    match: (s: { study: string }) => s.study.startsWith("Temperature"),
  },
  {
    label: "Composition",
    match: (s: { study: string }) => s.study.startsWith("Composition"),
  },
];

const base = scenarios.find((s) => s.id === BASE_ID)!;
const best = scenarios.reduce((a, b) => (b.yieldPct > a.yieldPct ? b : a));
const maxSaf = Math.max(...scenarios.map((s) => s.safKgH));

function fmt(n: number, digits = 0) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function delta(value: number, ref: number, digits = 1) {
  const d = value - ref;
  if (Math.abs(d) < 0.05) return "–";
  return `${d > 0 ? "+" : "−"}${fmt(Math.abs(d), digits)}`;
}

export default function ScenarioAnalysis() {
  const [filterIndex, setFilterIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(BASE_ID);

  const visible = scenarios.filter(FILTERS[filterIndex].match);
  const selected = scenarios.find((s) => s.id === selectedId) ?? base;

  return (
    <div className="space-y-5">
      <div
        role="note"
        className="rounded border border-amber-400 bg-amber-50 p-3 text-sm text-amber-900"
      >
        <span className="font-semibold">Screening estimates.</span> These values
        come from a synthetic sensitivity workbook. They are not measured plant
        data and not DWSIM output. Only the 330 °C / 40 bar base case and the
        80 wt% yield anchor come directly from the project presentation.
      </div>

      {/* Headline numbers */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded border border-gray-300 p-4">
          <p className="text-sm text-gray-600">Base case SAF rate</p>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-semibold">{fmt(base.safKgH)}</span>
            <span className="text-sm text-gray-600">kg/h</span>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            {base.tempC} °C, {base.pressureBar} bar, {base.yieldPct} wt% yield
          </p>
        </div>
        <div className="rounded border border-gray-300 p-4">
          <p className="text-sm text-gray-600">Base case H₂ consumption</p>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-semibold">{fmt(base.h2KgH)}</span>
            <span className="text-sm text-gray-600">kg/h</span>
          </div>
          <p className="mt-2 text-xs text-gray-500">2.2 kg H₂ per 100 kg UCO</p>
        </div>
        <div className="rounded border border-gray-300 p-4">
          <p className="text-sm text-gray-600">Highest modelled yield</p>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-semibold">{best.yieldPct}</span>
            <span className="text-sm text-gray-600">wt%</span>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            {best.id}: {best.tempC} °C, {best.pressureBar} bar
          </p>
        </div>
        <div className="rounded border border-gray-300 p-4">
          <p className="text-sm text-gray-600">SAF gain at highest yield</p>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-semibold">
              {delta(best.safKgH, base.safKgH, 0)}
            </span>
            <span className="text-sm text-gray-600">kg/h vs base</span>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            H₂ use {delta(best.h2KgH, base.h2KgH, 1)} kg/h
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter cases">
        {FILTERS.map((f, i) => (
          <button
            key={f.label}
            onClick={() => setFilterIndex(i)}
            aria-pressed={filterIndex === i}
            className={`rounded border px-3 py-1 text-sm ${
              filterIndex === i
                ? "border-gray-700 bg-gray-200 font-semibold"
                : "border-gray-400 hover:bg-gray-100"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Bar chart: SAF product rate, zero-based */}
      <div className="rounded border border-gray-300 p-4">
        <p className="mb-1 text-sm font-medium">Estimated SAF product rate</p>
        <p className="mb-4 text-xs text-gray-500">
          kg/h, bars start at zero. The dark bar is the base case; click a row to
          see details.
        </p>
        <ul className="space-y-2">
          {visible.map((s) => (
            <li key={s.id}>
              <button
                onClick={() => setSelectedId(s.id)}
                aria-pressed={selectedId === s.id}
                className="grid w-full grid-cols-[4.5rem_1fr_4.5rem] items-center gap-3 text-left text-sm"
              >
                <span className="font-mono text-xs text-gray-600">{s.id}</span>
                <span className="h-5 border border-gray-300 bg-gray-100">
                  <span
                    className={`block h-full ${
                      s.id === BASE_ID ? "bg-gray-700" : "bg-gray-400"
                    } ${selectedId === s.id ? "outline outline-2 outline-blue-600" : ""}`}
                    style={{ width: `${(s.safKgH / maxSaf) * 100}%` }}
                  />
                </span>
                <span className="text-right tabular-nums">{fmt(s.safKgH)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded border border-gray-300">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-gray-100">
            <tr>
              {[
                "Case",
                "Changed input",
                "Temp (°C)",
                "Pressure (bar)",
                "H₂ purity (mol%)",
                "Triolein / oleic / water (wt%)",
                "Yield (wt%)",
                "SAF (kg/h)",
                "Δ SAF vs base",
                "H₂ use (kg/h)",
              ].map((h) => (
                <th
                  key={h}
                  className="whitespace-nowrap border-b border-gray-300 px-3 py-3"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((s) => (
              <tr
                key={s.id}
                onClick={() => setSelectedId(s.id)}
                className={`cursor-pointer ${
                  selectedId === s.id ? "bg-gray-100" : "hover:bg-gray-50"
                }`}
              >
                <td className="border-b border-gray-200 px-3 py-2 font-mono text-xs">
                  {s.id}
                </td>
                <td className="border-b border-gray-200 px-3 py-2">
                  {s.changed}
                </td>
                <td className="border-b border-gray-200 px-3 py-2 tabular-nums">
                  {s.tempC}
                </td>
                <td className="border-b border-gray-200 px-3 py-2 tabular-nums">
                  {s.pressureBar}
                </td>
                <td className="border-b border-gray-200 px-3 py-2 tabular-nums">
                  {s.h2Purity}
                </td>
                <td className="whitespace-nowrap border-b border-gray-200 px-3 py-2 tabular-nums">
                  {s.triolein} / {s.oleic} / {s.water}
                </td>
                <td className="border-b border-gray-200 px-3 py-2 tabular-nums">
                  {s.yieldPct}
                </td>
                <td className="border-b border-gray-200 px-3 py-2 tabular-nums">
                  {fmt(s.safKgH)}
                </td>
                <td className="border-b border-gray-200 px-3 py-2 tabular-nums">
                  {delta(s.safKgH, base.safKgH, 0)}
                </td>
                <td className="border-b border-gray-200 px-3 py-2 tabular-nums">
                  {fmt(s.h2KgH, 1)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Selected case detail */}
      <div className="rounded border border-gray-300 p-4" aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-medium">
            {selected.id}: {selected.changed}
          </p>
          <p className="text-xs text-gray-500">{selected.study}</p>
        </div>
        <p className="mt-2 text-sm">{selected.interpretation}</p>
        <p className="mt-3 text-xs text-gray-600">
          <span className="font-medium">Data status:</span> {selected.status}
        </p>
        <p className="mt-1 text-xs text-gray-600">
          <span className="font-medium">H₂:oil ratio:</span> {selected.h2Ratio}
        </p>
      </div>

      {/* Reference material */}
      <details className="rounded border border-gray-300 p-4">
        <summary className="cursor-pointer text-sm font-medium">
          Expected trends and what to verify in DWSIM
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="border-b border-gray-300 px-3 py-2">Input change</th>
                <th className="border-b border-gray-300 px-3 py-2">Expected trend</th>
                <th className="border-b border-gray-300 px-3 py-2">Verify</th>
              </tr>
            </thead>
            <tbody>
              {trends.map((t) => (
                <tr key={t.change} className="align-top">
                  <td className="border-b border-gray-200 px-3 py-2">{t.change}</td>
                  <td className="border-b border-gray-200 px-3 py-2">{t.trend}</td>
                  <td className="border-b border-gray-200 px-3 py-2">{t.verify}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <details className="rounded border border-gray-300 p-4">
        <summary className="cursor-pointer text-sm font-medium">
          Basis and assumptions
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="border-b border-gray-300 px-3 py-2">Parameter</th>
                <th className="border-b border-gray-300 px-3 py-2">Value</th>
                <th className="border-b border-gray-300 px-3 py-2">Unit</th>
                <th className="border-b border-gray-300 px-3 py-2">Basis / limitation</th>
              </tr>
            </thead>
            <tbody>
              {basis.map((b) => (
                <tr key={b.parameter} className="align-top">
                  <td className="border-b border-gray-200 px-3 py-2">{b.parameter}</td>
                  <td className="border-b border-gray-200 px-3 py-2">{b.value}</td>
                  <td className="border-b border-gray-200 px-3 py-2">{b.unit}</td>
                  <td className="border-b border-gray-200 px-3 py-2">{b.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <details className="rounded border border-gray-300 p-4">
        <summary className="cursor-pointer text-sm font-medium">
          Sources and notes
        </summary>
        <dl className="mt-3 space-y-3 text-sm">
          {sources.map((s) => (
            <div key={s.topic}>
              <dt className="font-medium">{s.topic}</dt>
              <dd className="text-gray-700">{s.note}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}


"use client";

import { useState } from "react";
import ScenarioAnalysis from "./components/ScenarioAnalysis";
import ProcessFlow from "./components/ProcessFlow";
import { cases, type CaseData } from "./data/cases";

const fmt = (n: number | null | undefined, d = 0) =>
  typeof n === "number"
    ? n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d })
    : "n/a";

// Process readings come from the steady-state case workbook (model values, not live instruments).
function makeReadings(c: CaseData) {
  return [
    { label: "HDO Reactor Temperature", tag: "TT-101", value: fmt(c.reactors["R-101"].T), unit: "°C" },
    { label: "HDO Reactor Pressure", tag: "PT-101", value: fmt(c.reactors["R-101"].P), unit: "bar" },
    { label: "Isomerization Temperature", tag: "TT-201", value: fmt(c.reactors["R-102"].T), unit: "°C" },
    { label: "Hydrocracking Temperature", tag: "TT-301", value: fmt(c.reactors["R-103"].T), unit: "°C" },
    { label: "Oil Feed Rate", tag: "FT-101", value: fmt(c.feed), unit: "kg/h" },
    { label: "Total H₂/Oil Ratio", tag: "FT-102", value: fmt(c.h2oil), unit: "mol/mol" },
    { label: "Recycle H₂ Purity", tag: "AT-101", value: fmt(c.recPurity, 1), unit: "mol%" },
    { label: "Fresh H₂ Flow", tag: "FT-103", value: fmt(c.freshH2, 1), unit: "kg/h" },
    { label: "SAF Production Rate", tag: "FT-201", value: fmt(c.saf), unit: "kg/h" },
    { label: "SAF Yield on Fresh Oil", tag: "AT-201", value: fmt(c.yieldPct, 1), unit: "wt%" },
    { label: "SAF Freezing Point", tag: "AT-202", value: "—", unit: "not in model" },
  ];
}

const initialLoops = [
  { name: "HDO Temperature Control", tag: "TIC-101", mode: "AUTO" },
  { name: "Heater Outlet Temperature", tag: "TIC-102", mode: "AUTO" },
  { name: "Reactor Pressure Control", tag: "PIC-101", mode: "AUTO" },
  { name: "H₂ Recycle Flow", tag: "FIC-101", mode: "AUTO" },
  { name: "HP Separator Level", tag: "LIC-101", mode: "AUTO" },
  { name: "Column Reflux Control", tag: "FIC-201", mode: "AUTO" },
  { name: "Quench H₂ Flow", tag: "FIC-102", mode: "MANUAL" },
];

const tanks = [
  { name: "Feed Oil", tag: "TK-101", level: 71 },
  { name: "SAF Product", tag: "TK-201", level: 74 },
  { name: "Diesel", tag: "TK-202", level: 54 },
  { name: "Naphtha", tag: "TK-203", level: 38 },
];

function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="mb-3 border-b border-gray-300 pb-2 text-base font-semibold text-gray-800">
      {children}
    </h2>
  );
}

export default function Home() {
  const [loops, setLoops] = useState(initialLoops);
  const [activePage, setActivePage] = useState("Overview");
  const [caseIndex, setCaseIndex] = useState(0);
  const c = cases[caseIndex];
  const readings = makeReadings(c);
  const tankFlows: Record<string, number> = { "TK-101": c.feed, "TK-201": c.saf, "TK-202": c.diesel, "TK-203": c.naphtha };

  function toggleMode(index: number) {
    setLoops((current) =>
      current.map((loop, i) =>
        i === index
          ? { ...loop, mode: loop.mode === "AUTO" ? "MANUAL" : "AUTO" }
          : loop
      )
    );
  }

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-300 px-6 py-4">
        <div>
          <h1 className="text-xl font-bold">
            Sustainable Aviation Fuel Production
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            HEFA Process Monitoring System
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <label className="flex items-center gap-2">
            <span className="text-gray-600">Operating case</span>
            <select
              value={caseIndex}
              onChange={(e) => setCaseIndex(Number(e.target.value))}
              className="rounded border border-gray-400 bg-white px-2 py-1"
            >
              {cases.map((k, i) => (
                <option key={k.id} value={i}>
                  {k.label}: {k.changed}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-green-600" />
            <span>System Normal</span>
          </div>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-85px)] flex-col md:flex-row">
        <aside className="w-full border-b border-gray-300 p-4 md:w-52 md:border-b-0 md:border-r">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
            Navigation
          </p>

          {["Overview", "Process Flow", "Tank Levels", "Scenarios", "Alarms", "Controls"].map(
            (item) => (
              <button
                key={item}
                onClick={() => {
                  setActivePage(item);
                  document.getElementById(item)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className={`mb-1 block w-full rounded px-3 py-2 text-left text-sm ${
                  activePage === item
                    ? "bg-gray-200 font-semibold"
                    : "hover:bg-gray-100"
                }`}
              >
                
                {item}
              </button>
            )
          )}
        </aside>

        <div className="min-w-0 flex-1 space-y-8 p-5 md:p-6">
          <section id="Overview" className="scroll-mt-5">
            <SectionTitle>Process Readings</SectionTitle>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {readings.map((item) => (
                <div
                  key={item.tag}
                  className="rounded border border-gray-300 p-4"
                >
                  <p className="text-sm text-gray-600">{item.label}</p>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-2xl font-semibold">{item.value}</span>
                    <span className="text-sm text-gray-600">{item.unit}</span>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">{item.tag}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="Tank Levels" className="scroll-mt-5">
            <SectionTitle>Storage Tank Levels</SectionTitle>

            <div className="hover-grow grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {tanks.map((tank) => (
                <div
                  key={tank.tag}
                  className="rounded border border-gray-300 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{tank.name}</span>
                    <span className="text-xs text-gray-500">{tank.tag}</span>
                  </div>

                  <div className="mt-4 h-4 border border-gray-400 bg-gray-100">
                    <div
                      className="h-full bg-gray-500"
                      style={{ width: `${tank.level}%` }}
                    />
                  </div>

                  <p className="mt-2 text-sm">{tank.level}% full</p>
                  <p className="mt-1 text-xs text-gray-500">Model flow: {fmt(tankFlows[tank.tag])} kg/h</p>
                </div>
              ))}
            </div>
          </section>

          <section id="Process Flow" className="scroll-mt-5">
            <SectionTitle>HEFA Process Flow</SectionTitle>
            <ProcessFlow c={c} />
          </section>

          <section id="Scenarios" className="scroll-mt-5">
            <SectionTitle>Scenario Sensitivity Analysis</SectionTitle>
            <ScenarioAnalysis />
          </section>

          <section id="Alarms" className="scroll-mt-5">
            <SectionTitle>Alarms and System Status</SectionTitle>

            <div className="rounded border border-gray-300 p-4">
              <p className="font-medium">
                <span className="mr-2">✓</span>
                No active alarms
              </p>
              <p className="mt-2 text-sm text-gray-600">
                System status: Normal
              </p>
            </div>
          </section>

          <section id="Controls" className="scroll-mt-5">
            <SectionTitle>Control Loop Modes</SectionTitle>

            <div className="overflow-x-auto rounded border border-gray-300">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border-b border-gray-300 px-4 py-3">Control Loop</th>
                    <th className="border-b border-gray-300 px-4 py-3">Tag</th>
                    <th className="border-b border-gray-300 px-4 py-3">Mode</th>
                    <th className="border-b border-gray-300 px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {loops.map((loop, index) => (
                    <tr key={loop.tag}>
                      <td className="border-b border-gray-200 px-4 py-3">
                        {loop.name}
                      </td>
                      <td className="border-b border-gray-200 px-4 py-3">
                        {loop.tag}
                      </td>
                      <td className="border-b border-gray-200 px-4 py-3">
                        {loop.mode}
                      </td>
                      <td className="border-b border-gray-200 px-4 py-3">
                        <button
                          onClick={() => toggleMode(index)}
                          className="rounded border border-gray-400 px-3 py-1 hover:bg-gray-100"
                        >
                          Switch mode
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

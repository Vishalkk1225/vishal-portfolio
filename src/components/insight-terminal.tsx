"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const QUERY = `SELECT skill, impact
FROM vishal_kk
WHERE role = 'Data Analyst'
ORDER BY impact DESC;`;

const RESULTS = [
  { skill: "Predictive Modeling", impact: "89% acc." },
  { skill: "SQL Warehousing", impact: "Star schema" },
  { skill: "Fairness Auditing", impact: "Bias flagged" },
  { skill: "BI Dashboards", impact: "KPI-ready" },
];

export default function InsightTerminal() {
  const [typed, setTyped] = useState("");
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    let i = 0;
    const typeInterval = setInterval(() => {
      i += 1;
      setTyped(QUERY.slice(0, i));
      if (i >= QUERY.length) {
        clearInterval(typeInterval);
        setTimeout(() => setShowResults(true), 350);
      }
    }, 22);
    return () => clearInterval(typeInterval);
  }, []);

  return (
    <div className="glass w-full max-w-md overflow-hidden rounded-2xl shadow-2xl shadow-black/40">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 font-mono text-[11px] text-text-faint">insight_terminal.sql</span>
      </div>
      <div className="p-5 font-mono text-[13px] leading-relaxed">
        <pre className="whitespace-pre-wrap text-text-muted">
          <span className="text-aurora-cyan">{"> "}</span>
          {typed}
          {typed.length < QUERY.length && <span className="caret h-4 align-middle" />}
        </pre>

        <AnimatePresence>
          {showResults && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 border-t border-line pt-4"
            >
              <div className="mb-2 grid grid-cols-[1fr_auto] gap-x-4 text-[11px] uppercase tracking-wider text-text-faint">
                <span>skill</span>
                <span>impact</span>
              </div>
              {RESULTS.map((row, idx) => (
                <motion.div
                  key={row.skill}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="grid grid-cols-[1fr_auto] gap-x-4 py-1.5 text-text"
                >
                  <span>{row.skill}</span>
                  <span className="text-aurora-cyan">{row.impact}</span>
                </motion.div>
              ))}
              <p className="mt-3 text-[11px] text-text-faint">4 rows returned · 0.03s</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

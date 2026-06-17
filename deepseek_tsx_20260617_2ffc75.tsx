'use client';

import { useState } from 'react';

export default function CalculatorsPage() {
  const [sipAmount, setSipAmount] = useState(5000);
  const [sipYears, setSipYears] = useState(10);
  const [sipReturn, setSipReturn] = useState(12);
  const [result, setResult] = useState<number | null>(null);

  const calculateSIP = () => {
    const monthlyRate = sipReturn / 12 / 100;
    const months = sipYears * 12;
    const futureValue = sipAmount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    setResult(futureValue);
  };

  return (
    <div className="container py-24">
      <h1 className="text-4xl font-serif font-light mb-8">Investment Calculators</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 bg-carbon rounded-2xl border border-white/5">
          <h2 className="text-xl font-semibold mb-4">SIP Calculator</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-frost">Monthly Investment (₹)</label>
              <input type="range" min="500" max="100000" step="500" value={sipAmount} onChange={e => setSipAmount(Number(e.target.value))} className="w-full" />
              <span className="text-sm">₹{sipAmount.toLocaleString()}</span>
            </div>
            <div>
              <label className="text-sm text-frost">Time (Years)</label>
              <input type="range" min="1" max="30" value={sipYears} onChange={e => setSipYears(Number(e.target.value))} className="w-full" />
              <span className="text-sm">{sipYears} yrs</span>
            </div>
            <div>
              <label className="text-sm text-frost">Expected Return (%)</label>
              <input type="range" min="4" max="20" step="0.5" value={sipReturn} onChange={e => setSipReturn(Number(e.target.value))} className="w-full" />
              <span className="text-sm">{sipReturn}%</span>
            </div>
            <button onClick={calculateSIP} className="cta-pill w-full justify-center">Calculate</button>
            {result !== null && (
              <div className="mt-4 p-4 bg-obsidian rounded-xl">
                <p className="text-sm text-frost">Future Value</p>
                <p className="text-2xl font-mono text-paper-white">₹{result.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
              </div>
            )}
          </div>
        </div>
        {/* FD and Lumpsum calculators similar */}
      </div>
    </div>
  );
}
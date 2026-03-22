'use client';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function AcquisitionTargetProfilePage() {
  const [form, setForm] = useState({ rationale: '', criteria: '', valuation: '', synergies: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `Generate an ideal acquisition target profile:

**Strategic Rationale:** ${form.rationale}
**Target Criteria:** ${form.criteria}
**Valuation Range:** ${form.valuation}
**Expected Synergies:** ${form.synergies}

Include:
1. Strategic rationale for the acquisition
2. Ideal target profile by category:
   - Product criteria
   - Market criteria
   - Team criteria
   - Financial criteria
3. Valuation framework
4. Priority synergies (cost and revenue)
5. Sources for identifying targets
6. Deal structure considerations`,
      }),
    });
    const data = await res.json();
    setOutput(data.result || 'Error generating profile.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-2">AI Acquisition Target Profile Generator</h1>
        <p className="text-slate-400 mb-8">Generate ideal M&A target profiles with criteria and identification sources</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Strategic Rationale</label>
                <textarea className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm resize-y h-16" placeholder="e.g., Expand into European market, acquire complementary technology" value={form.rationale} onChange={e => setForm({ ...form, rationale: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Target Criteria</label>
                <textarea className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm resize-y h-16" placeholder="e.g., B2B SaaS, $5-20M ARR, 50-200 employees, strong engineering team" value={form.criteria} onChange={e => setForm({ ...form, criteria: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Valuation Range</label>
                <input className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" placeholder="e.g., 5-10x ARR, $20-50M" value={form.valuation} onChange={e => setForm({ ...form, valuation: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Expected Synergies</label>
                <textarea className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm resize-y h-16" placeholder="e.g., $2M cost synergies, $5M new revenue from cross-sell" value={form.synergies} onChange={e => setForm({ ...form, synergies: e.target.value })} />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-all">
                {loading ? 'Generating Profile...' : 'Generate Target Profile'}
              </button>
            </form>
          </div>
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-emerald-300">Target Profile</h2>
            <div className="h-[500px] overflow-y-auto">
              {output ? <div className="text-slate-200 leading-relaxed"><ReactMarkdown>{output}</ReactMarkdown></div> : <p className="text-slate-500 italic">Your target profile will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

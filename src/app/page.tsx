"use client";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ orgName: "", bylawsNeeded: "", state: "", boardSize: "", policiesRequired: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.orgName || !form.state) { setError("Please fill in required fields."); return; }
    setError(""); setLoading(true); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "board-governance", ...form }) });
      const data = await res.json();
      setResult(data.result || "No response generated.");
    } catch { setError("Failed to generate. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <div style={{ borderLeft: "4px solid hsl(270deg, 70%, 60%)" }} className="pl-4">
          <h1 className="text-3xl font-bold">AI Board Governance Document Generator</h1>
          <p className="text-gray-400 mt-1">Generate bylaws, policies, and governance frameworks for nonprofit boards</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Organization Name *</label>
            <input name="orgName" value={form.orgName} onChange={handleChange} placeholder="e.g. Pathways Education nonprofit" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">State / Jurisdiction *</label>
              <input name="state" value={form.state} onChange={handleChange} placeholder="e.g. California, Delaware" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Desired Board Size</label>
              <input name="boardSize" value={form.boardSize} onChange={handleChange} placeholder="e.g. 9-15 members" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition" />
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Documents Needed</label>
            <select name="bylawsNeeded" value={form.bylawsNeeded} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition">
              <option value="">Select documents...</option>
              <option>Bylaws Only</option>
              <option>Bylaws + Articles of Incorporation</option>
              <option>Full Governance Package (Bylaws + Policies)</option>
              <option>Policy Manual Only</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Key Policies to Include</label>
            <textarea name="policiesRequired" value={form.policiesRequired} onChange={handleChange} rows={3} placeholder="e.g. Conflict of interest, financial oversight, executive compensation, board nomination..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition resize-none" />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button onClick={handleSubmit} disabled={loading} style={{ background: "hsl(270deg, 70%, 60%)" }} className="w-full py-3 rounded-lg font-semibold text-white hover:opacity-90 transition disabled:opacity-50">
            {loading ? "Generating Documents..." : "Generate Governance Documents"}
          </button>
        </div>
        {result && (
          <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(270deg, 70%, 60%)" }}>Governance Documents</h2>
            <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}

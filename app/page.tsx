"use client";
import React, { useState } from "react";

export default function NirapodNatoreApp() {
  const [activeTab, setActiveTab] = useState("risk");

  const [riskForm, setRiskForm] = useState({
    age: 24,
    underage_marriage: 0,
    financially_dependent: 1,
    dowry_demand: 0,
    extramarital_affair: 0,
    household_dispute: 0,
    education_work_blocked: 0,
    local_salish_failed: 0,
  });
  const [riskResult, setRiskResult] = useState<any>(null);
  const [loadingRisk, setLoadingRisk] = useState(false);

  const [chatInput, setChatInput] = useState("");
  const [chatReply, setChatReply] = useState("");
  const [loadingChat, setLoadingChat] = useState(false);

  const [evidenceDesc, setEvidenceDesc] = useState("");
  const [evidenceLoc, setEvidenceLoc] = useState("Natore Sadar");
  const [evidenceResult, setEvidenceResult] = useState<any>(null);

  const BACKEND_URL = "https://nirapod-natore-project.onrender.com";

  const handleRiskCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingRisk(true);
    try {
      const res = await fetch(`${BACKEND_URL}/predict-risk`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(riskForm),
      });
      const data = await res.json();
      setRiskResult(data);
    } catch {
      alert("Backend সার্ভার চালু আছে কি না চেক করুন!");
    }
    setLoadingRisk(false);
  };

  const handleChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setLoadingChat(true);
    try {
      const res = await fetch(`${BACKEND_URL}/legal-chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: chatInput }),
      });
      const data = await res.json();
      setChatReply(data.reply);
    } catch {
      alert("Backend সার্ভার চালু আছে কি না চেক করুন!");
    }
    setLoadingChat(false);
  };

  const handleSealEvidence = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!evidenceDesc.trim()) return;
    try {
      const res = await fetch(`${BACKEND_URL}/seal-evidence`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: evidenceDesc, location: evidenceLoc }),
      });
      const data = await res.json();
      setEvidenceResult(data);
    } catch {
      alert("Backend সার্ভার চালু আছে কি না চেক করুন!");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-20">
      <header className="bg-rose-900 border-b border-rose-700 p-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-white">নিরাপদ নাটোর (Nirapod Natore)</h1>
            <p className="text-xs text-rose-200">AI-Driven Legal Aid, Risk Prediction &amp; Evidence Vault</p>
          </div>
          <a href="tel:999" className="bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-2 rounded-full text-sm">
            SOS ৯৯৯
          </a>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 mt-4">
        <div className="grid grid-cols-4 gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800 mb-6 text-xs sm:text-sm font-medium">
          <button onClick={() => setActiveTab("risk")} className={`py-2.5 rounded-lg ${activeTab === "risk" ? "bg-rose-600 text-white" : "text-slate-400"}`}>
            AI Risk Check
          </button>
          <button onClick={() => setActiveTab("chat")} className={`py-2.5 rounded-lg ${activeTab === "chat" ? "bg-rose-600 text-white" : "text-slate-400"}`}>
            বাংলা AI আইন
          </button>
          <button onClick={() => setActiveTab("vault")} className={`py-2.5 rounded-lg ${activeTab === "vault" ? "bg-rose-600 text-white" : "text-slate-400"}`}>
            Evidence Vault
          </button>
          <button onClick={() => setActiveTab("shelter")} className={`py-2.5 rounded-lg ${activeTab === "shelter" ? "bg-rose-600 text-white" : "text-slate-400"}`}>
            নাটোর সহায়তা
          </button>
        </div>

        {activeTab === "risk" && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-rose-400 mb-1">AI-ভিত্তিক ঝুঁকি নির্ণয় (Risk Assessment)</h2>
            <p className="text-xs text-slate-400 mb- 5">Sadika Sultana (2026)-এর গবেষণালব্ধ ফ্যাক্টরগুলোর ভিত্তিতে ঝুঁকির মাত্রা যাচাই করুন:</p>
             <p className="text-xs font-semibold text-rose-400 mb- 5">System Architecture & AI Development: Istiak (Dept. of ICE)</p>
            <form onSubmit={handleRiskCheck} className="space-y-4">
              <div>
                <label className="block text-sm mb-1">ভুক্তভোগীর বয়স (Age):</label>
                <input type="number" value={riskForm.age} onChange={(e) => setRiskForm({ ...riskForm, age: Number(e.target.value) })} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white" />
              </div>
              {[
                { key: "dowry_demand", label: "যৌতুকের জন্য চাপ বা নির্যাতন রয়েছে?" },
                { key: "extramarital_affair", label: "বিবাহবহির্ভূত সম্পর্কের কারণে দ্বন্দ্ব রয়েছে?" },
                { key: "financially_dependent", label: "অর্থনৈতিকভাবে সম্পূর্ণ স্বামীর ওপর নির্ভরশীল?" },
                { key: "underage_marriage", label: "১৮ বছরের নিচে বিয়ে হয়েছিল?" },
                { key: "education_work_blocked", label: "পড়াশোনা বা চাকরিতে বাধা দেওয়া হচ্ছে?" },
                { key: "local_salish_failed", label: "স্থানীয় সালিশের পর নির্যাতন আরও বেড়েছে?" },
                { key: "household_dispute", label: "ঘরোয়া কাজ নিয়ে নিয়মিত নির্যাতন হয়?" },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between bg-slate-800 p-3 rounded-lg">
                  <span className="text-sm">{item.label}</span>
                  <select value={(riskForm as any)[item.key]} onChange={(e) => setRiskForm({ ...riskForm, [item.key]: Number(e.target.value) })} className="bg-slate-700 text-white rounded px-3 py-1 text-sm">
                    <option value={0}>না (No)</option>
                    <option value={1}>হ্যাঁ (Yes)</option>
                  </select>
                </div>
              ))}
              <button type="submit" disabled={loadingRisk} className="w-full bg-rose-600 hover:bg-rose-500 text-white font-semibold py-3 rounded-xl">
                {loadingRisk ? "AI বিশ্লেষণ করছে..." : "ঝুঁকির মাত্রা যাচাই করুন"}
              </button>
            </form>
            {riskResult && (
              <div className="mt-6 p-4 rounded-xl border border-rose-500 bg-slate-800">
                <h3 className="font-bold text-lg text-rose-400">ফলাফল: {riskResult.result.level}</h3>
                <p className="text-sm mt-1">{riskResult.result.advice}</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "chat" && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-rose-400 mb-1">বাংলা AI আইনি সহায়তা চ্যাটবট</h2>
            <p className="text-xs text-slate-400 mb-4">নারী ও শিশু নির্যাতন দমন আইন ২০০০ ও পারিবারিক সহিংসতা আইন ২০১০ অনুযায়ী পরামর্শ নিন:</p>
            <form onSubmit={handleChat} className="space-y-3">
              <textarea rows={3} placeholder="আপনার সমস্যাটি বাংলায় লিখুন..." value={chatInput} onChange={(e) => setChatInput(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white" />
              <button type="submit" disabled={loadingChat} className="w-full bg-rose-600 hover:bg-rose-500 text-white font-semibold py-2.5 rounded-xl">
                {loadingChat ? "আইনি পরামর্শ তৈরি হচ্ছে..." : "পরামর্শ জিজ্ঞাসা করুন"}
              </button>
            </form>
            {chatReply && (
              <div className="mt-5 bg-slate-800 border border-slate-700 p-4 rounded-xl text-sm whitespace-pre-line">
                <strong className="text-rose-400 block mb-2">আইনি পরামর্শ:</strong>
                {chatReply}
              </div>
            )}
          </div>
        )}

        {activeTab === "vault" && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-rose-400 mb-1">Digital Evidence Vault (SHA-256)</h2>
            <p className="text-xs text-slate-400 mb-4">প্রমাণ নষ্ট হওয়া রোধে ঘটনার বিবরণ ডিজিটাল সিগনেচার দিয়ে সংরক্ষণ করুন:</p>
            <form onSubmit={handleSealEvidence} className="space-y-3">
              <input type="text" placeholder="ঘটনার স্থান (যেমন: মদনহাট, নাটোর সদর)" value={evidenceLoc} onChange={(e) => setEvidenceLoc(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-sm text-white" />
              <textarea rows={3} placeholder="ঘটনার বিস্তারিত বিবরণ লিখুন..." value={evidenceDesc} onChange={(e) => setEvidenceDesc(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-sm text-white" />
              <button type="submit" className="w-full bg-rose-600 hover:bg-rose-500 text-white font-semibold py-2.5 rounded-xl">
                ডিজিটাল প্রমাণ সিল ও এনক্রিপ্ট করুন
              </button>
            </form>
            {evidenceResult && (
              <div className="mt-5 bg-slate-800 border border-emerald-600 p-4 rounded-xl text-xs space-y-2 break-all">
                <p className="text-emerald-400 font-bold text-sm">{evidenceResult.status}</p>
                <p><strong>Timestamp:</strong> {evidenceResult.timestamp}</p>
                <p><strong>SHA-256 Hash:</strong> <span className="text-amber-300">{evidenceResult.sha256_hash}</span></p>
                <p className="text-slate-400">{evidenceResult.note}</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "shelter" && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h2 className="text-lg font-semibold text-rose-400">
              নাটোর জেলার জরুরি সহায়তা কেন্দ্র ও ঝুঁকিপূর্ণ এলাকা
            </h2>
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <h3 className="font-bold text-white">নাটোর জেলা লিগ্যাল এইড অফিস</h3>
              <p className="text-xs text-slate-300 mt-1">
                জেলা জজ কোর্ট প্রাঙ্গণ, নাটোর (বিনামূল্যে সরকারি আইনি সহায়তা ও মামলা পরিচালনা)
              </p>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <h3 className="font-bold text-white">নাটোর সদর থানা ও ভিকটিম সাপোর্ট</h3>
              <p className="text-xs text-slate-300 mt-1">
                জরুরি পুলিশি সহায়তা ও সেফ শেল্টার রেফারেল — হেল্পলাইন: ৯৯৯ / ১০৯
              </p>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl border border-amber-700/60">
              <h3 className="font-bold text-amber-400">
                গবেষণায় চিহ্নিত ঝুঁকিপূর্ণ এলাকা (Natore Sadar Hotspots)
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Sadika Sultana (2026)-এর জরিপ অনুযায়ী মদনহাট, কাঁচাডাঙ্গা, কড়াইডাঙ্গা, মাদ্রাসা মোড় ও কানাইখালী এলাকায় ইভটিজিং ও পারিবারিক সহিংসতার ঝুঁকি তুলনামূলক বেশি।
              </p>
            </div>
          </div>
        )}

        <footer className="mt-10 text-center text-xs text-slate-500 border-t border-slate-800 pt-4">
          Research &amp; Domain Reference: Sadika Sultana (2026). Violence Against Woman in Bangladesh: An Empirical Study in Sadar Upazila in Natore District, Dept. of Law &amp; Justice, BAUET.
        </footer>
      </main>
    </div>
  );
}
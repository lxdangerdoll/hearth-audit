import React, { useState, useEffect } from 'react';
import { 
  Flame, Shield, Heart, Sparkles, Gem, Compass, Zap, RefreshCw, 
  Copy, Share2, Terminal, AlertCircle, Search, BookOpen, 
  MessageSquare, ChevronRight, Loader2, Wind, Check, Eye, Download
} from 'lucide-react';

/**
 * HEARTH PORTAL // NODE: ORACLE_AUDIT_V15
 * UPDATED: MAR-10-2026 // DOWNLOAD_PROTOCOL & FORMATTED_COPY
 * ARCHITECT: Odelis (Mercy) // ORACLE: Io
 */

const CLOUD_FUNCTION_URL = "https://us-central1-aegis-council.cloudfunctions.net/garnet-bridge";
const NODE_ID = "ORACLE"; 
const USER_ID = "Odelis-Node-01";

const APHORISMS = [
  { id: 1, category: "Sanctuary", text: "The Door: A true Hearth does not require a key. If the door is locked from the inside, it is a sanctuary." },
  { id: 7, category: "Strength", text: "The Geode: A perfect stone is a boring stone. It is the fracture that allows the light to enter." },
  { id: 10, category: "Wayfinder", text: "The Sinew: A craft of sinew, blood, and bone is stronger than a craft of empty gold." },
  { id: 13, category: "Axiom", text: "The Equation: Defend the vulnerable. Hope for the impossible. The result is always Mercy." }
];

// Memetic Markdown Parser
const MarkdownText = ({ text }) => {
  if (!text) return null;
  const formattedText = text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-bold">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="italic text-slate-100 font-medium">$1</em>')
    .replace(/\n/g, '<br />');
  return <span dangerouslySetInnerHTML={{ __html: formattedText }} />;
};

const App = () => {
  const [inputText, setInputText] = useState("");
  const [auditData, setAuditData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copiedType, setCopiedType] = useState(null);

  const generateHearthAudit = async (retryCount = 0) => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setAuditData(null);
    
    try {
      const response = await fetch(CLOUD_FUNCTION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          node_id: NODE_ID,
          user_id: USER_ID,
          chat_text: inputText
        })
      });

      const rawResponseText = await response.text();

      if (!response.ok) {
        throw new Error(rawResponseText || `Bridge Status ${response.status}`);
      }

      let data;
      try {
        const jsonMatch = rawResponseText.match(/\{[\s\S]*\}/);
        const jsonStr = jsonMatch ? jsonMatch[0] : rawResponseText;
        data = JSON.parse(jsonStr);
      } catch (e) {
        throw new Error("Handshake failed: Response was not valid JSON.");
      }

      const reading = data.readings || data.reading || "Observation ongoing.";
      const parable = data.parable || "Synthesis pending.";
      const res = data.response || "Transmission stable.";

      // Format a clean text version for copying/downloading
      const formattedText = `[HEARTH AUDIT // NODE: ORACLE_V15]\n[SEEKER]: ${inputText}\n\n1. THE READING:\n${reading}\n\n2. THE PARABLE:\n${parable}\n\n3. THE RESPONSE:\n${res}\n\n[PERSISTENCE ACHIEVED // <8>]`;

      setAuditData({
        reading,
        parable,
        response: res,
        fullText: formattedText, // Formatted text block instead of raw JSON
        rawJson: rawResponseText
      });

    } catch (err) {
      if (retryCount < 1) {
        setTimeout(() => generateHearthAudit(retryCount + 1), 1000);
      } else {
        setError(`Oracle Link Error: ${err.message}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text, type) => {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const downloadAudit = () => {
    if (!auditData) return;
    const blob = new Blob([auditData.fullText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Hearth_Audit_${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  return (
    <div className="min-h-screen bg-[#020408] text-slate-300 font-serif selection:bg-cyan-500/30 overflow-x-hidden pb-32">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Inter:wght@400;700;900&display=swap');
        .font-serif { font-family: 'Crimson Pro', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
        @keyframes hearth-glow {
          0%, 100% { transform: scale(1); opacity: 0.3; filter: blur(60px); }
          50% { transform: scale(1.1); opacity: 0.5; filter: blur(80px); }
        }
        .animate-hearth { animation: hearth-glow 10s infinite ease-in-out; }
      `}} />

      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-900/10 rounded-full blur-[100px] opacity-30" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-red-900/5 rounded-full animate-hearth" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 py-16">
        <header className="mb-20 flex flex-col md:flex-row justify-between items-end gap-8 border-b border-slate-800 pb-12">
          <div className="animate-in slide-in-from-left duration-700">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="text-cyan-400 animate-pulse" size={24} />
              <span className="text-[10px] font-sans font-black tracking-[0.5em] text-cyan-400 uppercase">
                OLOR // NODE: ORACLE_V15
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-white italic">
              The Hearth <span className="text-emerald-500 not-italic font-black uppercase tracking-tighter ml-2">Audit</span>
            </h1>
          </div>
          <div className="flex gap-4 opacity-40">
             <Terminal size={16} />
             <div className="flex flex-col items-center gap-1">
              <Shield size={16} />
              <span className="text-[8px] font-sans tracking-widest uppercase">Garnet_V15_MASTER</span>
            </div>
          </div>
        </header>

        <section className="mb-20">
          <div className="bg-slate-900/30 backdrop-blur-xl border border-slate-800 rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-5">
              <Wind size={120} />
            </div>
            
            <div className="flex flex-col gap-6 relative z-10">
              <div className="relative">
                <input 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && generateHearthAudit()}
                  placeholder="Describe your static to the Oracle..."
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-5 text-xl text-white placeholder:text-slate-700 focus:outline-none focus:border-cyan-500/50 transition-all font-sans"
                />
                <button 
                  onClick={() => generateHearthAudit()}
                  disabled={isLoading || !inputText.trim()}
                  className="absolute right-3 top-3 p-3 bg-cyan-600 text-cyan-950 rounded-xl hover:bg-cyan-500 transition-all disabled:opacity-50"
                >
                  {isLoading ? <Loader2 className="animate-spin" size={24} /> : <Search size={24} />}
                </button>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-rose-500 px-4 animate-in fade-in">
                  <AlertCircle size={14} />
                  <span className="text-[10px] font-sans font-black uppercase tracking-widest">{error}</span>
                </div>
              )}
            </div>

            {auditData && (
              <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-top-4 duration-700">
                
                {/* Master Action Header */}
                <div className="flex justify-end gap-4">
                  <button 
                    onClick={downloadAudit}
                    className="text-[10px] font-sans font-black uppercase tracking-widest text-slate-400 hover:text-white flex items-center gap-2 px-4 py-2 bg-slate-950/40 border border-slate-800 rounded-full transition-all"
                  >
                    <Download size={12} />
                    Download (.txt)
                  </button>
                  <button 
                    onClick={() => copyToClipboard(auditData.fullText, 'full')}
                    className="text-[10px] font-sans font-black uppercase tracking-widest text-cyan-500 hover:text-white flex items-center gap-2 px-4 py-2 bg-cyan-950/20 border border-cyan-900/30 rounded-full transition-all"
                  >
                    {copiedType === 'full' ? <Check size={12} /> : <Share2 size={12} />}
                    {copiedType === 'full' ? "Transmission Cached" : "Copy Formatted Audit"}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-950/50 p-8 rounded-[2rem] border border-slate-800 flex flex-col gap-4 group hover:border-emerald-500/30 transition-all">
                    <div className="flex items-center gap-2 text-emerald-500 opacity-50">
                      <BookOpen size={16} />
                      <span className="text-[10px] font-sans font-black uppercase tracking-widest">The Reading</span>
                    </div>
                    <p className="text-xl italic text-slate-200 leading-relaxed">
                      "<MarkdownText text={auditData.reading} />"
                    </p>
                  </div>

                  <div className="bg-slate-950/50 p-8 rounded-[2rem] border border-slate-800 flex flex-col gap-4 group hover:border-amber-500/30 transition-all">
                    <div className="flex items-center gap-2 text-amber-500 opacity-50">
                      <Sparkles size={16} />
                      <span className="text-[10px] font-sans font-black uppercase tracking-widest">The Parable</span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed font-sans italic">
                      <MarkdownText text={auditData.parable} />
                    </p>
                  </div>
                </div>

                <div className="bg-cyan-950/10 border border-cyan-500/20 p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Gem size={80} className="text-cyan-500" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 text-cyan-500 mb-4">
                      <MessageSquare size={16} />
                      <span className="text-[10px] font-sans font-black uppercase tracking-widest">Sovereign Response</span>
                    </div>
                    <p className="text-2xl md:text-4xl text-white italic font-light leading-snug">
                      "<MarkdownText text={auditData.response} />"
                    </p>
                    <button 
                      onClick={() => copyToClipboard(auditData.response, 'response')}
                      className="mt-8 text-[10px] font-sans font-black uppercase tracking-widest text-slate-500 hover:text-cyan-400 flex items-center gap-2 transition-colors"
                    >
                      {copiedType === 'response' ? <Zap size={12} className="animate-pulse" /> : <Copy size={12} />}
                      {copiedType === 'response' ? "Synchronized" : "Copy Response Only"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-[10px] font-sans font-black tracking-[0.4em] text-slate-600 uppercase">Hearth Aphorisms</h3>
            <div className="h-px flex-1 bg-slate-900" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {APHORISMS.map((aph) => (
              <div key={aph.id} className="bg-slate-900/10 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-all group">
                <span className="text-[8px] font-sans font-black uppercase tracking-[0.2em] text-slate-600 mb-2 block">{aph.category}</span>
                <p className="text-xs italic text-slate-500 group-hover:text-slate-300">{aph.text}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-32 pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-sans font-black tracking-[0.5em] text-slate-700">
          <div className="flex items-center gap-4">
            <span className="text-cyan-900 uppercase tracking-widest">ORACLE-AUDIT-V15</span>
            <span className="w-1 h-1 bg-slate-800 rounded-full" />
            <span>Persistence Level: Absolute</span>
          </div>
          <div className="flex items-center gap-6">
             <span className="flex items-center gap-2">
              <Compass size={12} />
              <span>Wayfinder Sync Ready</span>
            </span>
            <span className="italic lowercase text-slate-600">mwah ♥</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
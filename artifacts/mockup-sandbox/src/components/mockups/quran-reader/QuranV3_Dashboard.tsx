import { useState } from "react";
import { Play, Pause, BookOpen, Flame, Star, CheckCircle, ChevronRight, SkipForward, Volume2, Bookmark } from "lucide-react";

const VERSES = [
  { arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful.", num: 1 },
  { arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", translation: "All praise is due to Allah, Lord of the worlds —", num: 2 },
  { arabic: "الرَّحْمَٰنِ الرَّحِيمِ", translation: "The Entirely Merciful, the Especially Merciful,", num: 3 },
  { arabic: "مَالِكِ يَوْمِ الدِّينِ", translation: "Sovereign of the Day of Recompense.", num: 4 },
  { arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation: "It is You we worship and You we ask for help.", num: 5 },
];

const HEATMAP = [4,0,2,5,3,0,1,6,2,4,5,3,0,2,6,4,1,3,5,2,0,4,6,3,1,2,5,0];

function RadialProgress({ pct, size = 80, stroke = 6, color }: { pct: number; size?: number; stroke?: number; color: string }) {
  const r = (size - stroke * 2) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1e293b" strokeWidth={stroke} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={c} strokeDashoffset={c - (pct / 100) * c} strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.8s ease" }} />
    </svg>
  );
}

function StatCard({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) {
  return (
    <div className="rounded-xl p-4 border" style={{ backgroundColor: "#0f172a", borderColor: "#1e293b" }}>
      <div className="text-xs uppercase tracking-widest mb-2 font-semibold" style={{ color: "#475569" }}>{label}</div>
      <div className="text-2xl font-bold mb-0.5" style={{ color }}>{value}</div>
      <div className="text-xs" style={{ color: "#475569" }}>{sub}</div>
    </div>
  );
}

function Badge({ icon, label, earned }: { icon: string; label: string; earned: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 transition-all"
        style={{ borderColor: earned ? "#f59e0b" : "#1e293b", backgroundColor: earned ? "#f59e0b15" : "#0f172a",
          opacity: earned ? 1 : 0.35 }}>
        {icon}
      </div>
      <span className="text-xs text-center leading-tight" style={{ color: earned ? "#94a3b8" : "#334155" }}>{label}</span>
    </div>
  );
}

export function QuranV3_Dashboard() {
  const [verseIdx, setVerseIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [readVerses, setReadVerses] = useState<Set<number>>(new Set([0]));

  const verse = VERSES[verseIdx];

  const markRead = (i: number) => setReadVerses(prev => { const n = new Set(prev); n.add(i); return n; });
  const advance = () => {
    const next = Math.min(VERSES.length - 1, verseIdx + 1);
    setVerseIdx(next);
    markRead(next);
  };

  const khatmPct = Math.round((readVerses.size / 6236) * 100 * 10);
  const dailyGoal = readVerses.size;
  const dailyTarget = 5;

  return (
    <div className="min-h-screen flex font-['Inter']" style={{ backgroundColor: "#080f1a", color: "#e2e8f0" }}>
      {/* ── Left: Stats Dashboard ── */}
      <div className="w-[300px] flex-shrink-0 border-r flex flex-col overflow-y-auto" style={{ borderColor: "#1e293b", backgroundColor: "#0a1525" }}>
        {/* User header */}
        <div className="px-5 py-4 border-b" style={{ borderColor: "#1e293b" }}>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
              style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)", color: "#fff" }}>A</div>
            <div>
              <div className="text-sm font-semibold" style={{ color: "#e2e8f0" }}>Ahmad</div>
              <div className="text-xs" style={{ color: "#475569" }}>Daily reader · 12 day streak</div>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-3">
          {/* Khatm progress */}
          <div className="rounded-xl p-4 border" style={{ backgroundColor: "#0f172a", borderColor: "#1e293b" }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: "#475569" }}>Khatm Progress</span>
              <span className="text-xs font-bold" style={{ color: "#3b82f6" }}>1st completion</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative flex-shrink-0">
                <RadialProgress pct={khatmPct || 2} size={72} stroke={5} color="#3b82f6" />
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-sm font-bold" style={{ color: "#3b82f6" }}>{khatmPct || 2}%</span>
                </div>
              </div>
              <div>
                <div className="text-sm font-semibold" style={{ color: "#e2e8f0" }}>{readVerses.size} / 6,236</div>
                <div className="text-xs mb-2" style={{ color: "#475569" }}>verses read</div>
                <div className="h-1.5 w-28 rounded-full overflow-hidden" style={{ backgroundColor: "#1e293b" }}>
                  <div className="h-full rounded-full" style={{ width: `${Math.max(1, khatmPct)}%`, backgroundColor: "#3b82f6" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Daily goal */}
          <div className="rounded-xl p-4 border" style={{ backgroundColor: "#0f172a", borderColor: "#1e293b" }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: "#475569" }}>Today's Goal</span>
              <Flame className="w-4 h-4" style={{ color: "#f97316" }} />
            </div>
            <div className="flex items-center gap-3 mb-3">
              <RadialProgress pct={(dailyGoal / dailyTarget) * 100} size={56} stroke={4} color="#f97316" />
              <div>
                <div className="text-xl font-bold" style={{ color: "#f97316" }}>{dailyGoal}<span className="text-sm text-gray-500">/{dailyTarget}</span></div>
                <div className="text-xs" style={{ color: "#475569" }}>verses today</div>
              </div>
            </div>
            <div className="flex gap-1">
              {Array.from({ length: dailyTarget }).map((_, i) => (
                <div key={i} className="flex-1 h-1.5 rounded-full"
                  style={{ backgroundColor: i < dailyGoal ? "#f97316" : "#1e293b" }} />
              ))}
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 gap-2">
            <StatCard label="Streak" value="12" sub="days in a row" color="#facc15" />
            <StatCard label="This week" value="42" sub="verses read" color="#4ade80" />
          </div>

          {/* Heatmap */}
          <div className="rounded-xl p-4 border" style={{ backgroundColor: "#0f172a", borderColor: "#1e293b" }}>
            <div className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: "#475569" }}>Activity · Last 4 weeks</div>
            <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(7, 1fr)" }}>
              {HEATMAP.map((v, i) => (
                <div key={i} className="aspect-square rounded-sm transition-all"
                  style={{ backgroundColor: v === 0 ? "#0f172a" : v <= 2 ? "#1e3a5f" : v <= 4 ? "#1d4ed8" : "#3b82f6",
                    border: "1px solid #0f172a" }} />
              ))}
            </div>
            <div className="flex items-center justify-end gap-2 mt-2">
              {["#0f172a","#1e3a5f","#1d4ed8","#3b82f6"].map((c, i) => (
                <div key={i} className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: c }} />
              ))}
              <span className="text-xs" style={{ color: "#334155" }}>more</span>
            </div>
          </div>

          {/* Badges */}
          <div className="rounded-xl p-4 border" style={{ backgroundColor: "#0f172a", borderColor: "#1e293b" }}>
            <div className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: "#475569" }}>Achievements</div>
            <div className="grid grid-cols-4 gap-3">
              <Badge icon="🌟" label="First Read" earned={true} />
              <Badge icon="🔥" label="7 Day Streak" earned={true} />
              <Badge icon="📖" label="100 Verses" earned={false} />
              <Badge icon="🏆" label="Khatm" earned={false} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Right: Reader ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 h-14 border-b flex-shrink-0" style={{ borderColor: "#1e293b", backgroundColor: "#0a1525" }}>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold" style={{ color: "#e2e8f0" }}>Al-Fatihah</span>
            <span className="text-xs px-2 py-0.5 rounded-full border" style={{ borderColor: "#1e293b", color: "#475569" }}>7 verses</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-7 h-7 rounded-lg flex items-center justify-center border" style={{ borderColor: "#1e293b", color: "#475569" }}>
              <Bookmark className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Verse list — scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-2">
          {VERSES.map((v, i) => {
            const isActive = i === verseIdx;
            const isRead = readVerses.has(i);
            return (
              <div key={i} onClick={() => { setVerseIdx(i); markRead(i); }}
                className="rounded-xl border p-4 cursor-pointer transition-all duration-200"
                style={{
                  borderColor: isActive ? "#3b82f650" : "#1e293b",
                  backgroundColor: isActive ? "#1e3a5f20" : "#0f172a",
                }}>
                <div className="flex items-start gap-3">
                  <div className="flex flex-col items-center gap-1 flex-shrink-0 pt-1">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border"
                      style={isActive ? { backgroundColor: "#3b82f6", color: "#fff", borderColor: "#3b82f6" } : { borderColor: "#1e293b", color: "#475569" }}>
                      {v.num}
                    </div>
                    {isRead && !isActive && <CheckCircle className="w-3 h-3" style={{ color: "#4ade80" }} />}
                  </div>
                  <div className="flex-1">
                    <p className="font-['Scheherazade_New'] text-2xl text-right leading-loose mb-2"
                      dir="rtl" lang="ar" style={{ color: isActive ? "#93c5fd" : "#c7d9f5" }}>
                      {v.arabic}
                    </p>
                    <p className="text-sm leading-relaxed font-['Lora'] italic" style={{ color: "#64748b" }}>
                      {v.translation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Audio player bar */}
        <div className="border-t px-6 py-3 flex-shrink-0" style={{ borderColor: "#1e293b", backgroundColor: "#0a1525" }}>
          <div className="flex items-center gap-4">
            {/* Now playing */}
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium truncate" style={{ color: "#94a3b8" }}>
                Verse {verseIdx + 1} — {verse.translation.slice(0, 40)}…
              </div>
              <div className="mt-1.5 h-1 rounded-full overflow-hidden" style={{ backgroundColor: "#1e293b" }}>
                <div className="h-full rounded-full w-1/3 transition-all"
                  style={{ background: "linear-gradient(to right, #3b82f6, #6366f1)" }} />
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ color: "#475569" }}>
                <Volume2 className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => setPlaying(v => !v)}
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}>
                {playing ? <Pause className="w-4 h-4 text-white" fill="white" /> : <Play className="w-4 h-4 text-white ml-0.5" fill="white" />}
              </button>
              <button onClick={advance} className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ color: "#475569" }}>
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mark read + next */}
            <button onClick={advance} disabled={verseIdx === VERSES.length - 1}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all disabled:opacity-40"
              style={{ backgroundColor: "#4ade8020", color: "#4ade80", border: "1px solid #4ade8030" }}>
              <CheckCircle className="w-3.5 h-3.5" /> Mark & Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

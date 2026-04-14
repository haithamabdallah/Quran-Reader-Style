import { useState, useEffect, useRef } from "react";
import { Play, Pause, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";

const VERSES = [
  { arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful.", num: 1 },
  { arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", translation: "All praise is due to Allah, Lord of the worlds.", num: 2 },
  { arabic: "الرَّحْمَٰنِ الرَّحِيمِ", translation: "The Entirely Merciful, the Especially Merciful.", num: 3 },
  { arabic: "مَالِكِ يَوْمِ الدِّينِ", translation: "Sovereign of the Day of Recompense.", num: 4 },
  { arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation: "It is You we worship and You we ask for help.", num: 5 },
  { arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", translation: "Guide us to the straight path —", num: 6 },
  { arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", translation: "The path of those upon whom You have bestowed favor, not of those who have evoked anger or of those who are astray.", num: 7 },
];

function Orb({ x, y, size, opacity, delay }: { x: number; y: number; size: number; opacity: number; delay: number }) {
  return (
    <div className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`, top: `${y}%`,
        width: size, height: size,
        background: "radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)",
        opacity,
        transform: "translate(-50%, -50%)",
        animation: `orbFloat ${6 + delay}s ease-in-out infinite alternate`,
        animationDelay: `${delay}s`,
      }} />
  );
}

export function QuranV3_Ambient() {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [showUI, setShowUI] = useState(true);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [autoAdv, setAutoAdv] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const uiTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const verse = VERSES[idx];

  const go = (dir: number) => {
    setVisible(false);
    setTimeout(() => {
      setIdx(i => Math.max(0, Math.min(VERSES.length - 1, i + dir)));
      setProgress(0);
      setVisible(true);
    }, 350);
  };

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            if (autoAdv && idx < VERSES.length - 1) { go(1); return 0; }
            setPlaying(false); return 100;
          }
          return p + 0.4;
        });
      }, 100);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [playing, idx, autoAdv]);

  const handleMouseMove = () => {
    setShowUI(true);
    if (uiTimeout.current) clearTimeout(uiTimeout.current);
    uiTimeout.current = setTimeout(() => setShowUI(false), 3000);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden cursor-none"
      style={{ background: "radial-gradient(ellipse at 50% 30%, #0d1035 0%, #040613 60%, #020408 100%)" }}
      onMouseMove={handleMouseMove}
      onClick={() => { setShowUI(v => !v); }}>

      <style>{`
        @keyframes orbFloat { from { transform: translate(-50%,-50%) scale(1); } to { transform: translate(-50%,-50%) scale(1.15) translate(10px,-10px); } }
        @keyframes breathe { 0%,100% { opacity:0.85; transform:scale(1); } 50% { opacity:1; transform:scale(1.01); } }
        @keyframes fadeVerseIn { from { opacity:0; transform:translateY(20px) scale(0.98); } to { opacity:1; transform:translateY(0) scale(1); } }
        @keyframes fadeVerseOut { from { opacity:1; } to { opacity:0; transform:translateY(-12px); } }
        .verse-in { animation: fadeVerseIn 0.5s cubic-bezier(0.16,1,0.3,1) both; }
        .verse-out { animation: fadeVerseOut 0.3s ease both; }
      `}</style>

      {/* Ambient orbs */}
      <Orb x={20} y={25} size={400} opacity={0.6} delay={0} />
      <Orb x={75} y={65} size={500} opacity={0.4} delay={2} />
      <Orb x={50} y={50} size={300} opacity={0.3} delay={4} />

      {/* Star field */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 60 }).map((_, i) => (
          <div key={i} className="absolute rounded-full"
            style={{
              left: `${(i * 17.3) % 100}%`, top: `${(i * 13.7 + 5) % 100}%`,
              width: i % 5 === 0 ? 2 : 1, height: i % 5 === 0 ? 2 : 1,
              backgroundColor: "#ffffff",
              opacity: 0.1 + (i % 7) * 0.05,
              animation: `breathe ${3 + (i % 4)}s ease-in-out infinite`,
              animationDelay: `${(i * 0.3) % 4}s`,
            }} />
        ))}
      </div>

      {/* Surah label */}
      <div className="absolute top-8 left-0 right-0 flex justify-center"
        style={{ opacity: showUI ? 1 : 0, transition: "opacity 0.6s ease" }}>
        <div className="px-4 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-widest"
          style={{ borderColor: "#6366f130", backgroundColor: "#6366f110", color: "#818cf8" }}>
          Al-Fatihah · Verse {idx + 1} of {VERSES.length}
        </div>
      </div>

      {/* Main verse */}
      <div className={`text-center px-12 max-w-3xl ${visible ? "verse-in" : "verse-out"}`}
        style={{ animation: `breathe 8s ease-in-out infinite` }}>

        {/* Arabic */}
        <p className="font-['Scheherazade_New'] mb-10" dir="rtl" lang="ar"
          style={{ fontSize: "3.4rem", lineHeight: "5rem", color: "#f0f4ff",
            textShadow: "0 0 60px #6366f140, 0 0 120px #6366f120" }}>
          {verse.arabic}
        </p>

        {/* Thin divider */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-20" style={{ background: "linear-gradient(to right, transparent, #6366f140)" }} />
          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: "#6366f160" }} />
          <div className="h-px w-20" style={{ background: "linear-gradient(to left, transparent, #6366f140)" }} />
        </div>

        {/* Translation */}
        <p className="text-lg leading-relaxed font-['Lora'] italic"
          style={{ color: "#94a3b8", maxWidth: 520, margin: "0 auto",
            textShadow: "0 0 30px #00000080" }}>
          {verse.translation}
        </p>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center pb-8 gap-4"
        style={{ opacity: showUI ? 1 : 0, transition: "opacity 0.6s ease" }}>

        {/* Progress bar */}
        <div className="w-64 h-0.5 rounded-full overflow-hidden" style={{ backgroundColor: "#ffffff10" }}>
          <div className="h-full rounded-full transition-all duration-100"
            style={{ width: `${progress}%`, background: "linear-gradient(to right, #6366f1, #818cf8)" }} />
        </div>

        {/* Controls */}
        <div className="flex items-center gap-6">
          <button onClick={e => { e.stopPropagation(); setMuted(v => !v); }}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all opacity-60 hover:opacity-100"
            style={{ color: "#818cf8" }}>
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button onClick={e => { e.stopPropagation(); go(-1); }}
            disabled={idx === 0}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-20"
            style={{ color: "#94a3b8", border: "1px solid #ffffff15" }}>
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button onClick={e => { e.stopPropagation(); setPlaying(v => !v); }}
            className="w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-xl"
            style={{ background: "linear-gradient(135deg, #6366f1, #4f46e5)", boxShadow: "0 0 30px #6366f140" }}>
            {playing
              ? <Pause className="w-6 h-6 text-white" fill="white" />
              : <Play className="w-6 h-6 text-white ml-0.5" fill="white" />}
          </button>

          <button onClick={e => { e.stopPropagation(); go(1); }}
            disabled={idx === VERSES.length - 1}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-20"
            style={{ color: "#94a3b8", border: "1px solid #ffffff15" }}>
            <ChevronRight className="w-5 h-5" />
          </button>

          <button onClick={e => { e.stopPropagation(); setAutoAdv(v => !v); }}
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all"
            style={autoAdv ? { color: "#818cf8", opacity: 1 } : { color: "#94a3b8", opacity: 0.6 }}>
            A
          </button>
        </div>

        {/* Verse dots */}
        <div className="flex items-center gap-1.5">
          {VERSES.map((_, i) => (
            <button key={i} onClick={e => { e.stopPropagation(); setVisible(false); setTimeout(() => { setIdx(i); setVisible(true); setProgress(0); }, 300); }}
              className="rounded-full transition-all"
              style={{ width: i === idx ? 18 : 5, height: 5,
                backgroundColor: i === idx ? "#6366f1" : "#ffffff20" }} />
          ))}
        </div>
      </div>
    </div>
  );
}

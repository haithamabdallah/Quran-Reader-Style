import { useState, useRef, useEffect } from "react";
import {
  Bookmark, Share2, Play, Pause, SkipBack, SkipForward,
  ChevronLeft, ChevronRight, Search, Settings, X,
  Volume2, Moon, Sun, BookOpen, Mic,
} from "lucide-react";

const SURAHS = [
  { id: 1,   name: "Al-Fatihah",  arabic: "الفاتحة",  verses: 7,   juz: 1,  meaning: "The Opening",     revelation: "Meccan"  },
  { id: 2,   name: "Al-Baqarah",  arabic: "البقرة",   verses: 286, juz: 1,  meaning: "The Cow",          revelation: "Medinan" },
  { id: 3,   name: "Ali 'Imran",  arabic: "آل عمران", verses: 200, juz: 3,  meaning: "Family of Imran",  revelation: "Medinan" },
  { id: 4,   name: "An-Nisa",     arabic: "النساء",   verses: 176, juz: 4,  meaning: "The Women",        revelation: "Medinan" },
  { id: 5,   name: "Al-Ma'idah",  arabic: "المائدة",  verses: 120, juz: 6,  meaning: "The Table Spread", revelation: "Medinan" },
  { id: 112, name: "Al-Ikhlas",   arabic: "الإخلاص",  verses: 4,   juz: 30, meaning: "Sincerity",        revelation: "Meccan"  },
  { id: 113, name: "Al-Falaq",    arabic: "الفلق",    verses: 5,   juz: 30, meaning: "The Daybreak",     revelation: "Meccan"  },
  { id: 114, name: "An-Nas",      arabic: "الناس",    verses: 6,   juz: 30, meaning: "Mankind",          revelation: "Meccan"  },
];

const VERSES: Record<number, Array<{ arabic: string; translation: string; transliteration: string }>> = {
  1: [
    { arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful.", transliteration: "Bismillāhi r-raḥmāni r-raḥīm" },
    { arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", translation: "All praise is due to Allah, Lord of the worlds —", transliteration: "Al-ḥamdu lillāhi rabbi l-ʿālamīn" },
    { arabic: "الرَّحْمَٰنِ الرَّحِيمِ", translation: "The Entirely Merciful, the Especially Merciful,", transliteration: "Ar-raḥmāni r-raḥīm" },
    { arabic: "مَالِكِ يَوْمِ الدِّينِ", translation: "Sovereign of the Day of Recompense.", transliteration: "Māliki yawmi d-dīn" },
    { arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation: "It is You we worship and You we ask for help.", transliteration: "Iyyāka naʿbudu wa-iyyāka nastaʿīn" },
    { arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", translation: "Guide us to the straight path —", transliteration: "Ihdinā ṣ-ṣirāṭa l-mustaqīm" },
    { arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", translation: "The path of those upon whom You have bestowed favor, not of those who have evoked anger or of those who are astray.", transliteration: "Ṣirāṭa llaḏīna anʿamta ʿalayhim ġayri l-maġḍūbi ʿalayhim wa-lā ḍ-ḍāllīn" },
  ],
  112: [
    { arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ", translation: "Say, 'He is Allah, [who is] One,", transliteration: "Qul huwa llāhu aḥad" },
    { arabic: "اللَّهُ الصَّمَدُ", translation: "Allah, the Eternal Refuge.", transliteration: "Allāhu ṣ-ṣamad" },
    { arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ", translation: "He neither begets nor is born,", transliteration: "Lam yalid wa-lam yūlad" },
    { arabic: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", translation: "Nor is there to Him any equivalent.'", transliteration: "Wa-lam yakun lahū kufuwan aḥad" },
  ],
  114: [
    { arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ", translation: "Say, 'I seek refuge in the Lord of mankind,", transliteration: "Qul aʿūḏu bi-rabbi n-nās" },
    { arabic: "مَلِكِ النَّاسِ", translation: "The Sovereign of mankind,", transliteration: "Maliki n-nās" },
    { arabic: "إِلَٰهِ النَّاسِ", translation: "The God of mankind,", transliteration: "Ilāhi n-nās" },
    { arabic: "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", translation: "From the evil of the retreating whisperer —", transliteration: "Min sharri l-waswāsi l-khannās" },
    { arabic: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ", translation: "Who whispers in the breasts of mankind —", transliteration: "Allaḏī yuwaswisu fī ṣudūri n-nās" },
    { arabic: "مِنَ الْجِنَّةِ وَالنَّاسِ", translation: "From among the jinn and mankind.'", transliteration: "Mina l-jinnati wa-n-nās" },
  ],
};

function ProgressRing({ progress, size = 56, stroke = 3 }: { progress: number; size?: number; stroke?: number }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (progress / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1a3d28" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#4ade80" strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.5s ease" }} />
    </svg>
  );
}

function VerseCounter({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: Math.min(total, 7) }).map((_, i) => (
        <div key={i} className="rounded-full transition-all duration-300"
          style={{ width: i === current - 1 ? 20 : 6, height: 6,
            backgroundColor: i === current - 1 ? "#4ade80" : i < current - 1 ? "#1f5c34" : "#0f2d1c" }} />
      ))}
      {total > 7 && <span className="text-xs ml-1" style={{ color: "#2d6b42" }}>+{total - 7}</span>}
    </div>
  );
}

export function QuranReaderV2() {
  const [darkMode, setDarkMode]           = useState(true);
  const [surah, setSurah]                 = useState(SURAHS[0]);
  const [verseIdx, setVerseIdx]           = useState(0);
  const [search, setSearch]               = useState("");
  const [tajweed, setTajweed]             = useState(false);
  const [showTranslit, setShowTranslit]   = useState(true);
  const [isPlaying, setIsPlaying]         = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [bookmarked, setBookmarked]       = useState<Set<string>>(new Set());
  const [settingsOpen, setSettingsOpen]   = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const verses = VERSES[surah.id] ?? VERSES[1];
  const verse = verses[verseIdx];
  const bmKey = `${surah.id}:${verseIdx}`;
  const isBm = bookmarked.has(bmKey);

  const filtered = SURAHS.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.arabic.includes(search)
  );

  useEffect(() => {
    setVerseIdx(0); setAudioProgress(0); setIsPlaying(false);
  }, [surah]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setAudioProgress(p => { if (p >= 100) { advanceVerse(); return 0; } return p + 0.5; });
      }, 100);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isPlaying, verseIdx]);

  const advanceVerse = () => {
    setAudioProgress(0);
    setVerseIdx(i => { if (i < verses.length - 1) return i + 1; setIsPlaying(false); return i; });
  };

  const prevVerse = () => { if (verseIdx > 0) { setVerseIdx(i => i - 1); setAudioProgress(0); } };
  const nextVerse = () => { if (verseIdx < verses.length - 1) { setVerseIdx(i => i + 1); setAudioProgress(0); } };
  const toggleBm = () => setBookmarked(prev => { const n = new Set(prev); n.has(bmKey) ? n.delete(bmKey) : n.add(bmKey); return n; });

  const D = darkMode;
  const bg       = D ? "#050f0a" : "#f5fbf7";
  const sidebar  = D ? "#080f0b" : "#eaf4ee";
  const card     = D ? "#0d1f15" : "#ffffff";
  const panel    = D ? "#0a1a10" : "#f0f8f2";
  const border   = D ? "#142b1c" : "#c8e6d0";
  const textC    = D ? "#d4f0e0" : "#0a2416";
  const dimC     = D ? "#3a6b4d" : "#5a8a6c";
  const accentC  = "#4ade80";
  const accent2  = "#22c55e";
  const mutedGrn = D ? "#1a3d28" : "#b8dfc4";

  return (
    <div className="flex h-screen font-['Inter'] overflow-hidden" style={{ backgroundColor: bg, color: textC }}>
      <style>{`
        @keyframes fadeSlideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeSlideIn { from { opacity:0; transform:translateX(-8px); } to { opacity:1; transform:translateX(0); } }
        .verse-enter { animation: fadeSlideUp 0.4s cubic-bezier(0.16,1,0.3,1) both; }
        .slide-in { animation: fadeSlideIn 0.3s ease both; }
      `}</style>

      {/* ── Left sidebar: always visible ── */}
      <div className="flex flex-col border-r" style={{ width: 260, backgroundColor: sidebar, borderColor: border, flexShrink: 0 }}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 h-14 border-b" style={{ borderColor: border }}>
          <div className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${accentC}30, ${accentC}10)`, border: `1px solid ${accentC}25` }}>
            <BookOpen className="w-3.5 h-3.5" style={{ color: accentC }} />
          </div>
          <span className="font-bold text-sm tracking-tight" style={{ color: textC }}>Quran</span>
          <div className="ml-auto flex items-center gap-1">
            <span className="text-xs px-1.5 py-0.5 rounded font-mono font-bold"
              style={{ backgroundColor: `${accentC}15`, color: accentC }}>114</span>
          </div>
        </div>

        {/* Search */}
        <div className="px-4 py-3 border-b" style={{ borderColor: border }}>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl border" style={{ backgroundColor: card, borderColor: border }}>
            <Search className="w-3.5 h-3.5 flex-shrink-0" style={{ color: dimC }} />
            <input className="flex-1 bg-transparent text-xs outline-none" style={{ color: textC }}
              placeholder="Search surahs..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        {/* Surah list */}
        <div className="flex-1 overflow-y-auto">
          {filtered.map(s => {
            const active = surah.id === s.id;
            return (
              <button key={s.id} onClick={() => setSurah(s)}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-all duration-150 border-l-2"
                style={{ borderLeftColor: active ? accentC : "transparent", backgroundColor: active ? `${accentC}0d` : "transparent" }}>
                <span className="w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: active ? accentC : mutedGrn, color: active ? "#042b10" : dimC }}>
                  {s.id}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold truncate" style={{ color: active ? accentC : textC }}>{s.name}</div>
                  <div className="text-xs" style={{ color: dimC }}>{s.verses}v · Juz {s.juz}</div>
                </div>
                <span className="text-sm font-['Amiri'] flex-shrink-0" style={{ color: active ? accentC : dimC }}>{s.arabic}</span>
              </button>
            );
          })}
        </div>

        {/* Bottom user area */}
        <div className="p-4 border-t" style={{ borderColor: border }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ backgroundColor: mutedGrn, color: accentC }}>U</div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium" style={{ color: textC }}>Last read</div>
              <div className="text-xs truncate" style={{ color: dimC }}>Al-Fatihah · v.{verseIdx + 1}</div>
            </div>
            <button onClick={() => setDarkMode(v => !v)} className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
              style={{ color: dimC }}>
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Main reading area ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 h-14 border-b flex-shrink-0" style={{ borderColor: border, backgroundColor: panel }}>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold" style={{ color: textC }}>{surah.name}</span>
            <span className="text-xs px-2 py-0.5 rounded-full border text-xs font-medium"
              style={{ borderColor: border, color: dimC }}>{surah.revelation}</span>
          </div>
          <div className="flex items-center gap-2">
            {/* Tajweed */}
            <button onClick={() => setTajweed(v => !v)}
              className="h-7 px-3 rounded-lg flex items-center gap-1.5 text-xs font-semibold border transition-all"
              style={tajweed ? { backgroundColor: "#7c3aed22", color: "#a78bfa", borderColor: "#7c3aed44" } : { borderColor: border, color: dimC }}>
              <span className="font-['Scheherazade_New'] text-base leading-none">ت</span>
              Tajweed
            </button>
            {/* Translit */}
            <button onClick={() => setShowTranslit(v => !v)}
              className="h-7 px-3 rounded-lg text-xs font-medium border transition-all"
              style={showTranslit ? { backgroundColor: `${accentC}15`, color: accentC, borderColor: `${accentC}30` } : { borderColor: border, color: dimC }}>
              Translit
            </button>
            <button onClick={toggleBm}
              className="w-7 h-7 rounded-lg flex items-center justify-center border transition-all"
              style={isBm ? { backgroundColor: `${accentC}15`, color: accentC, borderColor: `${accentC}30` } : { borderColor: border, color: dimC }}>
              <Bookmark className="w-3.5 h-3.5" fill={isBm ? "currentColor" : "none"} />
            </button>
            <button className="w-7 h-7 rounded-lg flex items-center justify-center border" style={{ borderColor: border, color: dimC }}>
              <Share2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Verse display — centered, full focus */}
        <div className="flex-1 flex flex-col items-center justify-center px-16 overflow-hidden">
          {/* Surah arabic header */}
          <div className="mb-10 text-center">
            <div className="text-xs uppercase tracking-widest mb-2 font-semibold" style={{ color: dimC }}>
              Surah {surah.id} · {surah.meaning}
            </div>
          </div>

          {/* Large verse card */}
          <div key={`${surah.id}-${verseIdx}`} className="verse-enter w-full max-w-2xl">
            {/* Verse number ornament */}
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 w-16" style={{ background: `linear-gradient(to right, transparent, ${border})` }} />
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2"
                  style={{ borderColor: accentC, color: accentC, backgroundColor: `${accentC}10` }}>
                  {verseIdx + 1}
                </div>
                <div className="h-px flex-1 w-16" style={{ background: `linear-gradient(to left, transparent, ${border})` }} />
              </div>
            </div>

            {/* Arabic */}
            <div className="text-center mb-8 px-4">
              <p className="font-['Scheherazade_New'] leading-loose" dir="rtl" lang="ar"
                style={{ fontSize: "2.8rem", lineHeight: "4.5rem", color: tajweed ? undefined : textC }}>
                {tajweed ? (
                  verse.arabic.split(/(اللَّهِ|اللَّهُ|الرَّحْمَٰنِ|الرَّحِيمِ|رَبِّ|إِيَّاكَ)/g).map((seg, i) =>
                    /اللَّهِ|اللَّهُ|الرَّحْمَٰنِ|الرَّحِيمِ|رَبِّ|إِيَّاكَ/.test(seg)
                      ? <span key={i} style={{ color: "#a78bfa" }}>{seg}</span>
                      : <span key={i} style={{ color: textC }}>{seg}</span>
                  )
                ) : verse.arabic}
              </p>
            </div>

            {/* Transliteration */}
            {showTranslit && (
              <div className="text-center mb-6">
                <p className="text-sm italic font-['Lora']" style={{ color: dimC }}>{verse.transliteration}</p>
              </div>
            )}

            {/* Translation */}
            <div className="rounded-2xl border px-8 py-5 text-center" style={{ backgroundColor: card, borderColor: border }}>
              <p className="text-base leading-relaxed font-['Lora']" style={{ color: textC }}>{verse.translation}</p>
            </div>

            {/* Verse dots navigation */}
            <div className="flex items-center justify-center mt-8">
              <VerseCounter current={verseIdx + 1} total={verses.length} />
            </div>
          </div>
        </div>

        {/* ── Audio Player ── */}
        <div className="border-t flex-shrink-0" style={{ borderColor: border, backgroundColor: panel }}>
          <div className="max-w-2xl mx-auto px-6 py-4">
            {/* Reciter row */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: mutedGrn }}>
                  <Mic className="w-3 h-3" style={{ color: accentC }} />
                </div>
                <span className="text-xs font-medium" style={{ color: dimC }}>Abdul Rahman Al-Sudais</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-xs px-2 py-1 rounded border font-bold" style={{ borderColor: border, color: dimC }}>0.75×</button>
                <button className="text-xs px-2 py-1 rounded border font-bold" style={{ backgroundColor: `${accentC}15`, borderColor: `${accentC}30`, color: accentC }}>1×</button>
                <button className="text-xs px-2 py-1 rounded border font-bold" style={{ borderColor: border, color: dimC }}>1.5×</button>
              </div>
            </div>

            {/* Player controls row */}
            <div className="flex items-center gap-5">
              {/* Progress ring + play */}
              <div className="relative flex items-center justify-center flex-shrink-0 cursor-pointer" onClick={() => setIsPlaying(v => !v)}>
                <ProgressRing progress={audioProgress} size={52} stroke={3} />
                <div className="absolute inset-0 flex items-center justify-center">
                  {isPlaying
                    ? <Pause className="w-5 h-5" style={{ color: accentC }} fill="#4ade80" />
                    : <Play className="w-5 h-5 ml-0.5" style={{ color: accentC }} fill="#4ade80" />}
                </div>
              </div>

              {/* Middle: prev, info, next */}
              <div className="flex-1 flex items-center gap-3">
                <button onClick={prevVerse} disabled={verseIdx === 0}
                  className="w-8 h-8 rounded-xl flex items-center justify-center transition-all border"
                  style={{ borderColor: border, color: verseIdx === 0 ? mutedGrn : textC, opacity: verseIdx === 0 ? 0.4 : 1 }}>
                  <SkipBack className="w-4 h-4" />
                </button>

                <div className="flex-1">
                  {/* Progress bar */}
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="flex-1 h-1 rounded-full cursor-pointer overflow-hidden" style={{ backgroundColor: mutedGrn }}
                      onClick={e => {
                        const r = e.currentTarget.getBoundingClientRect();
                        setAudioProgress(((e.clientX - r.left) / r.width) * 100);
                      }}>
                      <div className="h-full rounded-full transition-all duration-100"
                        style={{ width: `${audioProgress}%`, background: `linear-gradient(to right, ${accent2}, ${accentC})` }} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono" style={{ color: dimC }}>
                      {String(Math.floor(audioProgress * 1.87 / 60)).padStart(2,"0")}:{String(Math.round(audioProgress * 1.87) % 60).padStart(2,"0")}
                    </span>
                    <span className="text-xs font-medium" style={{ color: dimC }}>
                      Verse {verseIdx + 1} / {verses.length}
                    </span>
                    <span className="text-xs font-mono" style={{ color: dimC }}>3:07</span>
                  </div>
                </div>

                <button onClick={nextVerse} disabled={verseIdx === verses.length - 1}
                  className="w-8 h-8 rounded-xl flex items-center justify-center transition-all border"
                  style={{ borderColor: border, color: verseIdx === verses.length - 1 ? mutedGrn : textC, opacity: verseIdx === verses.length - 1 ? 0.4 : 1 }}>
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Volume */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Volume2 className="w-4 h-4" style={{ color: dimC }} />
                <div className="w-16 h-1 rounded-full overflow-hidden cursor-pointer" style={{ backgroundColor: mutedGrn }}>
                  <div className="w-3/4 h-full rounded-full" style={{ background: `linear-gradient(to right, ${accent2}, ${accentC})` }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings flyout */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-80 rounded-2xl border p-6 shadow-2xl" style={{ backgroundColor: card, borderColor: border }}>
            <div className="flex items-center justify-between mb-5">
              <span className="font-semibold" style={{ color: textC }}>Settings</span>
              <button onClick={() => setSettingsOpen(false)} style={{ color: dimC }}><X className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

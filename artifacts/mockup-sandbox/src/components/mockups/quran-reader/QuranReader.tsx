import { useState, useRef, useEffect } from "react";
import {
  BookOpen, ChevronLeft, ChevronRight, Search, Settings,
  Bookmark, Share2, Moon, Sun, Volume2, VolumeX, Menu, X,
  Play, Pause, SkipBack, SkipForward, Repeat, Shuffle,
  ChevronDown, ChevronUp,
} from "lucide-react";

const SURAHS = [
  { id: 1,   name: "Al-Fatihah",  arabic: "الفاتحة",  verses: 7,   meaning: "The Opening",       revelation: "Meccan"  },
  { id: 2,   name: "Al-Baqarah",  arabic: "البقرة",   verses: 286, meaning: "The Cow",            revelation: "Medinan" },
  { id: 3,   name: "Ali 'Imran",  arabic: "آل عمران", verses: 200, meaning: "Family of Imran",    revelation: "Medinan" },
  { id: 4,   name: "An-Nisa",     arabic: "النساء",   verses: 176, meaning: "The Women",          revelation: "Medinan" },
  { id: 5,   name: "Al-Ma'idah",  arabic: "المائدة",  verses: 120, meaning: "The Table Spread",   revelation: "Medinan" },
  { id: 6,   name: "Al-An'am",    arabic: "الأنعام",  verses: 165, meaning: "The Cattle",         revelation: "Meccan"  },
  { id: 112, name: "Al-Ikhlas",   arabic: "الإخلاص",  verses: 4,   meaning: "Sincerity",          revelation: "Meccan"  },
  { id: 113, name: "Al-Falaq",    arabic: "الفلق",    verses: 5,   meaning: "The Daybreak",       revelation: "Meccan"  },
  { id: 114, name: "An-Nas",      arabic: "الناس",    verses: 6,   meaning: "Mankind",            revelation: "Meccan"  },
];

const SURAH_DATA: Record<number, Array<{ arabic: string; translation: string; transliteration: string }>> = {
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

const RECITERS = ["Abdul Rahman Al-Sudais", "Mishary Rashid Alafasy", "Maher Al-Muaiqly", "Saad Al-Ghamdi"];
const SPEEDS = [0.75, 1, 1.25, 1.5];

function TajweedArabic({ text, active }: { text: string; active: boolean }) {
  if (!active) return <span>{text}</span>;
  const segments = text.split(/(اللَّهِ|اللَّهُ|الرَّحْمَٰنِ|الرَّحِيمِ|بِسْمِ|رَبِّ|إِيَّاكَ|الصِّرَاطَ)/g);
  return (
    <>
      {segments.map((seg, i) =>
        /اللَّهِ|اللَّهُ|الرَّحْمَٰنِ|الرَّحِيمِ|بِسْمِ|رَبِّ|إِيَّاكَ|الصِّرَاطَ/.test(seg) ? (
          <span key={i} style={{ color: "#34d399" }}>{seg}</span>
        ) : seg.includes("ٰ") || seg.includes("ُو") ? (
          <span key={i} style={{ color: "#60a5fa" }}>{seg}</span>
        ) : (
          <span key={i}>{seg}</span>
        )
      )}
    </>
  );
}

function Waveform({ playing }: { playing: boolean }) {
  const bars = [3, 5, 8, 6, 10, 7, 4, 9, 6, 3, 5, 8, 11, 7, 4, 6, 9, 5, 3, 7];
  return (
    <div className="flex items-end gap-[2px] h-6">
      {bars.map((h, i) => (
        <div
          key={i}
          className="w-[3px] rounded-full bg-[#6366f1] transition-all"
          style={{
            height: playing ? `${h * 2}px` : "4px",
            opacity: playing ? 0.7 + (i % 3) * 0.1 : 0.3,
            animation: playing ? `pulse ${0.8 + (i % 4) * 0.2}s ease-in-out infinite alternate` : "none",
            animationDelay: `${i * 0.05}s`,
          }}
        />
      ))}
    </div>
  );
}

export function QuranReader() {
  const [darkMode, setDarkMode]                   = useState(true);
  const [currentSurah, setCurrentSurah]           = useState(SURAHS[0]);
  const [activeVerse, setActiveVerse]             = useState<number | null>(null);
  const [showTranslation, setShowTranslation]     = useState(true);
  const [showTranslit, setShowTranslit]           = useState(false);
  const [tajweedMode, setTajweedMode]             = useState(false);
  const [fontSize, setFontSize]                   = useState<"sm"|"md"|"lg"|"xl">("lg");
  const [sidebarOpen, setSidebarOpen]             = useState(false);
  const [settingsOpen, setSettingsOpen]           = useState(false);
  const [searchQuery, setSearchQuery]             = useState("");
  const [bookmarked, setBookmarked]               = useState<Set<number>>(new Set());
  const [isPlaying, setIsPlaying]                 = useState(false);
  const [currentVerseAudio, setCurrentVerseAudio] = useState(1);
  const [progress, setProgress]                   = useState(0);
  const [duration]                                = useState(187);
  const [speed, setSpeed]                         = useState(1);
  const [speedOpen, setSpeedOpen]                 = useState(false);
  const [reciter, setReciter]                     = useState(RECITERS[0]);
  const [reciterOpen, setReciterOpen]             = useState(false);
  const [audioExpanded, setAudioExpanded]         = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const verses = SURAH_DATA[currentSurah.id] ?? SURAH_DATA[1];

  const filteredSurahs = SURAHS.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.arabic.includes(searchQuery) ||
    s.meaning.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress(p => {
          if (p >= duration) { setIsPlaying(false); return 0; }
          return p + 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying, duration]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  const arabicSz = { sm: "text-2xl leading-[3rem]", md: "text-3xl leading-[4rem]", lg: "text-4xl leading-[5rem]", xl: "text-5xl leading-[6.5rem]" }[fontSize];

  const D = darkMode;
  const bg        = D ? "#080d16"   : "#f8fafc";
  const panelHex  = D ? "#0e1420"   : "#f0f4f9";
  const cardHex   = D ? "#151d2e"   : "#ffffff";
  const borderHex = D ? "#1e2d45"   : "#dde5f0";
  const textHex   = D ? "#dce8f8"   : "#0f1c2e";
  const dimHex    = D ? "#4e6585"   : "#7a92ae";
  const accentHex = "#6366f1";

  const css = {
    bg:       { backgroundColor: bg },
    panel:    { backgroundColor: panelHex, borderColor: borderHex },
    card:     { backgroundColor: cardHex,  borderColor: borderHex },
    text:     { color: textHex },
    dim:      { color: dimHex },
    accent:   { color: accentHex },
    accentBg: { backgroundColor: `${accentHex}15`, borderColor: `${accentHex}30` },
  };

  const handleSurahSelect = (s: typeof SURAHS[0]) => {
    setCurrentSurah(s); setActiveVerse(null); setSidebarOpen(false);
    setProgress(0); setIsPlaying(false); setCurrentVerseAudio(1);
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  const toggleBookmark = (v: number) => setBookmarked(prev => { const n = new Set(prev); n.has(v) ? n.delete(v) : n.add(v); return n; });
  const prevVerse = () => setCurrentVerseAudio(v => Math.max(1, v - 1));
  const nextVerse = () => setCurrentVerseAudio(v => Math.min(verses.length, v + 1));
  const prevSurah = () => { const i = SURAHS.findIndex(s => s.id === currentSurah.id); if (i > 0) handleSurahSelect(SURAHS[i - 1]); };
  const nextSurah = () => { const i = SURAHS.findIndex(s => s.id === currentSurah.id); if (i < SURAHS.length - 1) handleSurahSelect(SURAHS[i + 1]); };

  return (
    <div className="min-h-screen font-['Inter'] relative overflow-hidden" style={css.bg}>
      <style>{`
        @keyframes wavePulse { from { transform: scaleY(0.4); } to { transform: scaleY(1); } }
        .wave-bar { animation: wavePulse 0.8s ease-in-out infinite alternate; transform-origin: bottom; }
      `}</style>

      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-15%] left-[40%] w-[700px] h-[350px] rounded-full blur-[130px]"
          style={{ background: `${accentHex}08` }} />
        <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] rounded-full blur-[100px]"
          style={{ background: "#22d3ee06" }} />
      </div>

      {/* Sidebar overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 z-50 w-[310px] flex flex-col border-r transition-transform duration-300 ease-in-out"
        style={{ ...css.panel, transform: sidebarOpen ? "translateX(0)" : "translateX(-100%)" }}>
        <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: borderHex }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center border" style={css.accentBg}>
              <BookOpen className="w-4 h-4" style={css.accent} />
            </div>
            <span className="font-semibold text-sm" style={css.text}>All Surahs</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="w-8 h-8 rounded-lg flex items-center justify-center transition-opacity hover:opacity-100 opacity-60" style={css.text}>
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 border-b" style={{ borderColor: borderHex }}>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl border" style={css.card}>
            <Search className="w-4 h-4 flex-shrink-0" style={css.dim} />
            <input className="flex-1 bg-transparent text-sm outline-none" style={css.text}
              placeholder="Search surahs..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          {filteredSurahs.map(surah => {
            const isActive = currentSurah.id === surah.id;
            return (
              <button key={surah.id} onClick={() => handleSurahSelect(surah)}
                className="w-full flex items-center gap-4 px-5 py-3 text-left transition-all duration-150 border-l-2"
                style={{ borderLeftColor: isActive ? accentHex : "transparent", backgroundColor: isActive ? `${accentHex}12` : "transparent" }}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border"
                  style={isActive ? { backgroundColor: accentHex, color: "#fff", borderColor: accentHex } : { ...css.accentBg, color: accentHex }}>
                  {surah.id}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium" style={css.text}>{surah.name}</div>
                  <div className="text-xs mt-0.5" style={css.dim}>{surah.meaning} · {surah.verses} verses</div>
                </div>
                <span className="text-base font-['Amiri'] flex-shrink-0" style={css.accent}>{surah.arabic}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Settings panel */}
      {settingsOpen && (
        <div className="fixed right-0 top-0 bottom-0 z-50 w-[272px] flex flex-col border-l" style={css.panel}>
          <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: borderHex }}>
            <span className="font-semibold text-sm" style={css.text}>Display Settings</span>
            <button onClick={() => setSettingsOpen(false)} className="w-8 h-8 rounded-lg flex items-center justify-center opacity-60 hover:opacity-100" style={css.text}>
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-5 space-y-6">
            {/* Font size */}
            <div>
              <label className="text-xs uppercase tracking-widest font-semibold mb-3 block" style={css.dim}>Arabic Font Size</label>
              <div className="grid grid-cols-4 gap-2">
                {(["sm","md","lg","xl"] as const).map(s => (
                  <button key={s} onClick={() => setFontSize(s)}
                    className="py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-all border"
                    style={fontSize === s ? { backgroundColor: accentHex, color: "#fff", borderColor: accentHex } : { ...css.card, color: dimHex, borderColor: borderHex }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            {/* Toggles */}
            <div className="border-t pt-5 space-y-4" style={{ borderColor: borderHex }}>
              <label className="text-xs uppercase tracking-widest font-semibold block mb-1" style={css.dim}>Show</label>
              {[
                { label: "Translation", val: showTranslation, set: setShowTranslation },
                { label: "Transliteration", val: showTranslit, set: setShowTranslit },
              ].map(({ label, val, set }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-sm" style={css.text}>{label}</span>
                  <button onClick={() => set(v => !v)}
                    className="w-11 h-6 rounded-full relative transition-all duration-200 border"
                    style={{ backgroundColor: val ? accentHex : cardHex, borderColor: val ? accentHex : borderHex }}>
                    <span className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200"
                      style={{ transform: val ? "translateX(20px)" : "translateX(0)" }} />
                  </button>
                </div>
              ))}
            </div>
            {/* Theme */}
            <div className="border-t pt-5" style={{ borderColor: borderHex }}>
              <label className="text-xs uppercase tracking-widest font-semibold mb-3 block" style={css.dim}>Theme</label>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => setDarkMode(true)}
                  className="py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all border"
                  style={darkMode ? { backgroundColor: accentHex, color: "#fff", borderColor: accentHex } : { ...css.card, color: dimHex, borderColor: borderHex }}>
                  <Moon className="w-3.5 h-3.5" /> Night
                </button>
                <button onClick={() => setDarkMode(false)}
                  className="py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all border"
                  style={!darkMode ? { backgroundColor: accentHex, color: "#fff", borderColor: accentHex } : { ...css.card, color: dimHex, borderColor: borderHex }}>
                  <Sun className="w-3.5 h-3.5" /> Day
                </button>
              </div>
            </div>
            {/* Tajweed legend */}
            {tajweedMode && (
              <div className="border-t pt-4" style={{ borderColor: borderHex }}>
                <label className="text-xs uppercase tracking-widest font-semibold mb-3 block" style={css.dim}>Tajweed Colors</label>
                <div className="space-y-2">
                  {[["#34d399","Divine Names / Epithets"],["#60a5fa","Madd (Prolongation)"],["#f87171","Qalqalah"],["#facc15","Ghunnah"]].map(([c,l]) => (
                    <div key={l} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c }} />
                      <span className="text-xs" style={css.dim}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Top navbar */}
      <header className="fixed top-0 left-0 right-0 z-30 backdrop-blur-xl border-b" style={{ ...css.panel, backgroundColor: `${panelHex}cc` }}>
        <div className="max-w-4xl mx-auto flex items-center justify-between h-14 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)}
              className="w-9 h-9 rounded-xl flex items-center justify-center opacity-60 hover:opacity-100 transition-all"
              style={css.text}><Menu className="w-5 h-5" /></button>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${accentHex}, #4f46e5)` }}>
                <BookOpen className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-sm tracking-tight" style={css.text}>Quran</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Tajweed button */}
            <button onClick={() => setTajweedMode(v => !v)}
              className="h-8 px-3 rounded-lg flex items-center gap-1.5 text-xs font-semibold transition-all border"
              style={tajweedMode
                ? { backgroundColor: "#7c3aed", color: "#fff", borderColor: "#7c3aed" }
                : { ...css.card, color: dimHex, borderColor: borderHex }}>
              <span className="font-['Scheherazade_New'] text-base leading-none">ت</span>
              Tajweed
            </button>

            <button className="w-8 h-8 rounded-xl flex items-center justify-center opacity-60 hover:opacity-100 transition-all" style={css.text}>
              <Bookmark className="w-4 h-4" />
            </button>
            <button onClick={() => setSettingsOpen(v => !v)}
              className="w-8 h-8 rounded-xl flex items-center justify-center transition-all border"
              style={settingsOpen ? { ...css.accentBg, color: accentHex } : { ...css.text, opacity: 0.6, borderColor: "transparent" }}>
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="pt-14 pb-36 max-w-4xl mx-auto px-6 relative z-10">
        <div ref={topRef} />

        {/* Surah header */}
        <div className="pt-10 pb-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-6" style={css.accentBg}>
            <span className="text-xs font-semibold uppercase tracking-widest" style={css.accent}>{currentSurah.revelation}</span>
            <span className="text-xs" style={css.dim}>·</span>
            <span className="text-xs" style={css.dim}>{currentSurah.verses} verses</span>
          </div>

          <h1 className="font-['Scheherazade_New'] text-7xl font-bold mb-3 leading-tight" style={{ color: textHex }}>
            {currentSurah.arabic}
          </h1>
          <h2 className="text-2xl font-['Playfair_Display'] font-semibold mb-1" style={css.text}>{currentSurah.name}</h2>
          <p className="text-sm mb-8" style={css.dim}>{currentSurah.meaning}</p>

          {currentSurah.id !== 1 && currentSurah.id !== 9 && (
            <div className="border-t mt-4 pt-7" style={{ borderColor: borderHex }}>
              <p className="font-['Scheherazade_New'] text-3xl text-center mb-1" style={css.text}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
              <p className="text-xs text-center" style={css.dim}>In the name of Allah, the Entirely Merciful, the Especially Merciful</p>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, transparent, ${borderHex})` }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: `${accentHex}60` }} />
          <div className="flex-1 h-px" style={{ background: `linear-gradient(to left, transparent, ${borderHex})` }} />
        </div>

        {/* Verses */}
        <div className="space-y-1">
          {verses.map((verse, idx) => {
            const vNum = idx + 1;
            const isActive = activeVerse === vNum;
            const isCurrentAudio = currentVerseAudio === vNum;
            const isBkmrk = bookmarked.has(vNum);

            return (
              <div key={vNum}
                onClick={() => setActiveVerse(isActive ? null : vNum)}
                className="group relative rounded-2xl p-6 sm:p-8 cursor-pointer transition-all duration-200 border"
                style={{
                  borderColor: isActive ? `${accentHex}50` : "transparent",
                  backgroundColor: isActive ? `${accentHex}0d` : isCurrentAudio ? `${accentHex}07` : "transparent",
                  boxShadow: isActive ? `0 4px 24px ${accentHex}10` : "none",
                }}>

                {/* Top row: actions + verse number */}
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                    style={{ opacity: isActive ? 1 : undefined }}>
                    <button onClick={e => { e.stopPropagation(); toggleBookmark(vNum); }}
                      className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
                      style={isBkmrk ? { color: accentHex, backgroundColor: `${accentHex}20` } : { color: dimHex }}>
                      <Bookmark className="w-3.5 h-3.5" fill={isBkmrk ? "currentColor" : "none"} />
                    </button>
                    <button onClick={e => { e.stopPropagation(); setCurrentVerseAudio(vNum); setIsPlaying(true); setProgress(0); }}
                      className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
                      style={isCurrentAudio && isPlaying ? { color: accentHex, backgroundColor: `${accentHex}20` } : { color: dimHex }}>
                      <Play className="w-3.5 h-3.5" fill="currentColor" />
                    </button>
                    <button onClick={e => e.stopPropagation()}
                      className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ color: dimHex }}>
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="ml-auto flex items-center gap-2">
                    {isCurrentAudio && isPlaying && (
                      <div className="flex items-end gap-[2px] h-4">
                        {[3,5,7,4,6].map((h, i) => (
                          <div key={i} className="w-[2px] rounded-full wave-bar" style={{ height: `${h * 2}px`, backgroundColor: accentHex, animationDelay: `${i * 0.1}s` }} />
                        ))}
                      </div>
                    )}
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold border transition-all duration-200"
                      style={isActive ? { backgroundColor: accentHex, color: "#fff", borderColor: accentHex } : { ...css.accentBg, color: accentHex }}>
                      {vNum}
                    </div>
                  </div>
                </div>

                {/* Arabic */}
                <p className="font-['Scheherazade_New'] text-right leading-loose mb-5 transition-colors duration-200"
                  style={{ fontSize: arabicSz.includes("text-5xl") ? "2.8rem" : arabicSz.includes("text-4xl") ? "2.2rem" : arabicSz.includes("text-3xl") ? "1.8rem" : "1.4rem",
                    lineHeight: "3.5em", color: isActive ? accentHex : textHex }}
                  dir="rtl" lang="ar">
                  <TajweedArabic text={verse.arabic} active={tajweedMode} />
                </p>

                {showTranslit && (
                  <p className="text-sm italic text-center mb-3 font-['Lora']" style={css.dim}>{verse.transliteration}</p>
                )}

                {showTranslation && (
                  <div className="border-t pt-4" style={{ borderColor: borderHex }}>
                    <p className="text-base leading-relaxed font-['Lora']" style={css.text}>
                      <span className="text-xs font-bold mr-2 font-['Inter']" style={css.dim}>{vNum}.</span>
                      {verse.translation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* End of surah */}
        <div className="mt-14 text-center flex items-center gap-4">
          <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, transparent, ${borderHex})` }} />
          <div className="px-4 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-widest" style={{ ...css.accentBg, color: accentHex }}>
            End of Surah
          </div>
          <div className="flex-1 h-px" style={{ background: `linear-gradient(to left, transparent, ${borderHex})` }} />
        </div>
      </main>

      {/* ── Audio Player ── */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t" style={{ ...css.panel, borderColor: borderHex }}>
        {/* Expanded panel */}
        {audioExpanded && (
          <div className="border-b px-6 py-4" style={{ borderColor: borderHex }}>
            <div className="max-w-4xl mx-auto flex flex-col gap-3">
              {/* Reciter + speed */}
              <div className="flex items-center justify-between">
                <div className="relative">
                  <button onClick={() => { setReciterOpen(v => !v); setSpeedOpen(false); }}
                    className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-all"
                    style={css.card}>
                    <Volume2 className="w-3.5 h-3.5" style={css.dim} />
                    <span style={css.text} className="max-w-[160px] truncate">{reciter}</span>
                    <ChevronDown className="w-3 h-3" style={css.dim} />
                  </button>
                  {reciterOpen && (
                    <div className="absolute bottom-full mb-1 left-0 w-56 rounded-xl border shadow-2xl z-10 overflow-hidden" style={css.card}>
                      {RECITERS.map(r => (
                        <button key={r} onClick={() => { setReciter(r); setReciterOpen(false); }}
                          className="w-full text-left px-4 py-2.5 text-xs transition-all hover:opacity-80"
                          style={{ color: r === reciter ? accentHex : textHex, backgroundColor: r === reciter ? `${accentHex}15` : "transparent" }}>
                          {r}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative">
                  <button onClick={() => { setSpeedOpen(v => !v); setReciterOpen(false); }}
                    className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg border"
                    style={css.card}>
                    <span style={css.accent}>{speed}x</span>
                    <ChevronDown className="w-3 h-3" style={css.dim} />
                  </button>
                  {speedOpen && (
                    <div className="absolute bottom-full mb-1 right-0 flex flex-col rounded-xl border shadow-2xl z-10 overflow-hidden" style={css.card}>
                      {SPEEDS.map(s => (
                        <button key={s} onClick={() => { setSpeed(s); setSpeedOpen(false); }}
                          className="px-5 py-2 text-xs font-bold transition-all"
                          style={{ color: s === speed ? accentHex : textHex, backgroundColor: s === speed ? `${accentHex}15` : "transparent" }}>
                          {s}x
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Progress bar */}
              <div className="flex items-center gap-3">
                <span className="text-xs w-9 text-right tabular-nums" style={css.dim}>{formatTime(progress)}</span>
                <div className="flex-1 relative h-1.5 rounded-full cursor-pointer"
                  style={{ backgroundColor: `${accentHex}20` }}
                  onClick={e => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setProgress(Math.round(((e.clientX - rect.left) / rect.width) * duration));
                  }}>
                  <div className="h-full rounded-full transition-all duration-300" style={{ width: `${(progress / duration) * 100}%`, backgroundColor: accentHex }} />
                  <div className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 shadow-md transition-all duration-300"
                    style={{ left: `calc(${(progress / duration) * 100}% - 7px)`, backgroundColor: "#fff", borderColor: accentHex }} />
                </div>
                <span className="text-xs w-9 tabular-nums" style={css.dim}>{formatTime(duration)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Main player row */}
        <div className="max-w-4xl mx-auto flex items-center gap-4 h-[68px] px-5">
          {/* Surah info */}
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${accentHex}30, ${accentHex}10)`, border: `1px solid ${accentHex}30` }}>
              <span className="font-['Scheherazade_New'] text-lg" style={{ color: accentHex }}>{currentSurah.arabic.slice(0, 1)}</span>
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate" style={css.text}>{currentSurah.name}</div>
              <div className="text-xs" style={css.dim}>Verse {currentVerseAudio} of {verses.length} · {reciter.split(" ")[0]} {reciter.split(" ")[1]}</div>
            </div>
          </div>

          {/* Transport controls */}
          <div className="flex items-center gap-1 flex-shrink-0">
            <button onClick={prevSurah} className="w-8 h-8 rounded-lg flex items-center justify-center transition-opacity opacity-60 hover:opacity-100" style={css.text}>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={prevVerse} className="w-8 h-8 rounded-lg flex items-center justify-center transition-opacity opacity-60 hover:opacity-100" style={css.text}>
              <SkipBack className="w-4 h-4" />
            </button>
            <button onClick={() => setIsPlaying(v => !v)}
              className="w-11 h-11 rounded-xl flex items-center justify-center shadow-lg transition-all hover:scale-105"
              style={{ background: `linear-gradient(135deg, ${accentHex}, #4f46e5)` }}>
              {isPlaying ? <Pause className="w-5 h-5 text-white" fill="white" /> : <Play className="w-5 h-5 text-white ml-0.5" fill="white" />}
            </button>
            <button onClick={nextVerse} className="w-8 h-8 rounded-lg flex items-center justify-center transition-opacity opacity-60 hover:opacity-100" style={css.text}>
              <SkipForward className="w-4 h-4" />
            </button>
            <button onClick={nextSurah} className="w-8 h-8 rounded-lg flex items-center justify-center transition-opacity opacity-60 hover:opacity-100" style={css.text}>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right side: waveform + expand */}
          <div className="flex items-center gap-3 flex-1 justify-end">
            <div style={{ opacity: isPlaying ? 1 : 0.3, transition: "opacity 0.3s" }}>
              <Waveform playing={isPlaying} />
            </div>
            <button onClick={() => setAudioExpanded(v => !v)}
              className="w-8 h-8 rounded-lg flex items-center justify-center border transition-all opacity-60 hover:opacity-100"
              style={{ ...css.card }}>
              {audioExpanded ? <ChevronDown className="w-3.5 h-3.5" style={css.text} /> : <ChevronUp className="w-3.5 h-3.5" style={css.text} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, useRef, useEffect } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Search,
  Settings,
  Bookmark,
  Share2,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Menu,
  X,
  ChevronDown,
  Star,
  Heart,
} from "lucide-react";

const SURAHS = [
  { id: 1, name: "Al-Fatihah", arabic: "الفاتحة", verses: 7, meaning: "The Opening", revelation: "Meccan" },
  { id: 2, name: "Al-Baqarah", arabic: "البقرة", verses: 286, meaning: "The Cow", revelation: "Medinan" },
  { id: 3, name: "Ali 'Imran", arabic: "آل عمران", verses: 200, meaning: "Family of Imran", revelation: "Medinan" },
  { id: 4, name: "An-Nisa", arabic: "النساء", verses: 176, meaning: "The Women", revelation: "Medinan" },
  { id: 5, name: "Al-Ma'idah", arabic: "المائدة", verses: 120, meaning: "The Table Spread", revelation: "Medinan" },
  { id: 6, name: "Al-An'am", arabic: "الأنعام", verses: 165, meaning: "The Cattle", revelation: "Meccan" },
  { id: 7, name: "Al-A'raf", arabic: "الأعراف", verses: 206, meaning: "The Heights", revelation: "Meccan" },
  { id: 112, name: "Al-Ikhlas", arabic: "الإخلاص", verses: 4, meaning: "Sincerity", revelation: "Meccan" },
  { id: 113, name: "Al-Falaq", arabic: "الفلق", verses: 5, meaning: "The Daybreak", revelation: "Meccan" },
  { id: 114, name: "An-Nas", arabic: "الناس", verses: 6, meaning: "Mankind", revelation: "Meccan" },
];

const SURAH_DATA: Record<number, { verses: Array<{ arabic: string; translation: string; transliteration: string }> }> = {
  1: {
    verses: [
      {
        arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
        transliteration: "Bismillāhi r-raḥmāni r-raḥīm",
      },
      {
        arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        translation: "All praise is due to Allah, Lord of the worlds —",
        transliteration: "Al-ḥamdu lillāhi rabbi l-ʿālamīn",
      },
      {
        arabic: "الرَّحْمَٰنِ الرَّحِيمِ",
        translation: "The Entirely Merciful, the Especially Merciful,",
        transliteration: "Ar-raḥmāni r-raḥīm",
      },
      {
        arabic: "مَالِكِ يَوْمِ الدِّينِ",
        translation: "Sovereign of the Day of Recompense.",
        transliteration: "Māliki yawmi d-dīn",
      },
      {
        arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        translation: "It is You we worship and You we ask for help.",
        transliteration: "Iyyāka naʿbudu wa-iyyāka nastaʿīn",
      },
      {
        arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        translation: "Guide us to the straight path —",
        transliteration: "Ihdinā ṣ-ṣirāṭa l-mustaqīm",
      },
      {
        arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        translation: "The path of those upon whom You have bestowed favor, not of those who have evoked anger or of those who are astray.",
        transliteration: "Ṣirāṭa llaḏīna anʿamta ʿalayhim ġayri l-maġḍūbi ʿalayhim wa-lā ḍ-ḍāllīn",
      },
    ],
  },
  112: {
    verses: [
      {
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
        translation: "Say, 'He is Allah, [who is] One,",
        transliteration: "Qul huwa llāhu aḥad",
      },
      {
        arabic: "اللَّهُ الصَّمَدُ",
        translation: "Allah, the Eternal Refuge.",
        transliteration: "Allāhu ṣ-ṣamad",
      },
      {
        arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
        translation: "He neither begets nor is born,",
        transliteration: "Lam yalid wa-lam yūlad",
      },
      {
        arabic: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
        translation: "Nor is there to Him any equivalent.'",
        transliteration: "Wa-lam yakun lahū kufuwan aḥad",
      },
    ],
  },
  114: {
    verses: [
      {
        arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
        translation: "Say, 'I seek refuge in the Lord of mankind,",
        transliteration: "Qul aʿūḏu bi-rabbi n-nās",
      },
      {
        arabic: "مَلِكِ النَّاسِ",
        translation: "The Sovereign of mankind,",
        transliteration: "Maliki n-nās",
      },
      {
        arabic: "إِلَٰهِ النَّاسِ",
        translation: "The God of mankind,",
        transliteration: "Ilāhi n-nās",
      },
      {
        arabic: "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
        translation: "From the evil of the retreating whisperer —",
        transliteration: "Min sharri l-waswāsi l-khannās",
      },
      {
        arabic: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
        translation: "Who whispers in the breasts of mankind —",
        transliteration: "Allaḏī yuwaswisu fī ṣudūri n-nās",
      },
      {
        arabic: "مِنَ الْجِنَّةِ وَالنَّاسِ",
        translation: "From among the jinn and mankind.'",
        transliteration: "Mina l-jinnati wa-n-nās",
      },
    ],
  },
};

const DEFAULT_SURAH: (typeof SURAHS)[0] = SURAHS[0];

export function QuranReader() {
  const [darkMode, setDarkMode] = useState(true);
  const [currentSurah, setCurrentSurah] = useState(DEFAULT_SURAH);
  const [activeVerse, setActiveVerse] = useState<number | null>(null);
  const [showTranslation, setShowTranslation] = useState(true);
  const [showTransliteration, setShowTransliteration] = useState(false);
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg" | "xl">("lg");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [bookmarked, setBookmarked] = useState<Set<number>>(new Set());
  const [muted, setMuted] = useState(true);
  const [searchFocused, setSearchFocused] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const verses = SURAH_DATA[currentSurah.id]?.verses ?? SURAH_DATA[1].verses;

  const filteredSurahs = SURAHS.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.arabic.includes(searchQuery) ||
      s.meaning.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const arabicFontSize = {
    sm: "text-2xl leading-[3rem]",
    md: "text-3xl leading-[4rem]",
    lg: "text-4xl leading-[5rem]",
    xl: "text-5xl leading-[6.5rem]",
  }[fontSize];

  const bg = darkMode ? "bg-[#0f0e0b]" : "bg-[#faf7f0]";
  const panelBg = darkMode ? "bg-[#1a1812]" : "bg-[#f0ebe0]";
  const cardBg = darkMode ? "bg-[#211f19]" : "bg-white";
  const border = darkMode ? "border-[#2d2a20]" : "border-[#e0d8c8]";
  const text = darkMode ? "text-[#e8e0cc]" : "text-[#2a2416]";
  const muted = darkMode ? "text-[#8a8070]" : "text-[#9a8e78]";
  const accent = "text-[#c9a84c]";
  const accentBg = darkMode ? "bg-[#c9a84c]/10" : "bg-[#c9a84c]/8";
  const accentBorder = "border-[#c9a84c]/30";
  const activeBg = darkMode ? "bg-[#c9a84c]/15" : "bg-[#c9a84c]/10";

  const handleSurahSelect = (surah: (typeof SURAHS)[0]) => {
    setCurrentSurah(surah);
    setActiveVerse(null);
    setSidebarOpen(false);
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleBookmark = (verseNum: number) => {
    setBookmarked((prev) => {
      const next = new Set(prev);
      if (next.has(verseNum)) next.delete(verseNum);
      else next.add(verseNum);
      return next;
    });
  };

  const prevSurah = () => {
    const idx = SURAHS.findIndex((s) => s.id === currentSurah.id);
    if (idx > 0) handleSurahSelect(SURAHS[idx - 1]);
  };

  const nextSurah = () => {
    const idx = SURAHS.findIndex((s) => s.id === currentSurah.id);
    if (idx < SURAHS.length - 1) handleSurahSelect(SURAHS[idx + 1]);
  };

  return (
    <div className={`min-h-screen ${bg} ${text} font-['Inter'] transition-colors duration-500 relative overflow-hidden`}>
      {/* Ambient glow background */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className={`absolute top-[-20%] left-[50%] translate-x-[-50%] w-[800px] h-[400px] rounded-full blur-[120px] opacity-[0.07] transition-colors duration-500`}
          style={{ background: darkMode ? "#c9a84c" : "#b8900a" }}
        />
        <div
          className={`absolute bottom-[10%] left-[10%] w-[400px] h-[300px] rounded-full blur-[100px] opacity-[0.04]`}
          style={{ background: "#c9a84c" }}
        />
      </div>

      {/* Sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 bottom-0 z-50 w-[320px] ${panelBg} border-r ${border} flex flex-col transition-transform duration-300 ease-in-out ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className={`flex items-center justify-between p-5 border-b ${border}`}>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg ${accentBg} border ${accentBorder} flex items-center justify-center`}>
              <BookOpen className={`w-4 h-4 ${accent}`} />
            </div>
            <span className={`font-semibold text-sm ${text}`}>Surahs</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${muted} hover:${text} transition-colors`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className={`p-4 border-b ${border}`}>
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl ${cardBg} border ${border}`}>
            <Search className={`w-4 h-4 ${muted}`} />
            <input
              className={`flex-1 bg-transparent text-sm ${text} placeholder:${muted} outline-none`}
              placeholder="Search surahs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-2">
          {filteredSurahs.map((surah, i) => (
            <button
              key={surah.id}
              onClick={() => handleSurahSelect(surah)}
              className={`w-full flex items-center gap-4 px-5 py-3.5 text-left transition-all duration-150 ${
                currentSurah.id === surah.id
                  ? `${activeBg} border-l-2 border-[#c9a84c]`
                  : `hover:${accentBg} border-l-2 border-transparent`
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  currentSurah.id === surah.id
                    ? "bg-[#c9a84c] text-[#0f0e0b]"
                    : `${accentBg} ${accent}`
                }`}
              >
                {surah.id}
              </div>
              <div className="flex-1 min-w-0">
                <div className={`text-sm font-medium ${text}`}>{surah.name}</div>
                <div className={`text-xs ${muted} mt-0.5`}>{surah.meaning} · {surah.verses} verses</div>
              </div>
              <div className={`text-lg font-['Amiri'] ${accent} flex-shrink-0`}>{surah.arabic}</div>
            </button>
          ))}
        </div>
      </aside>

      {/* Settings panel */}
      {settingsOpen && (
        <div
          className={`fixed right-0 top-0 bottom-0 z-50 w-[280px] ${panelBg} border-l ${border} flex flex-col`}
        >
          <div className={`flex items-center justify-between p-5 border-b ${border}`}>
            <span className={`font-semibold text-sm ${text}`}>Display Settings</span>
            <button
              onClick={() => setSettingsOpen(false)}
              className={`w-8 h-8 rounded-lg flex items-center justify-center ${muted} hover:${text} transition-colors`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-5 space-y-6">
            <div>
              <label className={`text-xs uppercase tracking-widest font-semibold ${muted} mb-3 block`}>Arabic Font Size</label>
              <div className="grid grid-cols-4 gap-2">
                {(["sm", "md", "lg", "xl"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setFontSize(s)}
                    className={`py-2 rounded-lg text-xs font-semibold uppercase tracking-wide transition-all ${
                      fontSize === s
                        ? "bg-[#c9a84c] text-[#0f0e0b]"
                        : `${cardBg} ${muted} hover:${text} border ${border}`
                    }`}
                  >
                    {s.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className={`border-t ${border} pt-5`}>
              <label className={`text-xs uppercase tracking-widest font-semibold ${muted} mb-3 block`}>Show</label>
              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className={`text-sm ${text}`}>Translation</span>
                  <button
                    onClick={() => setShowTranslation((v) => !v)}
                    className={`w-11 h-6 rounded-full relative transition-colors duration-200 ${showTranslation ? "bg-[#c9a84c]" : `${cardBg} border ${border}`}`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${showTranslation ? "translate-x-5" : ""}`}
                    />
                  </button>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className={`text-sm ${text}`}>Transliteration</span>
                  <button
                    onClick={() => setShowTransliteration((v) => !v)}
                    className={`w-11 h-6 rounded-full relative transition-colors duration-200 ${showTransliteration ? "bg-[#c9a84c]" : `${cardBg} border ${border}`}`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${showTransliteration ? "translate-x-5" : ""}`}
                    />
                  </button>
                </label>
              </div>
            </div>

            <div className={`border-t ${border} pt-5`}>
              <label className={`text-xs uppercase tracking-widest font-semibold ${muted} mb-3 block`}>Theme</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setDarkMode(true)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                    darkMode ? "bg-[#c9a84c] text-[#0f0e0b]" : `${cardBg} ${muted} border ${border}`
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" /> Night
                </button>
                <button
                  onClick={() => setDarkMode(false)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                    !darkMode ? "bg-[#c9a84c] text-[#0f0e0b]" : `${cardBg} ${muted} border ${border}`
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" /> Day
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top navigation bar */}
      <header className={`fixed top-0 left-0 right-0 z-30 ${panelBg}/80 backdrop-blur-xl border-b ${border} transition-colors duration-500`}>
        <div className="max-w-4xl mx-auto flex items-center justify-between h-16 px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${muted} hover:${text} hover:${accentBg} transition-all duration-150`}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className={`w-7 h-7 rounded-lg bg-gradient-to-br from-[#c9a84c] to-[#a07830] flex items-center justify-center`}>
                <BookOpen className="w-3.5 h-3.5 text-[#0f0e0b]" />
              </div>
              <span className={`font-semibold text-sm ${text} hidden sm:block`}>Quran</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setMuted((v) => !v)}
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${muted} hover:${text} hover:${accentBg} transition-all duration-150`}
            >
              {muted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5" />}
            </button>
            <button
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${muted} hover:${text} hover:${accentBg} transition-all duration-150`}
            >
              <Bookmark className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSettingsOpen((v) => !v)}
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${settingsOpen ? `${accent} ${accentBg}` : `${muted} hover:${text} hover:${accentBg}`} transition-all duration-150`}
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="pt-16 pb-24 max-w-4xl mx-auto px-6 relative z-10">
        <div ref={topRef} />

        {/* Surah header */}
        <div className="pt-10 pb-8 text-center">
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${accentBg} border ${accentBorder} mb-6`}>
            <span className={`text-xs font-semibold uppercase tracking-widest ${accent}`}>{currentSurah.revelation}</span>
            <span className={`text-xs ${muted}`}>·</span>
            <span className={`text-xs ${muted}`}>{currentSurah.verses} verses</span>
          </div>

          <h1 className={`font-['Scheherazade_New'] text-7xl font-bold ${accent} mb-3 leading-tight`}>
            {currentSurah.arabic}
          </h1>
          <h2 className={`text-2xl font-['Playfair_Display'] font-semibold ${text} mb-1`}>{currentSurah.name}</h2>
          <p className={`text-sm ${muted} mb-8`}>{currentSurah.meaning}</p>

          {/* Bismillah divider */}
          {currentSurah.id !== 1 && currentSurah.id !== 9 && (
            <div className={`border-t ${border} mt-6 pt-8`}>
              <p className={`font-['Scheherazade_New'] text-3xl ${text} text-center mb-1`}>
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <p className={`text-xs ${muted} text-center`}>In the name of Allah, the Entirely Merciful, the Especially Merciful</p>
            </div>
          )}
        </div>

        {/* Decorative divider */}
        <div className="flex items-center gap-4 mb-10">
          <div className={`flex-1 h-px ${border} bg-gradient-to-r from-transparent ${darkMode ? "via-[#2d2a20]" : "via-[#d8cebc]"} to-transparent`} />
          <div className={`w-2 h-2 rounded-full bg-[#c9a84c]/40`} />
          <div className={`flex-1 h-px ${border} bg-gradient-to-l from-transparent ${darkMode ? "via-[#2d2a20]" : "via-[#d8cebc]"} to-transparent`} />
        </div>

        {/* Verses */}
        <div className="space-y-1">
          {verses.map((verse, idx) => {
            const verseNum = idx + 1;
            const isActive = activeVerse === verseNum;
            const isBookmarked = bookmarked.has(verseNum);

            return (
              <div
                key={verseNum}
                onClick={() => setActiveVerse(isActive ? null : verseNum)}
                className={`group relative rounded-2xl p-6 sm:p-8 cursor-pointer transition-all duration-200 border ${
                  isActive
                    ? `${activeBg} border-[#c9a84c]/40 shadow-lg shadow-[#c9a84c]/5`
                    : `border-transparent hover:${accentBg} hover:border-[#c9a84c]/20`
                }`}
              >
                {/* Verse number badge */}
                <div className="flex items-start justify-between mb-5">
                  <div
                    className={`flex items-center gap-2 opacity-0 group-hover:opacity-100 ${isActive ? "opacity-100" : ""} transition-opacity duration-150`}
                  >
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleBookmark(verseNum); }}
                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                        isBookmarked ? "text-[#c9a84c] bg-[#c9a84c]/15" : `${muted} hover:${text}`
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? "currentColor" : "none"} />
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className={`w-7 h-7 rounded-lg flex items-center justify-center ${muted} hover:${text} transition-all`}
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div
                    className={`ml-auto flex items-center justify-center w-9 h-9 rounded-xl text-xs font-bold ${
                      isActive ? "bg-[#c9a84c] text-[#0f0e0b]" : `${accentBg} ${accent}`
                    } transition-all duration-200`}
                  >
                    {verseNum}
                  </div>
                </div>

                {/* Arabic text */}
                <p
                  className={`font-['Scheherazade_New'] ${arabicFontSize} text-right leading-loose mb-6 ${
                    isActive ? accent : text
                  } transition-colors duration-200`}
                  dir="rtl"
                  lang="ar"
                >
                  {verse.arabic}
                </p>

                {/* Transliteration */}
                {showTransliteration && (
                  <p className={`text-sm italic ${muted} text-center mb-3 font-['Lora']`}>
                    {verse.transliteration}
                  </p>
                )}

                {/* Translation */}
                {showTranslation && (
                  <div className={`border-t ${border} pt-4`}>
                    <p className={`text-base leading-relaxed ${text} font-['Lora']`}>
                      <span className={`text-xs font-bold ${muted} mr-2 font-['Inter']`}>{verseNum}.</span>
                      {verse.translation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* End of surah */}
        <div className={`mt-16 text-center`}>
          <div className="flex items-center gap-4 mb-8">
            <div className={`flex-1 h-px bg-gradient-to-r from-transparent ${darkMode ? "via-[#2d2a20]" : "via-[#d8cebc]"} to-transparent`} />
            <div className={`px-4 py-1.5 rounded-full ${accentBg} border ${accentBorder}`}>
              <span className={`text-xs ${accent} font-semibold tracking-widest`}>END OF SURAH</span>
            </div>
            <div className={`flex-1 h-px bg-gradient-to-l from-transparent ${darkMode ? "via-[#2d2a20]" : "via-[#d8cebc]"} to-transparent`} />
          </div>
        </div>
      </main>

      {/* Bottom navigation bar */}
      <div className={`fixed bottom-0 left-0 right-0 z-30 ${panelBg}/90 backdrop-blur-xl border-t ${border} transition-colors duration-500`}>
        <div className="max-w-4xl mx-auto flex items-center justify-between h-16 px-6">
          <button
            onClick={prevSurah}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl ${muted} hover:${text} hover:${accentBg} transition-all duration-150 text-sm font-medium`}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <div className={`flex items-center gap-3 px-5 py-2 rounded-xl ${accentBg} border ${accentBorder}`}>
            <span className={`text-sm font-semibold ${accent}`}>{currentSurah.name}</span>
            <div className={`w-1 h-1 rounded-full bg-[#c9a84c]/40`} />
            <span className={`text-xs ${muted}`}>{currentSurah.id} / 114</span>
          </div>

          <button
            onClick={nextSurah}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl ${muted} hover:${text} hover:${accentBg} transition-all duration-150 text-sm font-medium`}
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

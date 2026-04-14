import { useState } from "react";
import { Play, Pause, ChevronLeft, ChevronRight, BookOpen, Info } from "lucide-react";

const SURAH_VERSES = [
  {
    num: 1,
    words: [
      { arabic: "بِسْمِ", root: "س م و", type: "Noun", meaning: "In the name", grammar: "Genitive" },
      { arabic: "اللَّهِ", root: "أ ل ه", type: "Proper Noun", meaning: "of Allah", grammar: "Genitive" },
      { arabic: "الرَّحْمَٰنِ", root: "ر ح م", type: "Adjective", meaning: "the Most Gracious", grammar: "Genitive" },
      { arabic: "الرَّحِيمِ", root: "ر ح م", type: "Adjective", meaning: "the Most Merciful", grammar: "Genitive" },
    ],
    translation: "In the name of Allah, the Most Gracious, the Most Merciful.",
  },
  {
    num: 2,
    words: [
      { arabic: "الْحَمْدُ", root: "ح م د", type: "Noun", meaning: "All praise", grammar: "Nominative" },
      { arabic: "لِلَّهِ", root: "أ ل ه", type: "Proper Noun", meaning: "is for Allah", grammar: "Genitive" },
      { arabic: "رَبِّ", root: "ر ب ب", type: "Noun", meaning: "Lord", grammar: "Genitive" },
      { arabic: "الْعَالَمِينَ", root: "ع ل م", type: "Noun (plural)", meaning: "of the worlds", grammar: "Genitive" },
    ],
    translation: "All praise is due to Allah, Lord of the worlds.",
  },
  {
    num: 3,
    words: [
      { arabic: "الرَّحْمَٰنِ", root: "ر ح م", type: "Adjective", meaning: "the Most Gracious", grammar: "Genitive" },
      { arabic: "الرَّحِيمِ", root: "ر ح م", type: "Adjective", meaning: "the Most Merciful", grammar: "Genitive" },
    ],
    translation: "The Entirely Merciful, the Especially Merciful.",
  },
  {
    num: 4,
    words: [
      { arabic: "مَالِكِ", root: "م ل ك", type: "Noun", meaning: "Master", grammar: "Genitive" },
      { arabic: "يَوْمِ", root: "ي و م", type: "Noun", meaning: "of the Day", grammar: "Genitive" },
      { arabic: "الدِّينِ", root: "د ي ن", type: "Noun", meaning: "of Judgment", grammar: "Genitive" },
    ],
    translation: "Sovereign of the Day of Recompense.",
  },
];

const TYPE_COLORS: Record<string, string> = {
  "Noun": "#60a5fa",
  "Proper Noun": "#a78bfa",
  "Adjective": "#34d399",
  "Noun (plural)": "#60a5fa",
};

export function QuranV3_WordByWord() {
  const [verseIdx, setVerseIdx] = useState(0);
  const [selectedWord, setSelectedWord] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [playingWord, setPlayingWord] = useState<number | null>(null);
  const [showGrammar, setShowGrammar] = useState(true);

  const verse = SURAH_VERSES[verseIdx];
  const selWord = selectedWord !== null ? verse.words[selectedWord] : null;

  const nextVerse = () => { setVerseIdx(i => Math.min(SURAH_VERSES.length - 1, i + 1)); setSelectedWord(null); setPlayingWord(null); };
  const prevVerse = () => { setVerseIdx(i => Math.max(0, i - 1)); setSelectedWord(null); setPlayingWord(null); };

  return (
    <div className="min-h-screen flex flex-col font-['Inter']" style={{ backgroundColor: "#0a0f1e", color: "#e2e8f0" }}>
      {/* Header */}
      <header className="flex items-center justify-between px-6 h-14 border-b flex-shrink-0" style={{ borderColor: "#1e2d45", backgroundColor: "#0d1426" }}>
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}>
            <BookOpen className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-bold text-sm">Word Study</span>
          <div className="px-2 py-0.5 rounded text-xs font-mono font-bold" style={{ backgroundColor: "#1e2d45", color: "#60a5fa" }}>Al-Fatihah</div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowGrammar(v => !v)}
            className="h-7 px-3 rounded text-xs font-semibold border"
            style={showGrammar ? { backgroundColor: "#1e3a5f", color: "#60a5fa", borderColor: "#3b82f630" } : { color: "#4e6585", borderColor: "#1e2d45" }}>
            Grammar
          </button>
          <button onClick={() => setPlaying(v => !v)}
            className="h-7 px-3 rounded text-xs font-semibold flex items-center gap-1.5"
            style={{ backgroundColor: "#3b82f6", color: "#fff" }}>
            {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      </header>

      {/* Verse navigation strip */}
      <div className="flex gap-0 border-b px-6 flex-shrink-0" style={{ borderColor: "#1e2d45", backgroundColor: "#0d1426" }}>
        {SURAH_VERSES.map((v, i) => (
          <button key={i} onClick={() => { setVerseIdx(i); setSelectedWord(null); }}
            className="px-4 py-2.5 text-xs font-semibold border-b-2 transition-all"
            style={{ borderBottomColor: i === verseIdx ? "#3b82f6" : "transparent",
              color: i === verseIdx ? "#3b82f6" : "#4e6585" }}>
            Verse {v.num}
          </button>
        ))}
      </div>

      {/* Main area */}
      <div className="flex-1 flex gap-0 overflow-hidden">
        {/* Word display */}
        <div className="flex-1 flex flex-col p-8">
          {/* Full Arabic verse */}
          <div className="text-center mb-8 px-4 py-5 rounded-2xl border" style={{ backgroundColor: "#0d1a2e", borderColor: "#1e2d45" }}>
            <p className="font-['Scheherazade_New'] text-3xl leading-loose" dir="rtl" lang="ar" style={{ color: "#c7d9f5" }}>
              {verse.words.map((w, i) => (
                <span key={i} className="cursor-pointer transition-all px-1 rounded"
                  onClick={() => setSelectedWord(i === selectedWord ? null : i)}
                  style={{
                    color: i === selectedWord ? "#fff" : playingWord === i ? "#60a5fa" : "#c7d9f5",
                    backgroundColor: i === selectedWord ? "#3b82f620" : playingWord === i ? "#3b82f610" : "transparent",
                    textDecoration: i === selectedWord ? "underline" : "none",
                    textDecorationColor: "#3b82f6",
                  }}>
                  {w.arabic}
                </span>
              ))}
            </p>
            <p className="text-sm mt-3 italic" style={{ color: "#4e6585" }}>{verse.translation}</p>
          </div>

          {/* Word cards */}
          <div className="flex flex-wrap justify-end gap-3" dir="rtl">
            {verse.words.map((word, i) => {
              const isSelected = selectedWord === i;
              const typeColor = TYPE_COLORS[word.type] ?? "#94a3b8";
              return (
                <div key={i} onClick={() => setSelectedWord(i === selectedWord ? null : i)}
                  className="cursor-pointer rounded-xl p-4 border transition-all duration-200 min-w-[120px]"
                  style={{
                    backgroundColor: isSelected ? "#1a2f50" : "#111827",
                    borderColor: isSelected ? "#3b82f6" : "#1e2d45",
                    boxShadow: isSelected ? "0 0 0 1px #3b82f640, 0 8px 24px #3b82f610" : "none",
                  }}>
                  {/* Arabic word */}
                  <div className="font-['Scheherazade_New'] text-2xl text-right mb-2" dir="rtl"
                    style={{ color: isSelected ? "#fff" : "#c7d9f5" }}>
                    {word.arabic}
                  </div>
                  {/* Meaning */}
                  <div className="text-xs text-right mb-2" dir="ltr" style={{ color: "#94a3b8" }}>
                    {word.meaning}
                  </div>
                  {/* Type tag */}
                  <div className="flex justify-end">
                    <span className="text-xs px-1.5 py-0.5 rounded font-medium" dir="ltr"
                      style={{ backgroundColor: `${typeColor}15`, color: typeColor }}>
                      {word.type}
                    </span>
                  </div>
                  {/* Grammar (when shown) */}
                  {showGrammar && (
                    <div className="mt-2 pt-2 border-t text-xs text-right" dir="ltr" style={{ borderColor: "#1e2d45", color: "#4e6585" }}>
                      {word.grammar}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detail panel */}
        <div className="w-[240px] border-l flex flex-col flex-shrink-0" style={{ borderColor: "#1e2d45", backgroundColor: "#0d1426" }}>
          {selWord ? (
            <div className="p-5 space-y-4">
              <div>
                <label className="text-xs uppercase tracking-widest font-semibold block mb-2" style={{ color: "#4e6585" }}>Selected Word</label>
                <div className="font-['Scheherazade_New'] text-4xl text-right p-4 rounded-xl border" dir="rtl"
                  style={{ backgroundColor: "#111827", borderColor: "#1e2d45", color: "#e2e8f0" }}>
                  {selWord.arabic}
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Meaning", value: selWord.meaning },
                  { label: "Root", value: selWord.root },
                  { label: "Type", value: selWord.type },
                  { label: "Case", value: selWord.grammar },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "#4e6585" }}>{label}</div>
                    <div className="text-sm font-medium" style={{ color: "#e2e8f0" }}>{value}</div>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t" style={{ borderColor: "#1e2d45" }}>
                <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "#4e6585" }}>Occurrences in Quran</div>
                <div className="text-2xl font-bold" style={{ color: "#3b82f6" }}>
                  {selWord.type === "Proper Noun" ? "2699" : selWord.type === "Adjective" ? "115" : "73"}
                </div>
                <div className="text-xs mt-1" style={{ color: "#4e6585" }}>times in the Quran</div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-5 text-center">
              <Info className="w-6 h-6 mb-3" style={{ color: "#1e2d45" }} />
              <p className="text-xs" style={{ color: "#4e6585" }}>Click any word in the verse to explore its meaning, root, and grammar</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="border-t px-6 h-14 flex items-center justify-between flex-shrink-0" style={{ borderColor: "#1e2d45", backgroundColor: "#0d1426" }}>
        <button onClick={prevVerse} disabled={verseIdx === 0}
          className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-all disabled:opacity-30"
          style={{ color: "#60a5fa" }}>
          <ChevronLeft className="w-4 h-4" /> Previous Verse
        </button>
        <div className="flex items-center gap-1">
          {SURAH_VERSES.map((_, i) => (
            <div key={i} className="rounded-full transition-all"
              style={{ width: i === verseIdx ? 20 : 6, height: 6,
                backgroundColor: i === verseIdx ? "#3b82f6" : i < verseIdx ? "#1e3a5f" : "#1e2d45" }} />
          ))}
        </div>
        <button onClick={nextVerse} disabled={verseIdx === SURAH_VERSES.length - 1}
          className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-all disabled:opacity-30"
          style={{ color: "#60a5fa" }}>
          Next Verse <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

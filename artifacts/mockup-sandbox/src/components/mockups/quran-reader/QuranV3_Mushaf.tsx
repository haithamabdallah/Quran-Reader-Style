import { useState } from "react";
import { ChevronLeft, ChevronRight, Bookmark, Search, Play, Pause } from "lucide-react";

const VERSES = [
  { arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful.", num: 1 },
  { arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", translation: "All praise is due to Allah, Lord of the worlds —", num: 2 },
  { arabic: "الرَّحْمَٰنِ الرَّحِيمِ", translation: "The Entirely Merciful, the Especially Merciful,", num: 3 },
  { arabic: "مَالِكِ يَوْمِ الدِّينِ", translation: "Sovereign of the Day of Recompense.", num: 4 },
  { arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation: "It is You we worship and You we ask for help.", num: 5 },
  { arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", translation: "Guide us to the straight path —", num: 6 },
  { arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", translation: "The path of those upon whom You have bestowed favor, not of those who have evoked anger or of those who are astray.", num: 7 },
];

const BORDER_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3E%3Crect width='100%25' height='100%25' fill='none' stroke='%23c8a96e' stroke-width='2' stroke-dasharray='8 4' rx='4'/%3E%3C/svg%3E")`;

function OrnamentalDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-3">
      <div className="h-px flex-1" style={{ background: "linear-gradient(to right, transparent, #c8a96e80)" }} />
      <svg width="24" height="12" viewBox="0 0 24 12">
        <path d="M12 1 L22 6 L12 11 L2 6 Z" fill="none" stroke="#c8a96e" strokeWidth="1"/>
        <circle cx="12" cy="6" r="2" fill="#c8a96e"/>
      </svg>
      <div className="h-px flex-1" style={{ background: "linear-gradient(to left, transparent, #c8a96e80)" }} />
    </div>
  );
}

function VerseNumber({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center justify-center mx-2 relative" style={{ width: 28, height: 28 }}>
      <svg width="28" height="28" viewBox="0 0 28 28" style={{ position: "absolute" }}>
        <path d="M14 2 L26 8 L26 20 L14 26 L2 20 L2 8 Z" fill="none" stroke="#c8a96e" strokeWidth="1.2"/>
      </svg>
      <span style={{ fontSize: 9, fontWeight: 700, color: "#8b6914", position: "relative", zIndex: 1 }}>{n}</span>
    </span>
  );
}

export function QuranV3_Mushaf() {
  const [page, setPage] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [activeVerse, setActiveVerse] = useState<number | null>(null);
  const totalPages = 604;
  const versesPage1 = VERSES.slice(0, 4);
  const versesPage2 = VERSES.slice(4);

  return (
    <div className="min-h-screen flex flex-col font-['Lora']"
      style={{ background: "linear-gradient(160deg, #fdf8ed 0%, #f5ead8 100%)", color: "#2a1a0a" }}>

      {/* Top chrome */}
      <header className="flex items-center justify-between px-8 h-12 border-b"
        style={{ borderColor: "#d4b88a", backgroundColor: "#f8f0dc" }}>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#8b6914" }}>Juz 1</span>
          <span style={{ color: "#c8a96e" }}>·</span>
          <span className="text-xs" style={{ color: "#a07840" }}>Surah Al-Fatihah</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="text-xs px-3 py-1 rounded border font-semibold" style={{ borderColor: "#d4b88a", color: "#8b6914" }}>
            Search
          </button>
          <button onClick={() => setPlaying(v => !v)}
            className="flex items-center gap-1.5 text-xs px-3 py-1 rounded font-semibold border"
            style={{ backgroundColor: "#8b6914", color: "#fdf8ed", borderColor: "#8b6914" }}>
            {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {playing ? "Pause" : "Listen"}
          </button>
        </div>
      </header>

      {/* Main book area */}
      <div className="flex-1 flex gap-0">
        {/* Right page — Arabic (Quran reads right to left, right page = first) */}
        <div className="flex-1 flex flex-col" style={{ borderRight: "3px solid #d4b88a" }}>
          {/* Page header */}
          <div className="flex items-center justify-between px-8 py-3 border-b" style={{ borderColor: "#e8d5a8" }}>
            <span className="text-xs font-semibold" style={{ color: "#8b6914" }}>الفاتحة</span>
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ color: "#a07840" }}>سُوْرَةُ الْفَاتِحَة</span>
            </div>
          </div>

          {/* Surah name decorative header */}
          <div className="mx-8 mt-5 mb-4 text-center py-3 rounded border"
            style={{ background: "linear-gradient(135deg, #f5e8c0, #efe0b0)", borderColor: "#c8a96e" }}>
            <div className="font-['Scheherazade_New'] text-2xl font-bold" style={{ color: "#5a3a0a" }}>
              سُورَةُ الْفَاتِحَة
            </div>
            <div className="text-xs mt-1" style={{ color: "#8b6914" }}>مَكِّيَّة · سَبْع آيات</div>
          </div>

          {/* Bismillah */}
          <div className="mx-8 mb-4 text-center py-2 rounded"
            style={{ backgroundColor: "#f0e4c0" }}>
            <span className="font-['Scheherazade_New'] text-xl" style={{ color: "#3a2000" }}>
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </span>
          </div>

          <OrnamentalDivider />

          {/* Arabic verses — right side */}
          <div className="px-8 flex-1" dir="rtl">
            <p className="font-['Scheherazade_New'] text-2xl leading-[3.2rem] text-right"
              style={{ color: "#1a0e00" }}>
              {VERSES.map((v, i) => (
                <span key={i} className="cursor-pointer transition-colors"
                  onClick={() => setActiveVerse(activeVerse === v.num ? null : v.num)}
                  style={{ backgroundColor: activeVerse === v.num ? "#c8a96e30" : "transparent",
                    borderRadius: 4, padding: "0 2px" }}>
                  {v.arabic}
                  <VerseNumber n={v.num} />
                  {" "}
                </span>
              ))}
            </p>
          </div>

          <OrnamentalDivider />
        </div>

        {/* Left page — Translation */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between px-8 py-3 border-b" style={{ borderColor: "#e8d5a8" }}>
            <span className="text-xs font-semibold" style={{ color: "#8b6914" }}>Translation</span>
            <span className="text-xs" style={{ color: "#a07840" }}>Sahih International</span>
          </div>

          {/* Translation header area */}
          <div className="mx-8 mt-5 mb-4 text-center py-3 rounded border"
            style={{ background: "linear-gradient(135deg, #f5e8c0, #efe0b0)", borderColor: "#c8a96e" }}>
            <div className="font-['Playfair_Display'] text-xl font-bold" style={{ color: "#5a3a0a" }}>
              Al-Fatihah
            </div>
            <div className="text-xs mt-1" style={{ color: "#8b6914" }}>The Opening · 7 verses · Meccan</div>
          </div>

          <OrnamentalDivider />

          {/* Translation verses */}
          <div className="px-8 flex-1 space-y-4">
            {VERSES.map((v, i) => (
              <div key={i} className="flex gap-3 cursor-pointer transition-all rounded-lg p-2"
                onClick={() => setActiveVerse(activeVerse === v.num ? null : v.num)}
                style={{ backgroundColor: activeVerse === v.num ? "#c8a96e20" : "transparent" }}>
                <span className="flex-shrink-0 w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold mt-0.5"
                  style={{ backgroundColor: "#c8a96e", color: "#fdf8ed" }}>{v.num}</span>
                <p className="text-sm leading-relaxed font-['Lora']" style={{ color: "#2a1a0a" }}>
                  {v.translation}
                </p>
              </div>
            ))}
          </div>

          <OrnamentalDivider />
        </div>
      </div>

      {/* Footer — page navigation */}
      <footer className="flex items-center justify-between px-8 h-12 border-t"
        style={{ borderColor: "#d4b88a", backgroundColor: "#f8f0dc" }}>
        <button onClick={() => setPage(p => Math.max(1, p - 1))}
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded border transition-all"
          style={{ borderColor: "#d4b88a", color: "#8b6914" }}>
          <ChevronRight className="w-3.5 h-3.5" /> Previous
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs" style={{ color: "#a07840" }}>Page</span>
          <div className="flex items-center gap-1">
            {[1,2,3,4,5].map(p => (
              <button key={p} onClick={() => setPage(p)}
                className="w-7 h-7 rounded text-xs font-bold transition-all"
                style={page === p
                  ? { backgroundColor: "#8b6914", color: "#fdf8ed" }
                  : { color: "#a07840" }}>
                {p}
              </button>
            ))}
            <span className="text-xs" style={{ color: "#c8a96e" }}>… {totalPages}</span>
          </div>
        </div>

        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))}
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded border transition-all"
          style={{ borderColor: "#d4b88a", color: "#8b6914" }}>
          Next <ChevronLeft className="w-3.5 h-3.5" />
        </button>
      </footer>
    </div>
  );
}

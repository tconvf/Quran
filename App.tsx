import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { Controls } from './components/Controls';
import { AyahItem } from './components/AyahItem';
import { Button } from './components/Button';
import { Surah, AppMode, Ayah } from './types';
import { AUDIO_BASE_URL, INITIAL_SURAH_DATA } from './constants';
import { fetchSurahList, fetchSurahDetails } from './services/api';
import { Sparkles, Loader2, HelpCircle, WifiOff } from 'lucide-react';
import { getAyahInsight } from './services/geminiService';

export default function App() {
  // --- State ---
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mode, setMode] = useState<AppMode>(AppMode.MEMORIZATION);
  
  // Data State
  const [surahList, setSurahList] = useState<Surah[]>([]);
  const [currentSurah, setCurrentSurah] = useState<Surah>(INITIAL_SURAH_DATA);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingError, setLoadingError] = useState(false);

  const [fontSize, setFontSize] = useState(28);
  
  // Memorization State
  const [hiddenAyahs, setHiddenAyahs] = useState<Set<number>>(new Set());
  
  // Audio State
  const [activeAyahNumber, setActiveAyahNumber] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Gemini Assistant State
  const [insight, setInsight] = useState<{ text: string; visible: boolean; loading: boolean; ayahId?: number }>({
    text: '',
    visible: false,
    loading: false
  });

  // Initial Data Load
  useEffect(() => {
    const loadData = async () => {
      const list = await fetchSurahList();
      if (list.length > 0) {
        setSurahList(list);
        // Optionally fetch the full details of the first Surah if current is mock
        if (currentSurah === INITIAL_SURAH_DATA) {
           const details = await fetchSurahDetails(1);
           if (details) setCurrentSurah(details);
        }
      } else {
        setLoadingError(true);
      }
    };
    loadData();
  }, []);

  // Responsive Sidebar Check
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Reset state when surah changes
  useEffect(() => {
    setHiddenAyahs(new Set());
    setActiveAyahNumber(null);
    setInsight({ text: '', visible: false, loading: false });
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentSurah.number]); // Depend on number to avoid deep object comparison issues

  // --- Handlers ---

  const handleSurahSelect = async (surahMeta: Surah) => {
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
    
    // If we already have the ayahs, just switch
    if (surahMeta.ayahs && surahMeta.ayahs.length > 0) {
      setCurrentSurah(surahMeta);
      return;
    }

    // Fetch full details
    setIsLoading(true);
    setLoadingError(false);
    const fullSurah = await fetchSurahDetails(surahMeta.number);
    
    setIsLoading(false);
    if (fullSurah) {
      setCurrentSurah(fullSurah);
    } else {
      setLoadingError(true);
    }
  };

  const handleToggleHidden = (ayahNum: number) => {
    setHiddenAyahs(prev => {
      const next = new Set(prev);
      if (next.has(ayahNum)) {
        next.delete(ayahNum);
      } else {
        next.add(ayahNum);
      }
      return next;
    });
  };

  const playAudio = (ayah: Ayah) => {
    // Use global ayah number for Al Quran Cloud CDN (e.g. 1.mp3)
    // This corresponds to the 'ar.warsh' edition which uses global numbering.
    const url = `${AUDIO_BASE_URL}/${ayah.number}.mp3`;

    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(url);
    audioRef.current = audio;
    setActiveAyahNumber(ayah.number);

    audio.play().catch(e => {
      console.error("Audio Playback Error", e);
      setActiveAyahNumber(null);
      alert("عذراً، تعذر تشغيل الملف الصوتي لهذه الآية.");
    });

    audio.onended = () => {
      setActiveAyahNumber(null);
    };
  };

  const handleRequestInsight = async (ayah: Ayah) => {
    setInsight({ ...insight, visible: true, loading: true, ayahId: ayah.number });
    const text = await getAyahInsight(ayah.text, currentSurah.name);
    setInsight({ visible: true, loading: false, text, ayahId: ayah.number });
  };

  // --- Render ---

  return (
    <div className="min-h-screen bg-pattern relative overflow-x-hidden font-amiri" dir="rtl">
      
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        surahs={surahList.length > 0 ? surahList : [INITIAL_SURAH_DATA]}
        currentSurah={currentSurah}
        onSelectSurah={handleSurahSelect}
      />
      
      <div className={`transition-all duration-300 ease-out ${sidebarOpen ? 'md:mr-72' : 'mr-0'}`}>
        
        <Controls 
          mode={mode} 
          setMode={setMode} 
          fontSize={fontSize} 
          setFontSize={setFontSize}
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="max-w-4xl mx-auto p-3 md:p-6 pb-32">
          
          {/* Loading State */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-64 gap-4">
              <Loader2 className="w-10 h-10 text-emerald-800 animate-spin" />
              <p className="text-emerald-800 font-amiri text-lg">جاري تحميل السورة...</p>
            </div>
          ) : loadingError ? (
            <div className="flex flex-col items-center justify-center h-64 gap-4 text-red-800/70">
              <WifiOff className="w-12 h-12" />
              <p className="font-amiri text-lg">تعذر الاتصال بالخادم. يرجى التحقق من الإنترنت.</p>
              <Button onClick={() => handleSurahSelect(currentSurah)} variant="outline">إعادة المحاولة</Button>
            </div>
          ) : (
            <>
              {/* Surah Header */}
              <div className="text-center mb-8 mt-2 animate-fade-in relative">
                 <div className="inline-block relative z-10">
                    <h2 className="font-amiri text-3xl md:text-4xl font-bold text-emerald-900 mb-2 drop-shadow-sm tracking-wide">
                      {currentSurah.name}
                    </h2>
                    <div className="h-0.5 w-16 mx-auto bg-gradient-to-r from-transparent via-gold-500 to-transparent rounded-full"></div>
                 </div>
                 
                 <div className="mt-3 flex items-center justify-center gap-2 text-gold-600 font-amiri text-sm">
                   <span className="bg-gold-100/50 px-2 py-0.5 rounded-full border border-gold-200/50">
                     {currentSurah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'}
                   </span>
                   <span className="bg-gold-100/50 px-2 py-0.5 rounded-full border border-gold-200/50">
                     {currentSurah.numberOfAyahs} آيات
                   </span>
                 </div>

                 {currentSurah.number !== 1 && currentSurah.number !== 9 && (
                   <div className="mt-6 mb-4 font-quran text-2xl md:text-3xl text-emerald-800/90 leading-relaxed select-none">
                     بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
                   </div>
                 )}
              </div>

              {/* Ayah List */}
              <div className="space-y-2">
                {currentSurah.ayahs.map((ayah) => (
                  <div key={ayah.number} className="group relative">
                    <AyahItem
                      ayah={ayah}
                      mode={mode}
                      isHidden={hiddenAyahs.has(ayah.number)}
                      isActiveAudio={activeAyahNumber === ayah.number}
                      fontSize={fontSize}
                      onToggleHidden={handleToggleHidden}
                      onPlayAudio={playAudio}
                    />

                    {/* Context Menu Buttons */}
                    {!hiddenAyahs.has(ayah.number) && (
                      <div className="absolute -left-1 md:-left-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 scale-90 group-hover:scale-100 flex flex-col gap-1">
                        <Button 
                          size="sm" 
                          variant="secondary"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRequestInsight(ayah);
                          }}
                          className="rounded-full shadow-md !p-2 border border-white"
                          title="تفسير ميسر"
                        >
                          <Sparkles className="w-4 h-4 text-emerald-900" />
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

        </main>

        {/* Insight Modal */}
        {insight.visible && (
          <div className="fixed bottom-6 left-6 right-6 md:right-auto md:left-8 md:w-[28rem] z-50 animate-slide-up">
            <div className="bg-emerald-900 text-cream rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] p-6 border border-gold-500/30 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] pointer-events-none"></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4 border-b border-gold-500/20 pb-3">
                  <h3 className="font-bold font-amiri text-xl flex items-center gap-2 text-gold-400">
                    <Sparkles className="w-5 h-5" />
                    المعلم الذكي
                  </h3>
                  <button 
                    onClick={() => setInsight({...insight, visible: false})}
                    className="text-cream/60 hover:text-white hover:bg-white/10 rounded-full p-1 transition-colors"
                  >
                    ✕
                  </button>
                </div>
                
                {insight.loading ? (
                  <div className="flex flex-col items-center justify-center py-8 space-y-3">
                    <Loader2 className="w-8 h-8 animate-spin text-gold-500" />
                    <span className="text-cream/80 font-amiri">جاري استدعاء الشرح الميسر...</span>
                  </div>
                ) : (
                  <div className="prose prose-invert max-w-none">
                    <p className="font-amiri leading-loose text-lg text-cream/90">
                      {insight.text}
                    </p>
                    <div className="mt-4 pt-3 border-t border-gold-500/10 text-xs text-gold-500/60 flex items-center gap-1">
                      <HelpCircle className="w-3 h-3" />
                      <span>تم التوليد بواسطة الذكاء الاصطناعي</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

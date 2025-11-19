
// API and Asset Constants

// Using Al Quran Cloud CDN - Warsh Edition (Yassin Al Jazairi)
export const AUDIO_BASE_URL = "https://cdn.islamic.network/quran/audio/64/ar.warsh";

export const COLORS = {
  emerald: {
    900: '#064E3B',
    800: '#065F46',
    100: '#D1FAE5',
  },
  gold: {
    500: '#D4AF37',
    600: '#B5952F',
  },
  cream: '#FDFBF7',
};

// Default fallback (Fatiha - Warsh Narration Structure)
// Note: In Warsh, Basmalah is not Verse 1. Verse 1 starts at Alhamdu.
// The last verse of Hafs is split into two (6 and 7) in Warsh to maintain the count of 7.
export const INITIAL_SURAH_DATA = {
  number: 1,
  name: "سُورَةُ ٱلْفَاتِحَةِ",
  englishName: "Al-Fatiha",
  englishNameTranslation: "The Opening",
  numberOfAyahs: 7,
  revelationType: "Meccan",
  ayahs: [
    { number: 1, text: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ", numberInSurah: 1, juz: 1, page: 1 },
    { number: 2, text: "ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ", numberInSurah: 2, juz: 1, page: 1 },
    { number: 3, text: "مَلِكِ يَوْمِ ٱلدِّينِ", numberInSurah: 3, juz: 1, page: 1 },
    { number: 4, text: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", numberInSurah: 4, juz: 1, page: 1 },
    { number: 5, text: "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ", numberInSurah: 5, juz: 1, page: 1 },
    { number: 6, text: "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ", numberInSurah: 6, juz: 1, page: 1 },
    { number: 7, text: "غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ", numberInSurah: 7, juz: 1, page: 1 }
  ]
};

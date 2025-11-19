export interface Ayah {
  number: number;
  text: string; // The Arabic text
  numberInSurah: number;
  juz: number;
  page: number;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
  ayahs: Ayah[];
}

export enum AppMode {
  READING = 'READING',
  MEMORIZATION = 'MEMORIZATION',
  RECITATION = 'RECITATION'
}

export interface AudioState {
  isPlaying: boolean;
  currentAyahNumber: number | null; // Global ayah number (1-6236)
  surahNumber: number | null;
  ayahNumberInSurah: number | null;
}

// For the Gemini Teacher Helper
export interface TeacherInsight {
  text: string;
  loading: boolean;
  visible: boolean;
}
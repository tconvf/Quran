import { Surah } from '../types';

const BASE_URL = 'https://api.alquran.cloud/v1';

export const fetchSurahList = async (): Promise<Surah[]> => {
  try {
    const response = await fetch(`${BASE_URL}/surah`);
    const data = await response.json();
    if (data.code === 200 && Array.isArray(data.data)) {
      // Return metadata only, ayahs will be fetched on demand
      return data.data.map((s: any) => ({
        number: s.number,
        name: s.name,
        englishName: s.englishName,
        englishNameTranslation: s.englishNameTranslation,
        numberOfAyahs: s.numberOfAyahs,
        revelationType: s.revelationType,
        ayahs: [] 
      }));
    }
    return [];
  } catch (error) {
    console.error("Failed to fetch Surah list", error);
    return [];
  }
};

export const fetchSurahDetails = async (surahNumber: number): Promise<Surah | null> => {
  try {
    // Fetch specific Warsh edition
    const response = await fetch(`${BASE_URL}/surah/${surahNumber}/quran-warsh`);
    const data = await response.json();
    if (data.code === 200) {
      return data.data;
    }
    return null;
  } catch (error) {
    console.error("Failed to fetch Surah details", error);
    return null;
  }
};
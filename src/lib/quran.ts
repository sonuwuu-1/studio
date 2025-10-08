import type { AyahData, FullAyahData } from './types';

const TOTAL_AYAH_COUNT = 6236;
const API_BASE_URL = 'https://api.alquran.cloud/v1/ayah';
const EDITIONS = 'quran-uthmani,en.transliteration,en.asad,ur.jalandhry';

export async function getDailyAyah(): Promise<FullAyahData | null> {
  try {
    const randomAyahNumber = Math.floor(Math.random() * TOTAL_AYAH_COUNT) + 1;
    const response = await fetch(`${API_BASE_URL}/${randomAyahNumber}/editions/${EDITIONS}`, { cache: 'no-store' });

    if (!response.ok) {
      console.error('Failed to fetch Ayah:', response.statusText);
      return null;
    }

    const jsonResponse = await response.json();

    if (jsonResponse.code !== 200 || !jsonResponse.data || jsonResponse.data.length < 4) {
      console.error('Invalid API response:', jsonResponse);
      return null;
    }

    const data = jsonResponse.data as AyahData[];

    const getEditionData = (identifier: string) => data.find(d => d.edition.identifier === identifier)!;

    const arabicData = getEditionData('quran-uthmani');
    const transliterationData = getEditionData('en.transliteration');
    const englishData = getEditionData('en.asad');
    const urduData = getEditionData('ur.jalandhry');

    // Make sure surah data is consistent across all editions
    const surah = arabicData.surah;
    transliterationData.surah = surah;
    englishData.surah = surah;
    urduData.surah = surah;

    return {
      arabic: arabicData,
      transliteration: transliterationData,
      english: englishData,
      urdu: urduData,
    };
  } catch (error) {
    console.error('Error fetching daily Ayah:', error);
    return null;
  }
}

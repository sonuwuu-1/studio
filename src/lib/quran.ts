import type { AyahData, FullAyahData } from './types';

const TOTAL_AYAH_COUNT = 6236;
const API_BASE_URL = 'https://api.alquran.cloud/v1/ayah';
const EDITIONS = 'quran-uthmani,en.transliteration,en.asad,ur.jalandhry';

// Function to get the current date in IST
function getCurrentDateInIST(): Date {
  const now = new Date();
  // IST is UTC+5:30
  const offset = 5.5 * 60 * 60 * 1000;
  const istDate = new Date(now.getTime() + offset);
  return istDate;
}

// Set a fixed start date (epoch) to calculate days from.
// Let's use January 1, 2024, in UTC.
const EPOCH_START = new Date('2024-01-01T00:00:00Z');

function getDaysSinceEpoch(): number {
    const now = getCurrentDateInIST();
    // Reset time part to get the start of the day in IST
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const diffTime = Math.abs(today.getTime() - EPOCH_START.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}


export async function getDailyAyah(): Promise<FullAyahData | null> {
  try {
    const daysSinceEpoch = getDaysSinceEpoch();
    
    // Cycle through all ayahs sequentially. This prevents repetition for over 17 years.
    const ayahNumberForToday = (daysSinceEpoch % TOTAL_AYAH_COUNT) + 1;

    const response = await fetch(`${API_BASE_URL}/${ayahNumberForToday}/editions/${EDITIONS}`, { 
        // Cache for a day, but Next.js fetch with POST body (used by server actions) might bypass it.
        // Server-side generation of this page will cache the result until the next build or revalidation.
        next: { revalidate: 86400 } // Revalidate every 24 hours
    });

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
    if (surah) {
        transliterationData.surah = surah;
        englishData.surah = surah;
        urduData.surah = surah;
    }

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

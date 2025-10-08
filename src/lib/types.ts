export type AyahEdition = {
  identifier: string;
  language: string;
  name: string;
  englishName: string;
  format: string;
  type: string;
  direction: string;
};

export type AyahData = {
  number: number;
  audio: string;
  audioSecondary: string[];
  text: string;
  edition: AyahEdition;
  surah: {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation: string;
    revelationType: string;
    numberOfAyahs: number;
  };
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean;
};

export type FullAyahData = {
  arabic: AyahData;
  english: AyahData;
  urdu: AyahData;
  transliteration: AyahData;
};

export type User = {
  id: string;
  name: string;
  avatar: string;
};

export type Reflection = {
  userId: string;
  text: string;
};

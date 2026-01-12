export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean | { id: number; recommended: boolean; obligatory: boolean };
}

export interface QuranPage {
  number: number;
  ayahs: Ayah[];
}

export interface SurahData {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  ayahs: Ayah[];
}

export interface KhatmaProgress {
  startDate: string;
  pagesPerDay: number;
  completedPages: number[];
  lastUpdated: string;
}

export interface TasbeehCount {
  subhanAllah: number;
  alhamdulillah: number;
  allahuAkbar: number;
  lastUpdated: string;
}

export interface AdhkarItem {
  id: number;
  category: 'morning' | 'evening';
  arabic: string;
  reference: string;
  count: number;
  completed?: boolean;
}

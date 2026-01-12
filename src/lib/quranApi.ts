import type { Surah, SurahData, Ayah } from '@/types/quran';

const BASE_URL = 'https://api.alquran.cloud/v1';

export async function fetchAllSurahs(): Promise<Surah[]> {
  const response = await fetch(`${BASE_URL}/surah`);
  if (!response.ok) {
    throw new Error('فشل في تحميل قائمة السور');
  }
  const data = await response.json();
  return data.data;
}

export async function fetchSurah(surahNumber: number): Promise<SurahData> {
  const response = await fetch(`${BASE_URL}/surah/${surahNumber}`);
  if (!response.ok) {
    throw new Error('فشل في تحميل السورة');
  }
  const data = await response.json();
  return data.data;
}

export async function fetchPage(pageNumber: number): Promise<Ayah[]> {
  const response = await fetch(`${BASE_URL}/page/${pageNumber}/quran-uthmani`);
  if (!response.ok) {
    throw new Error('فشل في تحميل الصفحة');
  }
  const data = await response.json();
  return data.data.ayahs;
}

export async function fetchJuz(juzNumber: number): Promise<Ayah[]> {
  const response = await fetch(`${BASE_URL}/juz/${juzNumber}/quran-uthmani`);
  if (!response.ok) {
    throw new Error('فشل في تحميل الجزء');
  }
  const data = await response.json();
  return data.data.ayahs;
}

// Total pages in the Mushaf
export const TOTAL_PAGES = 604;
export const TOTAL_JUZS = 30;

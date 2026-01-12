import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronLeft, Loader2, AlertCircle, Sun, Moon } from 'lucide-react';
import { fetchPage, TOTAL_PAGES } from '@/lib/quranApi';
import type { Ayah } from '@/types/quran';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { cn } from '@/lib/utils';

export function QuranReader() {
  const [currentPage, setCurrentPage] = useLocalStorage<number>('quran-current-page', 1);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nightMode, setNightMode] = useLocalStorage<boolean>('quran-night-mode', false);

  useEffect(() => {
    loadPage(currentPage);
  }, [currentPage]);

  const loadPage = async (pageNumber: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPage(pageNumber);
      setAyahs(data);
    } catch (err) {
      setError('البيانات غير متاحة حاليًا');
    } finally {
      setLoading(false);
    }
  };

  const goToPage = (page: number) => {
    if (page >= 1 && page <= TOTAL_PAGES) {
      setCurrentPage(page);
    }
  };

  const nextPage = () => goToPage(currentPage + 1);
  const prevPage = () => goToPage(currentPage - 1);

  // Group ayahs by surah
  const groupedAyahs = ayahs.reduce((acc, ayah) => {
    const surahNum = Math.floor(ayah.number / 1000) || 1;
    if (!acc[surahNum]) acc[surahNum] = [];
    acc[surahNum].push(ayah);
    return acc;
  }, {} as Record<number, Ayah[]>);

  return (
    <div className={cn(
      'min-h-[calc(100vh-4rem)] transition-colors duration-300',
      nightMode ? 'bg-charcoal' : 'bg-cream'
    )}>
      {/* Controls */}
      <div className={cn(
        'sticky top-16 z-40 py-4 border-b backdrop-blur-lg transition-colors',
        nightMode 
          ? 'bg-charcoal/90 border-gold/20' 
          : 'bg-cream/90 border-border'
      )}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Navigation */}
            <div className="flex items-center gap-2">
              <button
                onClick={nextPage}
                disabled={currentPage >= TOTAL_PAGES}
                className={cn(
                  'p-2 rounded-lg transition-colors disabled:opacity-30',
                  nightMode 
                    ? 'bg-gold/10 hover:bg-gold/20 text-gold' 
                    : 'bg-primary/10 hover:bg-primary/20 text-primary'
                )}
                aria-label="الصفحة التالية"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={TOTAL_PAGES}
                  value={currentPage}
                  onChange={(e) => goToPage(parseInt(e.target.value) || 1)}
                  className={cn(
                    'w-16 text-center font-cairo font-bold rounded-lg border-2 py-1 focus:outline-none focus:ring-2 transition-colors',
                    nightMode
                      ? 'bg-charcoal border-gold/30 text-gold focus:ring-gold/50'
                      : 'bg-card border-border text-foreground focus:ring-primary/50'
                  )}
                  dir="ltr"
                />
                <span className={cn('font-tajawal', nightMode ? 'text-gold/70' : 'text-muted-foreground')}>
                  / {TOTAL_PAGES}
                </span>
              </div>

              <button
                onClick={prevPage}
                disabled={currentPage <= 1}
                className={cn(
                  'p-2 rounded-lg transition-colors disabled:opacity-30',
                  nightMode 
                    ? 'bg-gold/10 hover:bg-gold/20 text-gold' 
                    : 'bg-primary/10 hover:bg-primary/20 text-primary'
                )}
                aria-label="الصفحة السابقة"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>

            {/* Night Mode Toggle */}
            <button
              onClick={() => setNightMode(!nightMode)}
              className={cn(
                'p-2 rounded-lg transition-colors',
                nightMode 
                  ? 'bg-gold/10 hover:bg-gold/20 text-gold' 
                  : 'bg-primary/10 hover:bg-primary/20 text-primary'
              )}
              aria-label={nightMode ? 'الوضع النهاري' : 'الوضع الليلي'}
            >
              {nightMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Quran Content */}
      <div className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className={cn('w-10 h-10 animate-spin', nightMode ? 'text-gold' : 'text-primary')} />
            <p className={cn('mt-4 font-cairo', nightMode ? 'text-gold/70' : 'text-muted-foreground')}>
              جارٍ تحميل الصفحة...
            </p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20">
            <AlertCircle className={cn('w-12 h-12', nightMode ? 'text-gold/50' : 'text-muted-foreground')} />
            <p className={cn('mt-4 font-cairo text-lg', nightMode ? 'text-gold/70' : 'text-muted-foreground')}>
              {error}
            </p>
            <button
              onClick={() => loadPage(currentPage)}
              className="mt-4 btn-gold"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : (
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
              'max-w-3xl mx-auto rounded-2xl p-8 md:p-12',
              nightMode 
                ? 'bg-charcoal border-2 border-gold/20' 
                : 'bg-card shadow-card border border-border/50'
            )}
          >
            {/* Page Number */}
            <div className="text-center mb-8">
              <span className={cn(
                'page-indicator',
                nightMode ? 'bg-gold/20 text-gold' : ''
              )}>
                {currentPage}
              </span>
            </div>

            {/* Ayahs */}
            <div 
              className={cn(
                'text-2xl md:text-3xl leading-[2.5] text-center font-quran',
                nightMode ? 'text-cream' : 'text-charcoal'
              )}
              dir="rtl"
            >
              {ayahs.map((ayah, index) => (
                <span key={ayah.number} className="inline">
                  <span className="hover:bg-primary/10 rounded px-1 transition-colors cursor-default">
                    {ayah.text}
                  </span>
                  <span className={cn(
                    'inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-cairo mx-1 align-middle',
                    nightMode ? 'bg-gold/20 text-gold' : 'bg-primary/10 text-primary'
                  )}>
                    {ayah.numberInSurah}
                  </span>
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom Navigation for Mobile */}
      <div className={cn(
        'fixed bottom-0 left-0 right-0 p-4 border-t backdrop-blur-lg md:hidden',
        nightMode 
          ? 'bg-charcoal/90 border-gold/20' 
          : 'bg-cream/90 border-border'
      )}>
        <div className="flex items-center justify-between max-w-md mx-auto">
          <button
            onClick={nextPage}
            disabled={currentPage >= TOTAL_PAGES}
            className={cn(
              'flex-1 py-3 rounded-lg font-cairo font-bold transition-colors disabled:opacity-30 mx-1',
              nightMode 
                ? 'bg-gold/10 text-gold' 
                : 'bg-primary/10 text-primary'
            )}
          >
            الصفحة التالية
          </button>
          <button
            onClick={prevPage}
            disabled={currentPage <= 1}
            className={cn(
              'flex-1 py-3 rounded-lg font-cairo font-bold transition-colors disabled:opacity-30 mx-1',
              nightMode 
                ? 'bg-gold/10 text-gold' 
                : 'bg-primary/10 text-primary'
            )}
          >
            الصفحة السابقة
          </button>
        </div>
      </div>
    </div>
  );
}

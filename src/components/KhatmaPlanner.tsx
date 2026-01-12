import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, BookOpen, Check, RotateCcw, Play } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { KhatmaProgress } from '@/types/quran';
import { TOTAL_PAGES } from '@/lib/quranApi';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { format, addDays, differenceInDays, parseISO } from 'date-fns';
import { ar } from 'date-fns/locale';

const initialProgress: KhatmaProgress = {
  startDate: '',
  pagesPerDay: 20,
  completedPages: [],
  lastUpdated: new Date().toISOString(),
};

export function KhatmaPlanner() {
  const [progress, setProgress] = useLocalStorage<KhatmaProgress>('khatma-progress', initialProgress);
  const [pagesPerDay, setPagesPerDay] = useState(progress.pagesPerDay || 20);

  const isStarted = progress.startDate !== '';

  const startKhatma = () => {
    setProgress({
      startDate: new Date().toISOString(),
      pagesPerDay,
      completedPages: [],
      lastUpdated: new Date().toISOString(),
    });
    toast.success('تم بدء الختمة بنجاح');
  };

  const resetKhatma = () => {
    setProgress(initialProgress);
    toast.success('تم إعادة تعيين الختمة');
  };

  const togglePage = (pageNum: number) => {
    const newCompleted = progress.completedPages.includes(pageNum)
      ? progress.completedPages.filter((p) => p !== pageNum)
      : [...progress.completedPages, pageNum];
    
    setProgress({
      ...progress,
      completedPages: newCompleted,
      lastUpdated: new Date().toISOString(),
    });
  };

  const { todaysPages, estimatedEndDate, progressPercent, daysRemaining } = useMemo(() => {
    if (!isStarted) {
      return {
        todaysPages: [] as number[],
        estimatedEndDate: null,
        progressPercent: 0,
        daysRemaining: Math.ceil(TOTAL_PAGES / pagesPerDay),
      };
    }

    const startDate = parseISO(progress.startDate);
    const daysSinceStart = differenceInDays(new Date(), startDate);
    const startPage = Math.min(daysSinceStart * progress.pagesPerDay + 1, TOTAL_PAGES);
    const endPage = Math.min(startPage + progress.pagesPerDay - 1, TOTAL_PAGES);
    
    const todaysPages: number[] = [];
    for (let i = startPage; i <= endPage; i++) {
      todaysPages.push(i);
    }

    const totalDays = Math.ceil(TOTAL_PAGES / progress.pagesPerDay);
    const estimatedEndDate = addDays(startDate, totalDays);
    const progressPercent = (progress.completedPages.length / TOTAL_PAGES) * 100;
    const daysRemaining = Math.ceil((TOTAL_PAGES - progress.completedPages.length) / progress.pagesPerDay);

    return { todaysPages, estimatedEndDate, progressPercent, daysRemaining };
  }, [progress, pagesPerDay, isStarted]);

  if (!isStarted) {
    return (
      <section className="min-h-[calc(100vh-4rem)] py-12 bg-gradient-to-b from-background to-sand/30">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-3xl font-cairo font-bold text-foreground mb-2">خطة ختم القرآن</h1>
              <p className="text-muted-foreground">خطط لختمتك وتابع تقدمك</p>
            </div>

            {/* Setup Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-gold p-8"
            >
              <div className="mb-6">
                <label className="block font-cairo font-bold text-foreground mb-2">
                  عدد الصفحات يوميًا
                </label>
                <input
                  type="number"
                  min={1}
                  max={TOTAL_PAGES}
                  value={pagesPerDay}
                  onChange={(e) => setPagesPerDay(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-4 py-3 rounded-lg border-2 border-border bg-card font-cairo text-xl text-center focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                />
              </div>

              <div className="mb-6 p-4 bg-muted/50 rounded-lg text-center">
                <p className="text-muted-foreground font-tajawal">مدة الختمة المتوقعة</p>
                <p className="text-2xl font-cairo font-bold text-primary mt-1">
                  {Math.ceil(TOTAL_PAGES / pagesPerDay)} يوم
                </p>
              </div>

              <button onClick={startKhatma} className="w-full btn-gold flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                ابدأ الختمة
              </button>
            </motion.div>

            {/* Info */}
            <p className="text-center text-sm text-muted-foreground mt-8">
              ⚠️ يتم حفظ التقدم محليًا على جهازك فقط
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[calc(100vh-4rem)] py-8 bg-gradient-to-b from-background to-sand/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-cairo font-bold text-foreground mb-2">ختمة القرآن</h1>
            <p className="text-muted-foreground">
              بدأت في {format(parseISO(progress.startDate), 'dd MMMM yyyy', { locale: ar })}
            </p>
          </div>

          {/* Progress Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-gold p-6 mb-8"
          >
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <p className="text-muted-foreground text-sm font-tajawal">الصفحات المنجزة</p>
                <p className="text-2xl font-cairo font-bold text-primary">{progress.completedPages.length}</p>
              </div>
              <div className="text-center">
                <p className="text-muted-foreground text-sm font-tajawal">المتبقي</p>
                <p className="text-2xl font-cairo font-bold text-foreground">{TOTAL_PAGES - progress.completedPages.length}</p>
              </div>
              <div className="text-center">
                <p className="text-muted-foreground text-sm font-tajawal">الأيام المتبقية</p>
                <p className="text-2xl font-cairo font-bold text-foreground">{daysRemaining}</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-cairo text-sm text-muted-foreground">التقدم</span>
                <span className="font-cairo font-bold text-primary">{progressPercent.toFixed(1)}%</span>
              </div>
              <div className="h-3 bg-sand rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {estimatedEndDate && (
              <p className="text-center text-sm text-muted-foreground">
                تاريخ الانتهاء المتوقع: {format(estimatedEndDate, 'dd MMMM yyyy', { locale: ar })}
              </p>
            )}
          </motion.div>

          {/* Today's Reading */}
          <div className="mb-8">
            <h2 className="section-heading mb-6">قراءة اليوم</h2>
            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
              {todaysPages.map((pageNum) => {
                const isCompleted = progress.completedPages.includes(pageNum);
                return (
                  <motion.button
                    key={pageNum}
                    onClick={() => togglePage(pageNum)}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                      'aspect-square rounded-lg flex flex-col items-center justify-center gap-1 font-cairo transition-all border-2',
                      isCompleted
                        ? 'bg-success/10 border-success text-success'
                        : 'bg-card border-border hover:border-primary/50'
                    )}
                  >
                    {isCompleted ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <BookOpen className="w-5 h-5 text-muted-foreground" />
                    )}
                    <span className="font-bold">{pageNum}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Reset Button */}
          <div className="text-center">
            <button
              onClick={resetKhatma}
              className="inline-flex items-center gap-2 px-6 py-3 bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-lg font-cairo font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              إعادة تعيين الختمة
            </button>
          </div>

          {/* Info */}
          <p className="text-center text-sm text-muted-foreground mt-8">
            ⚠️ يتم حفظ التقدم محليًا على جهازك فقط - لا يوجد تتبع سحابي
          </p>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { TasbeehCount } from '@/types/quran';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const tasbeehItems = [
  { key: 'subhanAllah', arabic: 'سُبْحَانَ اللَّه', color: 'primary' },
  { key: 'alhamdulillah', arabic: 'الْحَمْدُ لِلَّه', color: 'success' },
  { key: 'allahuAkbar', arabic: 'اللَّهُ أَكْبَر', color: 'accent' },
] as const;

const initialCounts: TasbeehCount = {
  subhanAllah: 0,
  alhamdulillah: 0,
  allahuAkbar: 0,
  lastUpdated: new Date().toISOString(),
};

export function TasbeehCounter() {
  const [counts, setCounts] = useLocalStorage<TasbeehCount>('tasbeeh-counts', initialCounts);
  const [activeButton, setActiveButton] = useState<string | null>(null);

  const incrementCount = (key: keyof Omit<TasbeehCount, 'lastUpdated'>) => {
    setActiveButton(key);
    setCounts({
      ...counts,
      [key]: counts[key] + 1,
      lastUpdated: new Date().toISOString(),
    });
    setTimeout(() => setActiveButton(null), 150);
  };

  const resetCounts = () => {
    setCounts(initialCounts);
    toast.success('تم إعادة التعيين');
  };

  const totalCount = counts.subhanAllah + counts.alhamdulillah + counts.allahuAkbar;

  return (
    <section className="min-h-[calc(100vh-4rem)] py-12 bg-gradient-to-b from-background to-sand/30 islamic-pattern">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-cairo font-bold text-foreground mb-2">التسبيح</h1>
          <p className="text-muted-foreground">سبّح واذكر الله</p>
        </div>

        {/* Total Counter */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-xs mx-auto mb-12"
        >
          <div className="card-gold p-8 text-center">
            <p className="text-muted-foreground font-cairo mb-2">المجموع</p>
            <p className="text-6xl font-cairo font-bold text-primary">{totalCount}</p>
          </div>
        </motion.div>

        {/* Tasbeeh Buttons */}
        <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {tasbeehItems.map((item, index) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="text-center"
            >
              <button
                onClick={() => incrementCount(item.key)}
                className={cn(
                  'w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center transition-all duration-150 border-4',
                  item.color === 'primary' && 'bg-primary/10 border-primary/30 hover:bg-primary/20 hover:border-primary/50',
                  item.color === 'success' && 'bg-success/10 border-success/30 hover:bg-success/20 hover:border-success/50',
                  item.color === 'accent' && 'bg-accent/10 border-accent/30 hover:bg-accent/20 hover:border-accent/50',
                  activeButton === item.key && 'scale-95'
                )}
              >
                <span className={cn(
                  'text-4xl font-cairo font-bold',
                  item.color === 'primary' && 'text-primary',
                  item.color === 'success' && 'text-success',
                  item.color === 'accent' && 'text-accent',
                )}>
                  {counts[item.key]}
                </span>
              </button>
              <p className="text-xl font-quran text-foreground">{item.arabic}</p>
            </motion.div>
          ))}
        </div>

        {/* Reset Button */}
        <div className="text-center">
          <button
            onClick={resetCounts}
            className="inline-flex items-center gap-2 px-6 py-3 bg-sand hover:bg-sand-dark rounded-lg font-cairo font-medium transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            إعادة التعيين
          </button>
        </div>

        {/* Info */}
        <p className="text-center text-sm text-muted-foreground mt-12 max-w-md mx-auto">
          ⚠️ يتم حفظ التسبيحات محليًا على جهازك فقط - لا يوجد تتبع أو إحصائيات مشتركة
        </p>
      </div>
    </section>
  );
}

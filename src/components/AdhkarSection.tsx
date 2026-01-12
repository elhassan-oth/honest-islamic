import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Check, Copy, RotateCcw } from 'lucide-react';
import { morningAdhkar, eveningAdhkar } from '@/data/adhkar';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { AdhkarItem } from '@/types/quran';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

type AdhkarCategory = 'morning' | 'evening';

export function AdhkarSection() {
  const [category, setCategory] = useState<AdhkarCategory>('morning');
  const [completedMorning, setCompletedMorning] = useLocalStorage<number[]>('adhkar-completed-morning', []);
  const [completedEvening, setCompletedEvening] = useLocalStorage<number[]>('adhkar-completed-evening', []);

  const adhkarList = category === 'morning' ? morningAdhkar : eveningAdhkar;
  const completed = category === 'morning' ? completedMorning : completedEvening;
  const setCompleted = category === 'morning' ? setCompletedMorning : setCompletedEvening;

  const toggleCompleted = (id: number) => {
    if (completed.includes(id)) {
      setCompleted(completed.filter((c) => c !== id));
    } else {
      setCompleted([...completed, id]);
    }
  };

  const copyAdhkar = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('تم النسخ');
    } catch (err) {
      toast.error('فشل النسخ');
    }
  };

  const resetProgress = () => {
    setCompleted([]);
    toast.success('تم إعادة التعيين');
  };

  const completedCount = completed.length;
  const totalCount = adhkarList.length;
  const progressPercent = (completedCount / totalCount) * 100;

  return (
    <section className="min-h-[calc(100vh-4rem)] py-8 bg-gradient-to-b from-background to-sand/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-cairo font-bold text-foreground mb-2">الأذكار اليومية</h1>
          <p className="text-muted-foreground">من حصن المسلم</p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setCategory('morning')}
            className={cn(
              'flex items-center gap-2 px-6 py-3 rounded-full font-cairo font-bold transition-all',
              category === 'morning'
                ? 'bg-primary text-primary-foreground shadow-gold'
                : 'bg-card text-foreground hover:bg-sand'
            )}
          >
            <Sun className="w-5 h-5" />
            أذكار الصباح
          </button>
          <button
            onClick={() => setCategory('evening')}
            className={cn(
              'flex items-center gap-2 px-6 py-3 rounded-full font-cairo font-bold transition-all',
              category === 'evening'
                ? 'bg-primary text-primary-foreground shadow-gold'
                : 'bg-card text-foreground hover:bg-sand'
            )}
          >
            <Moon className="w-5 h-5" />
            أذكار المساء
          </button>
        </div>

        {/* Progress */}
        <div className="max-w-md mx-auto mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="font-cairo text-muted-foreground">التقدم</span>
            <div className="flex items-center gap-2">
              <span className="font-cairo font-bold text-primary">
                {completedCount} / {totalCount}
              </span>
              {completedCount > 0 && (
                <button
                  onClick={resetProgress}
                  className="p-1 hover:bg-sand rounded transition-colors"
                  aria-label="إعادة التعيين"
                >
                  <RotateCcw className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
            </div>
          </div>
          <div className="h-2 bg-sand rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Adhkar Cards */}
        <div className="max-w-2xl mx-auto space-y-4">
          {adhkarList.map((item, index) => (
            <AdhkarCard
              key={item.id}
              item={item}
              index={index}
              isCompleted={completed.includes(item.id)}
              onToggle={() => toggleCompleted(item.id)}
              onCopy={() => copyAdhkar(item.arabic)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface AdhkarCardProps {
  item: AdhkarItem;
  index: number;
  isCompleted: boolean;
  onToggle: () => void;
  onCopy: () => void;
}

function AdhkarCard({ item, index, isCompleted, onToggle, onCopy }: AdhkarCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={cn(
        'adhkar-card',
        isCompleted && 'bg-success/5 border-success/30'
      )}
    >
      {/* Arabic Text */}
      <p className="text-xl md:text-2xl leading-[2] font-quran text-foreground mb-4">
        {item.arabic}
      </p>

      {/* Reference & Count */}
      <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
        <span className="font-tajawal">{item.reference}</span>
        {item.count > 1 && (
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-cairo font-bold">
            {item.count} مرات
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggle}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-cairo font-medium transition-all',
            isCompleted
              ? 'bg-success text-primary-foreground'
              : 'bg-sand hover:bg-sand-dark text-foreground'
          )}
        >
          <Check className="w-4 h-4" />
          {isCompleted ? 'تم' : 'تم القراءة'}
        </button>
        <button
          onClick={onCopy}
          className="p-2 bg-sand hover:bg-sand-dark rounded-lg transition-colors"
          aria-label="نسخ"
        >
          <Copy className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>
    </motion.div>
  );
}

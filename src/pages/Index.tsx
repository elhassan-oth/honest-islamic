import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Heart, Moon, Hand, Calendar, ArrowLeft, Star } from 'lucide-react';
import { DonationSection } from '@/components/DonationSection';

const features = [
  {
    icon: BookOpen,
    title: 'القرآن الكريم',
    description: 'قراءة المصحف صفحة بصفحة مع واجهة جميلة',
    path: '/quran',
    color: 'primary',
  },
  {
    icon: Moon,
    title: 'الأذكار اليومية',
    description: 'أذكار الصباح والمساء من حصن المسلم',
    path: '/adhkar',
    color: 'accent',
  },
  {
    icon: Hand,
    title: 'التسبيح',
    description: 'عداد تسبيح بسيط وفعال',
    path: '/tasbeeh',
    color: 'success',
  },
  {
    icon: Calendar,
    title: 'ختمة القرآن',
    description: 'خطط لختمتك وتابع تقدمك يوميًا',
    path: '/khatma',
    color: 'gold',
  },
];

export default function Index() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 islamic-pattern opacity-50" />
        
        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-60 h-60 bg-gold-light/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            {/* Bismillah */}
            <div className="mb-8">
              <span className="text-4xl md:text-5xl font-quran text-primary">
                بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl md:text-6xl font-cairo font-bold text-foreground mb-6">
              نور <span className="text-gold-gradient">الإيمان</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
              منصة إسلامية شاملة للقرآن الكريم والأذكار والتسبيح
              <br />
              مفتوحة المصدر • صادقة • بدون إعلانات
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/quran" className="btn-gold inline-flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                ابدأ القراءة
              </Link>
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-cairo font-semibold bg-card border-2 border-primary/30 text-foreground hover:border-primary/50 transition-all"
              >
                <Heart className="w-5 h-5 text-primary" />
                ساهم معنا
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-sand/30">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-heading justify-center mb-12"
          >
            <Star className="w-5 h-5 text-primary" />
            الخدمات
            <Star className="w-5 h-5 text-primary" />
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.path}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link to={feature.path} className="block h-full">
                    <div className="card-elevated h-full p-6 hover:border-primary/30 transition-all group">
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-cairo font-bold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">
                        {feature.description}
                      </p>
                      <span className="inline-flex items-center gap-1 text-primary font-cairo font-medium text-sm group-hover:gap-2 transition-all">
                        افتح
                        <ArrowLeft className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <DonationSection />


      {/* Footer */}
      <footer className="py-8 border-t border-border bg-sand/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground font-tajawal">
            صُنع بـ ❤️ لخدمة الأمة الإسلامية
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            مفتوح المصدر • {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}

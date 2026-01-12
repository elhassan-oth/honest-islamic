import { DonationSection } from '@/components/DonationSection';
import { motion } from 'framer-motion';

export default function DonatePage() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <DonationSection />
      
      {/* Additional Info */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="py-12 bg-background"
      >
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <h2 className="text-2xl font-cairo font-bold text-foreground mb-6">
            لماذا نتبرع؟
          </h2>
          <div className="space-y-4 text-muted-foreground">
            <p className="text-lg leading-relaxed">
              قال رسول الله ﷺ: "مَنْ فَطَّرَ صَائِمًا كَانَ لَهُ مِثْلُ أَجْرِهِ، غَيْرَ أَنَّهُ لَا يَنْقُصُ مِنْ أَجْرِ الصَّائِمِ شَيْئًا"
            </p>
            <p className="text-sm text-muted-foreground">
              رواه الترمذي وصححه الألباني
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

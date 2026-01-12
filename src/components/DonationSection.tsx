import { motion } from 'framer-motion';
import { Heart, Phone, MessageCircle, Instagram, Facebook, User } from 'lucide-react';

const organizerImage = '/مصمم_المبادرة.jpg';
const whatsappNumber = '01028535623';
const whatsappMessage = encodeURIComponent('السلام عليكم، أود المساهمة في حملة إفطار صائم لرمضان.. كيف يمكنني المساعدة؟');

export function DonationSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-background to-sand/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-cairo font-bold text-foreground mb-3">
              ساهم في الخير
            </h2>
            <p className="text-muted-foreground">
              تبرعك يصل مباشرة للمحتاجين - بدون وسطاء
            </p>
          </div>

          {/* Donation Cards */}
          <div className="space-y-4">
            {/* Vodafone Cash */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="card-gold p-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-destructive" />
                </div>
                <div className="flex-1">
                  <h3 className="font-cairo font-bold text-lg text-foreground">فودافون كاش</h3>
                  <p className="text-2xl font-cairo font-bold text-primary mt-1 tracking-wider" dir="ltr">
                    01028535623
                  </p>
                </div>
              </div>
            </motion.div>

            {/* WhatsApp */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <a
                href={`https://wa.me/2${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="card-gold p-6 flex items-center gap-4 hover:border-success/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 group-hover:bg-success/20 transition-colors">
                  <MessageCircle className="w-6 h-6 text-success" />
                </div>
                <div className="flex-1">
                  <h3 className="font-cairo font-bold text-lg text-foreground">تواصل عبر واتساب</h3>
                  <p className="text-muted-foreground text-sm mt-1">
                    اضغط للتواصل المباشر
                  </p>
                </div>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex gap-4"
            >
              <a
                href="https://www.instagram.com/ma_saaad?igsh=MTZvMzQzOW5rODJpdA=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 card-elevated p-4 flex items-center justify-center gap-3 hover:border-primary/30 transition-all group"
              >
                <Instagram className="w-5 h-5 text-primary" />
                <span className="font-cairo font-medium">انستجرام</span>
              </a>
              <a
                href="https://www.facebook.com/mahmoud.saad.248647"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 card-elevated p-4 flex items-center justify-center gap-3 hover:border-primary/30 transition-all group"
              >
                <Facebook className="w-5 h-5 text-primary" />
                <span className="font-cairo font-medium">فيسبوك</span>
              </a>
            </motion.div>
          </div>

          {/* Organizer Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="mt-10 text-center"
          >
            <div className="inline-block">
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-primary/20 mx-auto mb-3 shadow-gold">
                <img
                  src={organizerImage}
                  alt="منسق المبادرة"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = '<div class="w-full h-full bg-primary/10 flex items-center justify-center"><span class="text-2xl">👤</span></div>';
                  }}
                />
              </div>
              <p className="font-cairo font-medium text-muted-foreground flex items-center justify-center gap-2">
                <User className="w-4 h-4" />
                منسق المبادرة
              </p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { HiUser, HiClipboardList, HiAdjustments, HiPaperAirplane } from 'react-icons/hi';
import './HowItWorks.css';

const steps = [
  {
    num: '01',
    icon: <HiUser size={28} />,
    title: 'أدخل بياناتك',
    description: 'قم بتعبئة نموذج بسيط يوضح دخلك الشهري والتزاماتك المالية الحالية لنقوم بتحليل أهليتك.',
  },
  {
    num: '02',
    icon: <HiClipboardList size={28} />,
    title: 'قارن العروض',
    description: 'محركنا الذكي سيعرض لك مجموعة واسعة من عروض التمويل من مختلف الجهات المالية المعتمدة.',
  },
  {
    num: '03',
    icon: <HiAdjustments size={28} />,
    title: 'اختر الأنسب',
    description: 'نقدم لك توصيات ذكية بناءً على أقل نسبة مرابحة وأفضل شروط تتناسب مع ملفك الائتماني.',
  },
  {
    num: '04',
    icon: <HiPaperAirplane size={28} />,
    title: 'قدّم طلبك',
    description: 'بضغطة زر واحدة، يمكنك إرسال طلبك مباشرة للجهة الممولة دون الحاجة لزيارة الفروع.',
  },
];

const HowItWorks = () => {
  return (
    <section className="how-it-works section" id="how-it-works">
      <div className="how-it-works__container container">
        <motion.div
          className="how-it-works__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">
            <span>+ خطوات بسيطة</span>
          </div>
          <h2 className="section-title">كيف تعمل المنصة؟</h2>
          <p className="section-subtitle" style={{ margin: '0 auto', textAlign: 'center' }}>
            أربع خطوات بسيطة تفصلك عن الحصول على أفضل عرض تمويل مناسب لك
          </p>
        </motion.div>

        <div className="how-it-works__steps">
          {/* Animated Squiggly Line Threading behind cards */}
          <svg className="how-it-works__squiggle hidden lg:block" preserveAspectRatio="none" viewBox="0 0 1000 100">
            <path d="M -50,50 Q 80,-20 220,50 T 480,50 T 750,50 T 1050,50" />
          </svg>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="how-it-works__step"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="how-it-works__step-num">{step.num}</div>
              <div className="how-it-works__step-icon-wrap">
                {step.icon}
              </div>
              <h3 className="how-it-works__step-title">{step.title}</h3>
              <p className="how-it-works__step-desc">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

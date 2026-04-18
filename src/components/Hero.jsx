import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero__landing">
        <div className="hero__title-container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.2, ease: [0.165, 0.84, 0.44, 1] }}
            className="hero__title-wrapper"
          >
            <h1 className="ts-hero-heading hero__title">
              اكتشف<br />
              ما هو ممكن.
            </h1>
            
            <div className="hero__cta">
              <a href="#features" className="ts-btn ts-btn--fill">
                ابحث عن تمويلك
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="hero__bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.8 }}
        >
          <div className="hero__bottom-col">
            <h3 className="hero__desc-title">أهدافك المادية: حقيقة</h3>
            <p className="hero__desc">
              نحن نتخصص في ربطك بأفضل العروض التمويلية في المملكة براحة وشفافية. التزامنا بالتميز يقودنا لتقديم توصيات ذكية تفهم احتياجاتك.
            </p>
          </div>
          <div className="hero__bottom-col hero__bottom-col--right">
            <h2 className="hero__subtitle">
              منصة تمويل متكاملة للاستشارات والتوصيات الذكية.
            </h2>
            <div className="hero__copyright">ميسر ©2026</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

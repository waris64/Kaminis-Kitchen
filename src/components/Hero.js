'use client';
import styles from './Hero.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section id="accueil" className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.content}`}>
        <div className="animate-fadeInUp">
          <p className={styles.subtitle}>{t('hero', 'welcome')}</p>
          <h1 className={styles.title}>Le Bardo</h1>
          <p className={styles.description}>
            {t('hero', 'description')}
          </p>
          <div className={styles.buttons}>
            <a href="#reservation" className="btn btn-primary">{t(null, 'bookTable')}</a>
            <a href="#menu" className="btn btn-outline">{t('hero', 'discover')}</a>
          </div>
        </div>
      </div>
      <div className={styles.scrollIndicator}>
        <a href="#about" aria-label="Scroll down">
          <div className={styles.mouse}>
            <div className={styles.wheel}></div>
          </div>
        </a>
      </div>
    </section>
  );
}

'use client';
import styles from './About.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="section">
      <div className="container">
        <div className={styles.grid}>
          <div className={`${styles.content} animate-fadeInUp`}>
            <div className="section-header" style={{ textAlign: 'left' }}>
              <div className="arabic-title">{t('about', 'titleAr')}</div>
              <h2>{t('about', 'title')}</h2>
              <div className="section-divider" style={{ margin: '16px 0' }}></div>
            </div>
            
            <p className={styles.text}>
              {t('about', 'para1')}
            </p>
            <p className={styles.text}>
              {t('about', 'para2')}
            </p>
            
            <ul className={styles.features}>
              <li>
                <span className={styles.icon}>🌿</span>
                <div>
                  <strong>{t('about', 'feature1Title')}</strong>
                  <p>{t('about', 'feature1Desc')}</p>
                </div>
              </li>
              <li>
                <span className={styles.icon}>👨‍🍳</span>
                <div>
                  <strong>{t('about', 'feature2Title')}</strong>
                  <p>{t('about', 'feature2Desc')}</p>
                </div>
              </li>
              <li>
                <span className={styles.icon}>🍷</span>
                <div>
                  <strong>{t('about', 'feature3Title')}</strong>
                  <p>{t('about', 'feature3Desc')}</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className={styles.imageGrid}>
            <div className={`${styles.imageWrapper} ${styles.image1}`}>
              <img src="/about-1.jpg" alt="Chef preparing dish" />
            </div>
            <div className={`${styles.imageWrapper} ${styles.image2}`}>
              <img src="/about-2.jpg" alt="Restaurant interior" />
            </div>
            <div className={`${styles.imageWrapper} ${styles.image3}`}>
              <img src="/about-3.jpg" alt="Traditional spices" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

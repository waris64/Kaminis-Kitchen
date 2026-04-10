'use client';
import styles from './Footer.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>🍽️</span>
              <div className={styles.logoText}>
                <span className={styles.logoFr}>Le Bardo</span>
                <span className={styles.logoAr}>مطعم الباردو</span>
              </div>
            </div>
            <p className={styles.description}>
              {t('footer', 'desc')}
            </p>
            <div className={styles.socials}>
              <a href="#" aria-label="Facebook" className={styles.socialIcon}>fb</a>
              <a href="#" aria-label="Instagram" className={styles.socialIcon}>ig</a>
              <a href="#" aria-label="TripAdvisor" className={styles.socialIcon}>ta</a>
            </div>
          </div>

          <div className={styles.links}>
            <h3>{t('footer', 'quickLinks')}</h3>
            <ul>
              <li><a href="#about">{t('about', 'title')}</a></li>
              <li><a href="#menu">{t('nav', 'menu')}</a></li>
              <li><a href="#galerie">{t('nav', 'gallery')}</a></li>
              <li><a href="#reservation">{t('nav', 'reserve')}</a></li>
            </ul>
          </div>
          
          <div className={styles.newsletter}>
            <h3>{t('footer', 'newsletter')}</h3>
            <p>{t('footer', 'newsletterText')}</p>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder={t('footer', 'emailPlace')} className={styles.input} />
              <button type="submit" className={`btn btn-primary ${styles.btn}`}>{t('footer', 'subscribe')}</button>
            </form>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {currentYear} {t('footer', 'rights')}</p>
          <div className={styles.legal}>
            <a href="#">{t('footer', 'legal1')}</a>
            <a href="#">{t('footer', 'legal2')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

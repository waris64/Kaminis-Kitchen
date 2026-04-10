'use client';
import styles from './Contact.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className={`section ${styles.contactSection}`}>
      <div className="container">
        <div className="section-header">
          <div className="arabic-title">{t('contact', 'titleAr')}</div>
          <h2>{t('contact', 'title')}</h2>
          <div className="section-divider"></div>
        </div>

        <div className={styles.grid}>
          <div className={styles.infoCards}>
            <div className={styles.card}>
              <div className={styles.icon}>📍</div>
              <h3>{t('contact', 'address')}</h3>
              <p>{t('contact', 'address1')}</p>
              <p>{t('contact', 'address2')}</p>
            </div>
            
            <div className={styles.card}>
              <div className={styles.icon}>📞</div>
              <h3>{t('contact', 'phone')}</h3>
              <p>{t('contact', 'phone1')}</p>
              <p>{t('contact', 'phone2')}</p>
            </div>
            
            <div className={styles.card}>
              <div className={styles.icon}>✉️</div>
              <h3>{t('contact', 'email')}</h3>
              <p>contact@lebardo-alger.dz</p>
              <p>reservation@lebardo-alger.dz</p>
            </div>
            
            <div className={styles.card}>
              <div className={styles.icon}>🕒</div>
              <h3>{t('contact', 'hours')}</h3>
              <p>{t('contact', 'hours1')}</p>
              <p>{t('contact', 'hours2')}</p>
            </div>
          </div>
          
          <div className={styles.mapContainer}>
            <div className={`glass-card ${styles.mapWrapper}`}>
              {/* Google Maps Embed iframe mapping to Algiers */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102315.69485121287!2d2.973954316406251!3d36.741006579999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fad67ee261e47%3A0xc319114dbe151528!2sAlger%20Centre!5e0!3m2!1sfr!2sdz!4v1700000000000!5m2!1sfr!2sdz" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Carte de localisation du restaurant"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

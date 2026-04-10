'use client';
import styles from './Gallery.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function Gallery() {
  const { t } = useLanguage();
  const images = [
    { id: 1, src: '/gallery-1.jpg', alt: 'Intérieur du restaurant', span: 'col-span-2 row-span-2' },
    { id: 2, src: '/gallery-2.jpg', alt: 'Plat traditionnel', span: 'col-span-1 row-span-1' },
    { id: 3, src: '/gallery-3.jpg', alt: 'Ingrédients frais', span: 'col-span-1 row-span-1' },
    { id: 4, src: '/gallery-4.jpg', alt: 'Cocktails signature', span: 'col-span-1 row-span-2' },
    { id: 5, src: '/gallery-5.jpg', alt: 'Détails décoration', span: 'col-span-1 row-span-1' },
    { id: 6, src: '/gallery-6.jpg', alt: 'Desserts', span: 'col-span-1 row-span-1' },
  ];

  return (
    <section id="galerie" className="section">
      <div className="container">
        <div className="section-header">
          <div className="arabic-title">{t('gallery', 'titleAr')}</div>
          <h2>{t('gallery', 'title')}</h2>
          <div className="section-divider"></div>
        </div>

        <div className={styles.galleryGrid}>
          {images.map((img) => (
            <div 
              key={img.id} 
              className={`${styles.galleryItem} ${styles[img.span.replace(/\s/g, '-')] || ''}`}
            >
              <div className={styles.imageOverlay}>
                <span className={styles.zoomIcon}>🔍</span>
              </div>
              <img src={img.src} alt={img.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

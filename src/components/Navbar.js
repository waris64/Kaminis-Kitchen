'use client';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import { useLanguage } from '@/context/LanguageContext';



export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { lang, toggleLanguage, t } = useLanguage();

  const navLinks = [
    { href: '#accueil', label: t('nav', 'home'), labelAr: 'الرئيسية' },
    { href: '#menu', label: t('nav', 'menu'), labelAr: 'القائمة' },
    { href: '#galerie', label: t('nav', 'gallery'), labelAr: 'معرض' },
    { href: '#reservation', label: t('nav', 'reserve'), labelAr: 'حجز' },
    { href: '#commander', label: t('nav', 'order'), labelAr: 'طلب' },
    { href: '#contact', label: t('nav', 'contact'), labelAr: 'اتصل' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <a href="#accueil" className={styles.logo}>
          <span className={styles.logoIcon}>🍽️</span>
          <div className={styles.logoText}>
            <span className={styles.logoFr}>Le Bardo</span>
            <span className={styles.logoAr}>مطعم الباردو</span>
          </div>
        </a>
        <div className={`${styles.links} ${isOpen ? styles.open : ''}`}>
          {navLinks.map(link => (
            <a key={link.href} href={link.href} className={styles.link} onClick={() => setIsOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#reservation" className={`btn btn-primary ${styles.ctaBtn}`} onClick={() => setIsOpen(false)}>
            {t(null, 'bookTable')}
          </a>
          <button className={styles.langToggle} onClick={toggleLanguage} aria-label="Toggle language">
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
        </div>
        <button className={`${styles.hamburger} ${isOpen ? styles.active : ''}`} onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

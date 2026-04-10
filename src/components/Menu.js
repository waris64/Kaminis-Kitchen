'use client';
import { useState } from 'react';
import styles from './Menu.module.css';
import { useLanguage } from '@/context/LanguageContext';

const menuData = {
  entrees: [
    { id: 1, name: 'Salade Méchouia', nameAr: 'سلطة مشوية', desc: 'Poivrons grillés, tomates, ail, huile d\'olive extra vierge', price: '1200 DA' },
    { id: 2, name: 'Bourek à la Viande', nameAr: 'بوراك باللحم', desc: 'Feuilles de brick croustillantes, viande hachée épicée, œuf', price: '900 DA' },
    { id: 3, name: 'Chorba Frik', nameAr: 'شربة فريك', desc: 'Soupe traditionnelle au blé vert concassé, agneau, coriandre', price: '1100 DA' },
  ],
  plats: [
    { id: 4, name: 'Couscous Royal', nameAr: 'كسكس ملكي', desc: 'Semoule fine, agneau, poulet, merguez, légumes de saison', price: '3800 DA' },
    { id: 5, name: 'Tagine Zitoune', nameAr: 'طاجين زيتون', desc: 'Poulet rôti, olives vertes, champignons, sauce au safran', price: '2900 DA' },
    { id: 6, name: 'Poisson du Jour Grillé', nameAr: 'سمك اليوم مشوي', desc: 'Pêche locale, marinade au cumin et citron, légumes croquants', price: '4200 DA' },
    { id: 7, name: 'Méthouem', nameAr: 'مثوم', desc: 'Boulettes de viande hachée, amandes, riche sauce à l\'ail', price: '3200 DA' },
  ],
  desserts: [
    { id: 8, name: 'Assortiment Pâtisseries Orientales', nameAr: 'حلويات شرقية', desc: 'Baklawa, Makrout, Dziriette, servis avec un thé à la menthe', price: '1500 DA' },
    { id: 9, name: 'Mousse aux Dattes', nameAr: 'موس التمر', desc: 'Dattes Deglet Nour, crème légère, éclats de noix', price: '1200 DA' },
  ]
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState('plats');
  const { t } = useLanguage();

  const tabs = [
    { id: 'entrees', label: t('menu', 'entrees'), labelAr: 'مقبلات' },
    { id: 'plats', label: t('menu', 'plats'), labelAr: 'أطباق رئيسية' },
    { id: 'desserts', label: t('menu', 'desserts'), labelAr: 'حلويات' },
  ];

  return (
    <section id="menu" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header">
          <div className="arabic-title">{t('menu', 'titleAr')}</div>
          <h2>{t('menu', 'title')}</h2>
          <div className="section-divider"></div>
          <p>{t('menu', 'subtitle')}</p>
        </div>

        <div className={styles.tabsMenu}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tabBtn} ${activeTab === tab.id ? styles.active : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className={styles.tabFr}>{tab.label}</span>
              <span className={styles.tabAr}>{tab.labelAr}</span>
            </button>
          ))}
        </div>

        <div className={`${styles.menuGrid} animate-fadeIn`}>
          {menuData[activeTab].map((item) => (
            <div key={item.id} className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <div>
                  <h3 className={styles.itemName}>{t('menuItems', `item${item.id}`).name}</h3>
                  <span className={styles.itemNameAr}>{item.nameAr}</span>
                </div>
                <div className={styles.priceLine}></div>
                <div className={styles.itemPrice}>{item.price}</div>
              </div>
              <p className={styles.itemDesc}>{t('menuItems', `item${item.id}`).desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.menuCta}>
          <a href="#commander" className="btn btn-outline" style={{ marginTop: '40px' }}>
            {t('menu', 'download')}
          </a>
        </div>
      </div>
    </section>
  );
}

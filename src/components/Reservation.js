'use client';
import { useState } from 'react';
import styles from './Reservation.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function Reservation() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    notes: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', date: '', time: '', guests: '2', notes: '' });
    }, 4000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="reservation" className={`section ${styles.reservationSection}`}>
      <div className={styles.overlay}></div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className={styles.wrapper}>
          <div className={styles.infoBox}>
            <div className="arabic-title" style={{ textAlign: 'left', marginBottom: '10px' }}>{t('reservation', 'titleAr')}</div>
            <h2 className={styles.infoTitle}>{t('reservation', 'title')}</h2>
            <p className={styles.infoText}>
              {t('reservation', 'info')}
            </p>
            
            <div className={styles.hours}>
              <div className={styles.hoursItem}>
                <strong>{t('reservation', 'lunch')}</strong>
                <span>12:00 - 15:30</span>
              </div>
              <div className={styles.hoursItem}>
                <strong>{t('reservation', 'dinner')}</strong>
                <span>19:00 - 23:30</span>
              </div>
            </div>
            
            <div className={styles.contactInfo}>
              <p>{t('reservation', 'phoneText')}</p>
              <a href="tel:+213555123456" className={styles.phone}>+213 (0) 555 123 456</a>
            </div>
          </div>

          <div className={styles.formContainer}>
            <form onSubmit={handleSubmit} className="glass-card">
              <div className={styles.formGrid}>
                <div className="form-group">
                  <label htmlFor="name">{t('reservation', 'formName')}</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    className="form-input" 
                    placeholder={t('reservation', 'formNamePlace')}
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">{t('reservation', 'formPhone')}</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    className="form-input" 
                    placeholder={t('reservation', 'formPhonePlace')}
                    value={formData.phone}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="date">{t('reservation', 'formDate')}</label>
                  <input 
                    type="date" 
                    id="date" 
                    name="date" 
                    className="form-input" 
                    value={formData.date}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="time">{t('reservation', 'formTime')}</label>
                  <select 
                    id="time" 
                    name="time" 
                    className="form-input"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>{t('reservation', 'formTimePlace')}</option>
                    <option value="12:00">12:00 ({t('reservation', 'lunch')})</option>
                    <option value="12:30">12:30 ({t('reservation', 'lunch')})</option>
                    <option value="13:00">13:00 ({t('reservation', 'lunch')})</option>
                    <option value="13:30">13:30 ({t('reservation', 'lunch')})</option>
                    <option value="19:00">19:00 ({t('reservation', 'dinner')})</option>
                    <option value="19:30">19:30 ({t('reservation', 'dinner')})</option>
                    <option value="20:00">20:00 ({t('reservation', 'dinner')})</option>
                    <option value="20:30">20:30 ({t('reservation', 'dinner')})</option>
                    <option value="21:00">21:00 ({t('reservation', 'dinner')})</option>
                    <option value="21:30">21:30 ({t('reservation', 'dinner')})</option>
                  </select>
                </div>
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label htmlFor="guests">{t('reservation', 'formGuests')}</label>
                  <select 
                    id="guests" 
                    name="guests" 
                    className="form-input"
                    value={formData.guests}
                    onChange={handleChange}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? t('reservation', 'guestsText') : t('reservation', 'guestsTextPlural')}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label htmlFor="notes">{t('reservation', 'formNotes')}</label>
                  <textarea 
                    id="notes" 
                    name="notes" 
                    className="form-input" 
                    placeholder={t('reservation', 'formNotesPlace')}
                    value={formData.notes}
                    onChange={handleChange}
                  ></textarea>
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}>
                {t('reservation', 'confirmBtn')}
              </button>
            </form>
          </div>
        </div>
      </div>

      {submitted && (
        <div className="toast">
          {t('reservation', 'successMsg')}
        </div>
      )}
    </section>
  );
}

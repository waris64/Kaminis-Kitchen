import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';

export const metadata = {
  title: 'Le Bardo Restaurant | مطعم الباردو — Algiers, Algeria',
  description: 'Découvrez Le Bardo, restaurant gastronomique à Alger proposant une cuisine algérienne et méditerranéenne raffinée. Réservez votre table ou commandez en ligne. اكتشف مطعم الباردو في الجزائر',
  keywords: 'Le Bardo, restaurant Alger, cuisine algérienne, méditerranéenne, couscous, tagine, réservation, مطعم الباردو, الجزائر',
  openGraph: {
    title: 'Le Bardo Restaurant | مطعم الباردو',
    description: 'Restaurant gastronomique à Alger — Cuisine algérienne et méditerranéenne',
    locale: 'fr_DZ',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" dir="ltr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍽️</text></svg>" />
      </head>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}

import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { websiteSchema, faqSchema } from '../lib/schema';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
  title: 'Клінінг Київ: Професійне Прибирання Квартир та Офісів | Ціна від 45 грн',
  description: 'Замовте професійний клінінг у Києві. Прибирання після ремонту, генеральне та підтримуюче. Працюємо 24/7. Еко-засоби, німецьке обладнання Karcher.',
  keywords: 'клінінг київ, прибирання квартир київ, прибирання після ремонту, клінінгова компанія',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
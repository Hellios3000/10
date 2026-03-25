export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "CleaningService",
  "name": "ProClean Kyiv",
  "description": "Професійне прибирання квартир та офісів у Києві. Генеральне, після ремонту та регулярне прибирання.",
  "url": "https://proclean-kyiv.ua",
  "telephone": "+380441234567",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "вул. Хрещатик, 1",
    "addressLocality": "Київ",
    "postalCode": "01001",
    "addressCountry": "UA"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "50.4501",
    "longitude": "30.5234"
  },
  "areaServed": {
    "@type": "City",
    "name": "Київ"
  }
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Яка ціна клінінгу в Києві за м2?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Вартість прибирання починається від 45 грн за метр квадратний залежно від типу прибирання та ступеня забруднення."
      }
    },
    {
      "@type": "Question",
      "name": "Чи потрібно мені бути вдома під час прибирання?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Це не обов'язково. Ви можете залишити ключі нашому менеджеру або відкрити двері та повернутися, коли все буде готово."
      }
    }
  ]
};
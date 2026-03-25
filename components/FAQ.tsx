'use client';
import React from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "Чи потрібно мені надавати свій інвентар?",
    a: "Ні, наші клінери приїжджають з повним набором професійного обладнання Karcher та сертифікованими засобами Kiehl."
  },
  {
    q: "Яка кількість людей приїде на прибирання?",
    a: "Зазвичай підтримуюче прибирання виконує 1 клінер. На генеральне або після ремонту виїжджає бригада від 2 до 5 осіб."
  },
  {
    q: "Чи працюєте ви у Київській області?",
    a: "Так, ми працюємо у всіх районах Києва та виїжджаємо до 50 км за місто (Ірпінь, Буча, Вишгород, Бориспіль та ін.)."
  },
  {
    q: "Як оплатити послугу?",
    a: "Оплата здійснюється після завершення прибирання та перевірки якості. Ви можете оплатити готівкою або карткою."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-bold mb-12 text-center">Часті запитання</h2>
        <Accordion.Root type="single" collapsible className="space-y-4">
          {faqs.map((faq, idx) => (
            <Accordion.Item key={idx} value={`item-${idx}`} className="border border-slate-200 rounded-2xl overflow-hidden">
              <Accordion.Trigger className="flex justify-between items-center w-full p-6 text-left hover:bg-slate-50 transition-colors group">
                <span className="text-lg font-semibold">{faq.q}</span>
                <ChevronDown className="w-5 h-5 transition-transform duration-300 group-data-[state=open]:rotate-180" />
              </Accordion.Trigger>
              <Accordion.Content className="p-6 pt-0 text-slate-600 animate-in slide-in-from-top-2">
                {faq.a}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
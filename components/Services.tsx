'use client';
import React from 'react';
import { Home, Zap, Building2, Paintbrush2 } from 'lucide-react';

const services = [
  {
    title: 'Підтримуюче прибирання',
    desc: 'Регулярне прибирання для підтримки чистоти: пил, підлога, сантехніка.',
    icon: Home,
    price: 'від 45 грн/м²'
  },
  {
    title: 'Генеральне прибирання',
    desc: 'Тотальне очищення кожного куточка, включаючи важкодоступні місця.',
    icon: Zap,
    price: 'від 85 грн/м²'
  },
  {
    title: 'Після ремонту',
    desc: 'Видалення будівельного пилу, залишків фарби, фуги та скотчу.',
    icon: Paintbrush2,
    price: 'від 120 грн/м²'
  },
  {
    title: 'Клінінг офісів',
    desc: 'Для бізнес-центрів та коворкінгів. Робота у вечірній або ранковий час.',
    icon: Building2,
    price: 'Договірна'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Послуги клінінгу</h2>
          <p className="text-slate-600">Виберіть необхідний тип сервісу для вашого комфорту</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, idx) => (
            <div key={idx} className="p-8 rounded-3xl border border-slate-100 hover:shadow-2xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                <s.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-slate-500 mb-6">{s.desc}</p>
              <div className="text-brand-600 font-bold">{s.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
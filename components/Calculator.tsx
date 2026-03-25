'use client';
import React from 'react';
import { useCart } from '../store/useCart';

export default function Calculator() {
  const { area, setArea, serviceType, setServiceType, calculateTotal } = useCart();

  return (
    <section id="calculator" className="py-24 bg-brand-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Калькулятор вартості</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Дізнайтеся точну вартість прибирання онлайн. Жодних прихованих платежів.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">
          <div className="p-8 md:p-12 space-y-8">
            <div>
              <label className="block text-lg font-semibold mb-4">Тип прибирання:</label>
              <div className="flex flex-col gap-3">
                {[ 
                  { id: 'regular', label: 'Підтримуюче' }, 
                  { id: 'general', label: 'Генеральне' },
                  { id: 'after-repair', label: 'Після ремонту' }
                ].map(type => (
                  <button 
                    key={type.id}
                    onClick={() => setServiceType(type.id as any)}
                    className={`px-6 py-4 rounded-xl text-left font-medium border-2 transition-all ${serviceType === type.id ? 'border-brand-600 bg-brand-50 text-brand-600' : 'border-slate-100 text-slate-500'}`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-end mb-4">
                <label className="block text-lg font-semibold">Площа квартири:</label>
                <span className="text-brand-600 font-bold text-2xl">{area} м²</span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="250" 
                step="5"
                value={area}
                onChange={(e) => setArea(parseInt(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
              />
            </div>
          </div>

          <div className="bg-slate-900 p-8 md:p-12 text-white flex flex-col justify-between">
            <div>
              <h4 className="text-slate-400 uppercase tracking-widest text-sm mb-4">Ваше замовлення</h4>
              <ul className="space-y-3">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>{serviceType === 'regular' ? 'Підтримуюче' : serviceType === 'general' ? 'Генеральне' : 'Після ремонту'}</span>
                  <span>{area} м²</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Транспортні витрати</span>
                  <span className="text-green-400">Безкоштовно</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Хімія та техніка</span>
                  <span>Включено</span>
                </li>
              </ul>
            </div>

            <div className="mt-12">
              <div className="text-sm text-slate-400 mb-1">Орієнтовна вартість:</div>
              <div className="text-5xl font-bold mb-8">{calculateTotal()} <span className="text-2xl">грн</span></div>
              <button className="w-full bg-brand-500 py-4 rounded-xl font-bold text-lg hover:bg-brand-600 transition-all">
                Замовити клінінг
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
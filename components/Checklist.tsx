'use client';
import React from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { Check } from 'lucide-react';

const checklistData = {
  kitchen: [
    'Миття стільниці та раковини',
    'Очищення фасаду кухні',
    'Миття плити зовні',
    'Протирання побутової техніки',
    'Миття підлоги та плінтусів'
  ],
  bathroom: [
    'Дезінфекція унітазу',
    'Миття ванни або душ-кабіни',
    'Очищення дзеркал до блиску',
    'Натирання змішувачів',
    'Видалення водного нальоту'
  ],
  room: [
    'Знепилення всіх поверхонь',
    'Натирання меблів',
    'Прибирання пилососом',
    'Заміна постільної білизни',
    'Протирання підвіконь'
  ]
};

export default function Checklist() {
  return (
    <section id="checklist" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Що входить у прибирання?</h2>
          <p className="text-slate-600">Наш чек-лист гарантує ідеальний результат у кожній кімнаті</p>
        </div>

        <Tabs.Root defaultValue="kitchen" className="max-w-4xl mx-auto">
          <Tabs.List className="flex border-b border-slate-200 mb-8">
            <Tabs.Trigger value="kitchen" className="flex-1 py-4 text-lg font-medium data-[state=active]:text-brand-600 data-[state=active]:border-b-2 data-[state=active]:border-brand-600 outline-none">Кухня</Tabs.Trigger>
            <Tabs.Trigger value="bathroom" className="flex-1 py-4 text-lg font-medium data-[state=active]:text-brand-600 data-[state=active]:border-b-2 data-[state=active]:border-brand-600 outline-none">Санвузол</Tabs.Trigger>
            <Tabs.Trigger value="room" className="flex-1 py-4 text-lg font-medium data-[state=active]:text-brand-600 data-[state=active]:border-b-2 data-[state=active]:border-brand-600 outline-none">Житлові зони</Tabs.Trigger>
          </Tabs.List>
          {Object.entries(checklistData).map(([key, items]) => (
            <Tabs.Content key={key} value={key} className="grid md:grid-cols-2 gap-4 animate-in fade-in duration-300">
              {items.map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
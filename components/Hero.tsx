'use client';
import React from 'react';
import { ChevronRight, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1581578731548-c64695ce6958?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover opacity-30"
          alt="Клінінг Київ"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            Ідеальний <span className="text-brand-500">клінінг</span> у Києві <br />
            від 45 грн/м²
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-xl">
            Прибираємо квартири, офіси та будинки так, ніби робимо для себе. Виїзд бригади у день замовлення.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-10">
            <button className="bg-brand-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-brand-700 transition-all flex items-center gap-2">
              Розрахувати вартість <ChevronRight className="w-5 h-5" />
            </button>
            <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/20 transition-all">
              Наші послуги
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            <div className="flex items-center gap-2 text-white">
              <ShieldCheck className="text-brand-500" />
              <span className="text-sm">100% Матеріальна відповідальність</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Clock className="text-brand-500" />
              <span className="text-sm">Приїдемо за 2 години</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <CheckCircle2 className="text-brand-500" />
              <span className="text-sm">Німецька хімія Kiehl</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden lg:block bg-white p-8 rounded-3xl shadow-2xl text-slate-900"
        >
          <h3 className="text-2xl font-bold mb-6">Отримайте знижку -15%</h3>
          <p className="text-slate-600 mb-6">Залиште заявку на перше прибирання та отримайте спеціальну пропозицію.</p>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Ваше ім'я</label>
              <input type="text" name="name" placeholder="Олександр" className="w-full p-3 bg-slate-100 border-none rounded-lg focus:ring-2 focus:ring-brand-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Номер телефону</label>
              <input type="tel" name="phone" placeholder="+38 (0__) ___ __ __" className="w-full p-3 bg-slate-100 border-none rounded-lg focus:ring-2 focus:ring-brand-500" />
            </div>
            <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-lg font-bold hover:bg-slate-800 transition-all">
              Отримати знижку
            </button>
            <p className="text-[10px] text-center text-slate-400 uppercase tracking-wider">
              Ми гарантуємо конфіденційність ваших даних
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
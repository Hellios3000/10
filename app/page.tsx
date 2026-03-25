'use client';
import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Calculator from '../components/Calculator';
import Checklist from '../components/Checklist';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import { CheckCircle } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-extrabold text-brand-600 mb-2">5000+</div>
              <div className="text-slate-500">Прибраних квартир</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-brand-600 mb-2">10</div>
              <div className="text-slate-500">Років досвіду</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-brand-600 mb-2">50+</div>
              <div className="text-slate-500">Професійних клінерів</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-brand-600 mb-2">4.9</div>
              <div className="text-slate-500">Рейтинг Google</div>
            </div>
          </div>
        </div>
      </section>
      <Services />
      <Calculator />
      <Checklist />
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Тільки професійна техніка та хімія</h2>
            <p className="text-slate-400 text-lg mb-8">
              Ми не використовуємо побутові засоби з мас-маркету. У нашому арсеналі – лише перевірені німецькі бренди.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-4">
                <CheckCircle className="text-brand-500" />
                <span>Пилососи Karcher з HEPA-фільтрами</span>
              </li>
              <li className="flex items-center gap-4">
                <CheckCircle className="text-brand-500" />
                <span>Гіпоалергенна хімія Kiehl та Buzil</span>
              </li>
              <li className="flex items-center gap-4">
                <CheckCircle className="text-brand-500" />
                <span>Чисті серветки з мікрофібри для кожної зони</span>
              </li>
            </ul>
          </div>
          <div className="lg:w-1/2 relative">
             <img 
               src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1974&auto=format&fit=crop" 
               alt="Equipment" 
               className="rounded-3xl shadow-2xl"
             />
          </div>
        </div>
      </section>
      <section id="gallery" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Результати нашої роботи</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <div className="bg-slate-100 aspect-video relative group">
                <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="After" />
                <div className="absolute top-4 left-4 bg-brand-600 text-white px-3 py-1 rounded text-sm font-bold">ПІСЛЯ</div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <div className="bg-slate-100 aspect-video relative group">
                <img src="https://images.unsplash.com/photo-1563453392212-326f5e854473?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="Bathroom" />
                <div className="absolute top-4 left-4 bg-brand-600 text-white px-3 py-1 rounded text-sm font-bold">ПІСЛЯ</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FAQ />
      <section className="relative h-[500px] w-full bg-slate-200">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d162598.64732104044!2d30.39260909565747!3d50.40195144365775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4cf4ee15a4505%3A0x7649317428c69610!2z0JrQuNC10LIsIDAyMDAw!5e0!3m2!1suk!2sua!4v1715600000000!5m2!1suk!2sua"
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-8 rounded-3xl shadow-2xl max-w-sm w-full">
          <h3 className="text-xl font-bold mb-4">Ми працюємо скрізь</h3>
          <p className="text-slate-600 mb-4">Виїжджаємо у всі райони Києва та передмістя протягом 2 годин.</p>
          <button className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold">Викликати клінера</button>
        </div>
      </section>
      <Footer />
    </main>
  );
}
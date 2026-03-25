'use client';
import React from 'react';
import { Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="text-2xl font-bold mb-6">ProClean Kyiv</div>
            <p className="text-slate-400 mb-6">
              Ваш надійний партнер у питаннях чистоти. Професійний підхід, еко-засоби та гарантія результату.
            </p>
            <div className="flex gap-4">
              <Instagram className="w-6 h-6 cursor-pointer hover:text-brand-500" />
              <Facebook className="w-6 h-6 cursor-pointer hover:text-brand-500" />
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Послуги</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white">Генеральне прибирання</a></li>
              <li><a href="#" className="hover:text-white">Після ремонту</a></li>
              <li><a href="#" className="hover:text-white">Миття вікон</a></li>
              <li><a href="#" className="hover:text-white">Хімчистка меблів</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Райони Києва</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Печерський</li>
              <li>Голосіївський</li>
              <li>Оболонський</li>
              <li>Подільський</li>
              <li>Дарницький</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Контакти</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="w-5 h-5 text-brand-500" />
                +38 (044) 123-45-67
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="w-5 h-5 text-brand-500" />
                info@proclean-kyiv.ua
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <MapPin className="w-5 h-5 text-brand-500" />
                Київ, вул. Хрещатик, 1
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2024 ProClean Kyiv. Всі права захищені. 
          </p>
          <div className="flex gap-8 text-xs text-slate-500 uppercase tracking-widest">
            <a href="#">Політика конфіденційності</a>
            <a href="#">Договір оферти</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
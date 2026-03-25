'use client';
import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Послуги', href: '#services' },
    { name: 'Ціни', href: '#pricing' },
    { name: 'Чек-лист', href: '#checklist' },
    { name: 'Відгуки', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className={cn(
      'fixed top-0 w-full z-50 transition-all duration-300',
      isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4 text-white'
    )}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="text-2xl font-bold flex items-center gap-2">
          <div className="bg-brand-600 p-1 rounded-lg">
            <div className="w-6 h-6 bg-white rounded-sm" />
          </div>
          <span className={cn(isScrolled ? 'text-slate-900' : 'text-white')}>ProClean</span>
        </div>

        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map(link => (
            <a 
              key={link.name} 
              href={link.href} 
              className={cn("hover:text-brand-500 transition-colors", isScrolled ? 'text-slate-700' : 'text-white')}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="tel:+380441234567" 
            className={cn("flex items-center gap-2 font-bold", isScrolled ? 'text-slate-900' : 'text-white')}
          >
            <Phone className="w-4 h-4 text-brand-500" />
            <span className="hidden sm:inline">(044) 123-45-67</span>
          </a>
          <button className="bg-brand-600 text-white px-5 py-2 rounded-full font-medium hover:bg-brand-700 transition-all">
            Замовити
          </button>
          <button 
            className="md:hidden p-2" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className={isScrolled ? 'text-black' : 'text-white'} /> : <Menu className={isScrolled ? 'text-black' : 'text-white'} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white text-slate-900 p-6 shadow-xl md:hidden flex flex-col gap-4">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-lg border-b pb-2">
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
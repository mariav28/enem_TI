import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-surface/90 dark:bg-surface-dim/90 backdrop-blur-md border-b border-outline/10">
        <div className="flex justify-between items-center px-margin-mobile md:px-stack-lg py-stack-sm max-w-container-max mx-auto">
          {/* Brand - Left */}
          <Link to="/" className="flex items-center gap-2 transition-transform hover:scale-105 flex-1 md:flex-none">
            <img src="/logo.png" alt="RioMonte Logo" className="h-8 md:h-10 w-auto" />
            <span className="font-headline-md text-headline-md font-bold text-secondary dark:text-secondary-fixed hidden md:block">
              RioMonte
            </span>
          </Link>
          
          {/* Desktop Nav - Center */}
          <nav className="hidden md:flex gap-gutter items-center flex-1 justify-center">
            <Link to="/" className="relative text-secondary dark:text-secondary-fixed font-bold font-label-bold text-label-bold pb-1 group">
              Início
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-secondary origin-left scale-x-100 transition-transform duration-300"></span>
            </Link>
            <Link to="/atividades" className="relative text-on-surface dark:text-on-surface-variant font-label-bold text-label-bold pb-1 group hover:text-secondary transition-colors">
              Atividades
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-secondary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </Link>
            <Link to="/sobre" className="relative text-on-surface dark:text-on-surface-variant font-label-bold text-label-bold pb-1 group hover:text-secondary transition-colors">
              Sobre nós
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-secondary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </Link>
            <Link to="/seguranca" className="relative text-on-surface dark:text-on-surface-variant font-label-bold text-label-bold pb-1 group hover:text-secondary transition-colors">
              Segurança
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-secondary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </Link>
            <Link to="/contato" className="relative text-on-surface dark:text-on-surface-variant font-label-bold text-label-bold pb-1 group hover:text-secondary transition-colors">
              Contato
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-secondary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </Link>
          </nav>
          
          {/* Action - Right */}
          <div className="flex-1 md:flex-none flex justify-end">
            <button className="bg-secondary-container text-on-secondary-container px-6 py-3 rounded-full font-label-bold text-label-bold hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all active:scale-95 duration-200 hidden md:block">
              Reservar
            </button>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            aria-label="Menu" 
            className="md:hidden text-primary dark:text-primary-fixed-dim"
            onClick={() => setIsDrawerOpen(true)}
          >
            <span className="material-symbols-outlined text-[28px]">menu</span>
          </button>
        </div>
      </header>

      {/* Navigation Drawer (Mobile) */}
      <div className={`fixed inset-y-0 left-0 z-50 flex transition-transform duration-300 md:hidden ${isDrawerOpen ? 'translate-x-0' : '-translate-x-full'}`} id="mobile-drawer">
        <div className="h-full w-72 rounded-r-xl bg-surface dark:bg-surface-dim shadow-xl flex flex-col py-stack-md relative z-10">
          <div className="px-6 mb-stack-md flex justify-between items-center">
            <span className="font-headline-sm text-headline-sm font-bold text-secondary">RioMonte Aventura</span>
            <button onClick={() => setIsDrawerOpen(false)} className="text-on-surface">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <nav className="flex flex-col gap-2 flex-1">
            <Link to="/" onClick={() => setIsDrawerOpen(false)} className="bg-secondary-container text-on-secondary-container rounded-full mx-2 px-4 py-3 flex items-center gap-4 font-label-bold text-label-bold active:scale-98 duration-150">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
              Início
            </Link>
            <Link to="/atividades" onClick={() => setIsDrawerOpen(false)} className="text-on-surface-variant hover:bg-surface-container px-4 py-3 mx-2 rounded-full flex items-center gap-4 transition-all hover:bg-surface-container-highest font-label-bold text-label-bold">
              <span className="material-symbols-outlined">landscape</span>
              Atividades
            </Link>
            <Link to="/sobre" onClick={() => setIsDrawerOpen(false)} className="text-on-surface-variant hover:bg-surface-container px-4 py-3 mx-2 rounded-full flex items-center gap-4 transition-all hover:bg-surface-container-highest font-label-bold text-label-bold">
              <span className="material-symbols-outlined">info</span>
              Sobre nós
            </Link>
            <Link to="/seguranca" onClick={() => setIsDrawerOpen(false)} className="text-on-surface-variant hover:bg-surface-container px-4 py-3 mx-2 rounded-full flex items-center gap-4 transition-all hover:bg-surface-container-highest font-label-bold text-label-bold">
              <span className="material-symbols-outlined">gpp_good</span>
              Segurança
            </Link>
            <Link to="/contato" onClick={() => setIsDrawerOpen(false)} className="text-on-surface-variant hover:bg-surface-container px-4 py-3 mx-2 rounded-full flex items-center gap-4 transition-all hover:bg-surface-container-highest font-label-bold text-label-bold">
              <span className="material-symbols-outlined">mail</span>
              Contato
            </Link>
          </nav>
        </div>
        {/* Backdrop */}
        <div 
          className={`fixed inset-0 bg-black/20 z-0 transition-opacity ${isDrawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
          onClick={() => setIsDrawerOpen(false)}
        ></div>
      </div>
    </>
  );
};

import React from 'react';
import { Button } from '../components/ui/Button';

export const HomePage: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center -mt-[80px]">
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center w-full h-full scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDAEylhT7hKeJUSnyhJahslpmBMZUNKPjeWLrWVi2GY6kRJJjc5dBFfOl_hrhYqlMRHT0tvyMUJjnz_vP7vtBRmiiFWO6icUqzkCvJZfL1wFxub61gT-LCaMjrfVCfyjhCdHfr0GP1CS8FCrNRvmZkQ5NytLKVelOdeMlPnIkLNLVlzvxyK1AXGFPrRtWCocNpHeLNQaof6LVDj0delUawX2Xv563EknI5yjVCcXKC4fGTPoyr2QzFNxQ')" }}
          ></div>
          {/* Gradient Overlay for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/20"></div>
        </div>
        
        <div className="relative z-10 text-center px-margin-mobile md:px-stack-lg max-w-container-max mx-auto flex flex-col items-center mt-20">
          {/* Logo Injection */}
          <img 
            alt="RioMonte Logo" 
            className="w-48 md:w-64 h-auto mb-stack-md drop-shadow-xl" 
            src="/logo.png" 
          />
          
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary mb-stack-sm drop-shadow-lg">
            Encare as corredeiras. <br className="hidden md:block"/>Domine as alturas.
          </h1>
          
          <p className="font-body-lg text-body-lg text-on-primary/90 max-w-2xl mb-stack-lg drop-shadow">
            Experiências de turismo de aventura projetadas para desafiar seus limites com máxima segurança e profissionalismo.
          </p>
          
          <Button variant="primary">
            Viva a aventura
          </Button>
        </div>
      </section>

      {/* Company Presentation Section */}
      <section className="py-stack-lg px-margin-mobile md:px-stack-lg max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
          <div className="space-y-stack-sm">
            <div className="inline-flex items-center gap-2 bg-primary-container/20 text-primary px-4 py-2 rounded-full font-label-bold text-label-bold">
              <span className="material-symbols-outlined text-lg">verified</span>
              Especialistas em Aventura
            </div>
            
            <h2 className="font-headline-md text-headline-md text-on-background">
              A Natureza na Sua Forma Mais Intensa
            </h2>
            
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              A RioMonte não é apenas sobre adrenalina; é sobre conexão profunda com o meio ambiente sob a orientação de profissionais altamente qualificados. Nosso compromisso é entregar experiências transformadoras, combinando equipamentos de última geração com o respeito inegociável à natureza.
            </p>
            
            <div className="pt-stack-sm flex gap-4">
              <Button variant="secondary">
                Conheça nossa história
              </Button>
            </div>
          </div>
          
          <div className="relative h-[400px] rounded-[24px] overflow-hidden shadow-[0_4px_20px_rgba(62,39,35,0.05)] bg-surface-lowest">
            <div 
              className="w-full h-full bg-cover bg-center" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDkMG0nmclipWcMIKmAC7YlbeUkjNgdilISM8FpYTVUEDwsy48BY4lDCAGwRlg2JHN-rjdd9ViWjUXZYXybCTepg8KifqwqWoADNyb6cRPwy7UUiRBjUktId5p63COlODAxCaF3oLFlWs3EHiGvWNGDodqBlwrAmvp5uas18ZqUxYWQ-TH37EYM7UPR4OTgjzTunKJ_c3bMUkvGtST1qoH5DmjGgleQWk52pavjzzYGEatCCxkCL9Su0Q')" }}
            ></div>
          </div>
        </div>
      </section>
    </>
  );
};

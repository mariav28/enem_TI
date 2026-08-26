import React from 'react';

export const SafetyPage: React.FC = () => {
  return (
    <div className="flex-grow pb-stack-lg">
      {/* Hero Section for Safety */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-stack-lg mt-stack-md mb-stack-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-stack-lg items-center">
          {/* Text Content */}
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-primary-container/20 text-primary-container px-4 py-2 rounded-full w-fit">
              <span className="material-symbols-outlined filled text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
              <span className="font-label-bold text-label-bold uppercase tracking-wider text-xs">Nosso Compromisso</span>
            </div>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
              Aventura com segurança
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
              A adrenalina não precisa de riscos desnecessários. Na RioMonte, aplicamos os mais altos padrões de segurança do turismo de aventura mundial para garantir que sua única preocupação seja aproveitar a paisagem.
            </p>
          </div>
          
          {/* Featured Image */}
          <div className="relative w-full h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-[0_20px_40px_-15px_rgba(43,22,19,0.15)] group">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjR9isUpE3-sheHVzVr1FIHLMoqzJmv7uOhAIGAPURBwXAb7qYqlg-p1CYbYu4Crgq4iK7bwpOmZyZ4-J_jAhNUaPMLy-jkt5cP-1DPzr2UHEkk_3guPfza0oAZfmvvWdpnU8RoGYuqHlAt66o_H2lSEryDcmhQoEb2mbFojjrTqmhUj4fHwjauLc3PqPiHhV0p8JXdHMtYpVuFG1UTRaLmH9lvvY3RbeB_3uKcUGRQRE8Zwi-BPHmOg" 
              alt="Guide checking safety gear" 
            />
            {/* Ambient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/60 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Differentiators Bento Grid */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-stack-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {/* Card 1 */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0_4px_20px_0_rgba(62,39,35,0.05)] border border-outline-variant/30 hover:-translate-y-1 transition-transform duration-300 flex flex-col gap-4">
            <div className="w-12 h-12 bg-primary-container/10 rounded-xl flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-2xl">school</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Guias capacitados</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Profissionais certificados com treinamento contínuo em primeiros socorros e resgate em áreas remotas.
            </p>
          </div>
          
          {/* Card 2 */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0_4px_20px_0_rgba(62,39,35,0.05)] border border-outline-variant/30 hover:-translate-y-1 transition-transform duration-300 flex flex-col gap-4">
            <div className="w-12 h-12 bg-secondary-container/10 rounded-xl flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-2xl">construction</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Equipamentos adequados</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Utilizamos materiais de ponta, inspecionados rigorosamente antes de cada atividade e substituídos regularmente.
            </p>
          </div>
          
          {/* Card 3 */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0_4px_20px_0_rgba(62,39,35,0.05)] border border-outline-variant/30 hover:-translate-y-1 transition-transform duration-300 flex flex-col gap-4">
            <div className="w-12 h-12 bg-primary-container/10 rounded-xl flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-2xl">record_voice_over</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Orientação prévia</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Briefing completo antes de cada trilha ou escalada, alinhando expectativas e procedimentos operacionais.
            </p>
          </div>
          
          {/* Card 4 */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0_4px_20px_0_rgba(62,39,35,0.05)] border border-outline-variant/30 hover:-translate-y-1 transition-transform duration-300 flex flex-col gap-4">
            <div className="w-12 h-12 bg-secondary-container/10 rounded-xl flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-2xl">nature_people</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Cuidados com a natureza</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Práticas de mínimo impacto ambiental, garantindo a preservação dos biomas que exploramos.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

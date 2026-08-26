import React from 'react';

export const RaftingPage: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[530px] md:h-[618px]">
        <div 
          className="absolute inset-0 bg-cover bg-center w-full h-full" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCqG7X3DnpgCdSEM0RX46fatCkdlt7rk6uGOJO9s_ltEN6SdYdNW3xoh5ljLndgyyiEHHaPRJaOt7wawnutVvbURxFZfMBgfUwJl5KNg6O9z--3C3CfJEnE-JbeNoQnORDF57qx-Wn-SPgvpSJESwOa_-n0XaENj8xUk3Tckn22zb4CmnAKgndFSGXv3WSsKtdWQFQwulWJJPHx_tevcj3h9A1thN7y53EmT9FlYT8gB8zDLUyN_96wwg')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full px-margin-mobile md:px-stack-lg pb-stack-lg max-w-container-max mx-auto flex flex-col items-start">
          <span className="inline-block bg-secondary text-on-secondary font-label-bold text-label-bold px-4 py-1.5 rounded-full mb-unit shadow-sm">Avançado</span>
          <h2 className="font-display-lg-mobile md:font-display-lg text-on-surface mt-2 drop-shadow-md">Rafting Extremo</h2>
          <p className="font-body-lg text-on-surface-variant mt-2 max-w-2xl text-shadow-sm">Domine as corredeiras de classe IV do Rio Selvagem. Uma experiência visceral de imersão na natureza, guiada por especialistas em águas brancas.</p>
        </div>
      </section>

      {/* Main Content Canvas */}
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-stack-lg py-stack-md md:py-stack-lg grid grid-cols-1 md:grid-cols-12 gap-gutter flex-grow">
        {/* Left Column: Details */}
        <div className="md:col-span-8 flex flex-col gap-stack-md">
          <section>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-stack-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
              Sobre a Experiência
            </h3>
            <p className="font-body-md text-on-surface-variant">Prepare-se para uma jornada de pura adrenalina. Nosso percurso principal de rafting oferece 15km ininterruptos de corredeiras desafiadoras, esculpidas por cânions profundos e ladeadas por mata atlântica intocada. Esta atividade foi desenhada para quem busca emoção autêntica aliada a protocolos de segurança de padrão internacional. Cada bote é comandado por guias locais experientes que conhecem a leitura das águas como a palma da mão.</p>
          </section>

          {/* Key Info Bento Grid */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_20px_rgba(62,39,35,0.05)] flex flex-col items-center justify-center text-center transition-transform hover:scale-[1.02]">
              <span className="material-symbols-outlined text-secondary-container mb-2 text-3xl">schedule</span>
              <span className="font-label-bold text-label-bold text-on-surface block mb-1">Duração</span>
              <span className="font-body-md text-on-surface-variant">4.5 Horas</span>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_20px_rgba(62,39,35,0.05)] flex flex-col items-center justify-center text-center transition-transform hover:scale-[1.02]">
              <span className="material-symbols-outlined text-secondary-container mb-2 text-3xl">water</span>
              <span className="font-label-bold text-label-bold text-on-surface block mb-1">Nível</span>
              <span className="font-body-md text-on-surface-variant">Classe IV</span>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_20px_rgba(62,39,35,0.05)] flex flex-col items-center justify-center text-center transition-transform hover:scale-[1.02]">
              <span className="material-symbols-outlined text-secondary-container mb-2 text-3xl">groups</span>
              <span className="font-label-bold text-label-bold text-on-surface block mb-1">Grupo</span>
              <span className="font-body-md text-on-surface-variant">Máx 6/Bote</span>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_20px_rgba(62,39,35,0.05)] flex flex-col items-center justify-center text-center transition-transform hover:scale-[1.02]">
              <span className="material-symbols-outlined text-secondary-container mb-2 text-3xl">personal_injury</span>
              <span className="font-label-bold text-label-bold text-on-surface block mb-1">Idade</span>
              <span className="font-body-md text-on-surface-variant">+16 Anos</span>
            </div>
          </section>

          {/* Equipamentos & Segurança Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mt-2">
            <section className="bg-surface-container-lowest border border-outline-variant/30 p-6 rounded-xl shadow-[0_4px_20px_rgba(62,39,35,0.02)]">
              <h3 className="font-headline-sm text-headline-sm text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>kayaking</span>
                Equipamentos
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <div>
                    <span className="block font-label-bold text-label-bold text-on-surface">Fornecido por nós</span>
                    <span className="font-body-md text-on-surface-variant mt-1 block">Capacete de alto impacto, colete salva-vidas classe V (prof.), remos de carbono e neoprene (em dias frios).</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary mt-0.5">backpack</span>
                  <div>
                    <span className="block font-label-bold text-label-bold text-on-surface">O que você deve trazer</span>
                    <span className="font-body-md text-on-surface-variant mt-1 block">Roupa de banho, calçado fechado (tênis velho ou papete), protetor solar ecológico e toalha para o retorno.</span>
                  </div>
                </li>
              </ul>
            </section>
            
            <section className="bg-surface-container-lowest border border-outline-variant/30 p-6 rounded-xl shadow-[0_4px_20px_rgba(62,39,35,0.02)]">
              <h3 className="font-headline-sm text-headline-sm text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                Segurança Total
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>medical_services</span>
                  <div>
                    <span className="block font-label-bold text-label-bold text-on-surface">Guias Certificados</span>
                    <span className="font-body-md text-on-surface-variant mt-1 block">Todos os líderes de bote possuem certificação IRF (International Rafting Federation) e socorrismo avançado.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>assignment_late</span>
                  <div>
                    <span className="block font-label-bold text-label-bold text-on-surface">Protocolo Rígido</span>
                    <span className="font-body-md text-on-surface-variant mt-1 block">Briefing tático obrigatório em terra firme e simulação de resgate antes da entrada na água.</span>
                  </div>
                </li>
              </ul>
            </section>
          </div>
          
          <div className="mt-stack-sm rounded-xl overflow-hidden h-48 md:h-64 relative shadow-[0_4px_20px_rgba(62,39,35,0.05)] border border-outline-variant/20">
            <div 
              className="absolute inset-0 bg-cover bg-center w-full h-full transform hover:scale-105 transition-transform duration-700" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD8MmSF3ZEQHSN2P2e6B8iYs0p006mf2wq9PNIbEmS1aSU56aKu_5cWI8ErpNccdsmiSi1_eaRig43Ul41OcOd3GSQ2q2cHtUNqFQvv0ebPZaPoXFmkt0FTEDQhX5K1OgsXYOJHBWk_KLPMgyu84g0sVZpBah2A6qVPExhtHDYRG8g2Qa8HDe_0x3980ALfr1SLEEnDEk6R2dzkrR-lYsa7SuKReBh5XRO15gj6dqqtZg55WDPoPaA8DQ')" }}
            ></div>
          </div>
        </div>

        {/* Right Column: Booking Sticky Card */}
        <div className="hidden md:block md:col-span-4 relative">
          <div className="sticky top-[100px] bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_20px_rgba(62,39,35,0.08)] border border-outline-variant/30 flex flex-col gap-6">
            <div className="border-b border-outline-variant/30 pb-4">
              <div className="flex items-end gap-1">
                <span className="font-display-lg-mobile text-primary leading-none">R$ 280</span>
                <span className="font-body-md text-on-surface-variant mb-1">/ pessoa</span>
              </div>
              <p className="font-caption text-caption text-secondary mt-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">local_fire_department</span> Vagas limitadas para esta semana
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-label-bold text-label-bold text-on-surface">Data da Aventura</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">calendar_month</span>
                  <input type="date" className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant/50 bg-background text-on-surface focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-label-bold text-label-bold text-on-surface">Participantes</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">group</span>
                  <select className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant/50 bg-background text-on-surface focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md appearance-none">
                    <option>1 Pessoa</option>
                    <option>2 Pessoas</option>
                    <option>3 Pessoas</option>
                    <option>4 Pessoas</option>
                    <option>5 Pessoas</option>
                    <option>6 Pessoas (Bote Fechado)</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
                </div>
              </div>
            </div>
            <button className="w-full bg-secondary text-on-secondary font-label-bold text-label-bold py-4 rounded-lg hover:brightness-90 transition-all shadow-md active:translate-y-[2px] mt-2 text-lg">
              Reservar Agora
            </button>
            <p className="font-caption text-caption text-on-surface-variant text-center mt-2">
              Cancelamento grátis até 48h antes da atividade.
            </p>
          </div>
        </div>
      </main>
    </>
  );
};

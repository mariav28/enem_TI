import React from 'react';


export const TrailsPage: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[530px] min-h-[400px] mb-stack-lg">
        <div className="absolute inset-0 w-full h-full">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7OX6DvUs1KubV3oKFe47EBxSTdux1iu1U5b9nZVrJA3TeCUOOJVrS0UXTd7a_ZnMoek0I4LOQerXokO4-3i1XBULDwUmTrTJzBxhhEbXNGvErVkjqxWkLSLRv-D0wfvb1hkBSHmClrVqR9hI2qDthO_o5RNNl-HnMPkqkoxXqTQ-p5Jgsj0kQOWZQIof8OJfthiFRj6SxDLGParUzvVPpkAJyIGXZsehWyE7Q1ZHqYHxkOU8gRXhSkQ" 
            alt="Panoramic view of a lush, rugged mountain range" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
        </div>
        <div className="relative h-full flex items-end pb-stack-lg px-margin-mobile md:px-stack-lg max-w-container-max mx-auto">
          <div className="max-w-2xl">
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-unit drop-shadow-md">Trilhas e Montanhismo</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant bg-surface/80 backdrop-blur-sm p-4 rounded-xl inline-block shadow-sm">
              Explore os cumes mais desafiadores e as florestas mais densas. Nossos guias especializados garantem uma experiência segura e inesquecível na natureza selvagem.
            </p>
          </div>
        </div>
      </section>

      {/* Filters / Quick Info */}
      <section className="px-margin-mobile md:px-stack-lg max-w-container-max mx-auto mb-stack-md flex flex-wrap gap-4 items-center">
        <div className="bg-surface border border-outline-variant/30 rounded-lg px-4 py-2 flex items-center gap-2 shadow-sm">
          <span className="material-symbols-outlined text-primary" data-icon="filter_list">filter_list</span>
          <span className="font-label-bold text-label-bold text-on-surface">Filtros:</span>
        </div>
        <button className="bg-surface border border-outline-variant rounded-full px-4 py-2 font-caption text-caption text-on-surface hover:border-primary focus:border-2 focus:border-primary transition-all">Todas as Dificuldades</button>
        <button className="bg-surface border border-outline-variant rounded-full px-4 py-2 font-caption text-caption text-on-surface hover:border-primary focus:border-2 focus:border-primary transition-all">Apenas Guiadas</button>
      </section>

      {/* Bento Grid of Trails */}
      <section className="px-margin-mobile md:px-stack-lg max-w-container-max mx-auto mb-stack-lg grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Featured Large Card */}
        <article className="md:col-span-8 bg-surface rounded-2xl shadow-[0_4px_20px_rgba(62,39,35,0.05)] overflow-hidden flex flex-col md:flex-row hover:shadow-[0_8px_30px_rgba(62,39,35,0.12)] transition-shadow">
          <div className="w-full md:w-1/2 h-64 md:h-auto relative">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuANF8XoQt3yBxYGkHRnyhCy30ypz9Znw9qBY1iWPSwv9DKejaU_Xf4vM4F3Ud_VH9Vx7g5_rVUNtIP8F1Z_Tti82CSbpj6zH3Mx8iQ_piBELbsCOOBLwoNwJtStDcjFsOsbn3d_3c8_tfWcCfI6hPPX-xakoqfqNWBthRVHpjWa-qjng_H0GYHoH78CsMDjh6YHWJBwvPkYkbYJsKjPgWPJvbfYFFwt0dVsf02yWui8cHzegQL2as3i1w" 
              alt="Hiker's boots navigating a rocky trail" 
            />
            <div className="absolute top-4 left-4 bg-secondary text-on-secondary px-3 py-1 rounded-full font-label-bold text-label-bold shadow-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-sm" data-icon="local_fire_department">local_fire_department</span> Difícil
            </div>
          </div>
          <div className="p-6 md:p-8 flex flex-col justify-between w-full md:w-1/2">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-primary mb-2">Pico da Neblina - Expedição Completa</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4 line-clamp-3">A travessia definitiva para montanhistas experientes. Enfrente terrenos acidentados, clima imprevisível e acampamentos selvagens nesta jornada de superação rumo ao topo do RioMonte.</p>
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary" data-icon="route">route</span>
                  <span className="font-caption text-caption">24 km</span>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary" data-icon="schedule">schedule</span>
                  <span className="font-caption text-caption">3 Dias</span>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary" data-icon="terrain">terrain</span>
                  <span className="font-caption text-caption">Elevação: 2.100m</span>
                </div>
              </div>
            </div>
            <button className="w-full bg-secondary text-on-secondary font-label-bold text-label-bold px-6 py-3 rounded-lg hover:bg-[#8a3700] transition-colors active:scale-95 shadow-sm flex justify-center items-center gap-2 mt-auto">
              Escolher Aventura <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
            </button>
          </div>
        </article>

        {/* Regular Card 1 */}
        <article className="md:col-span-4 bg-surface rounded-2xl shadow-[0_4px_20px_rgba(62,39,35,0.05)] overflow-hidden flex flex-col hover:shadow-[0_8px_30px_rgba(62,39,35,0.12)] transition-shadow">
          <div className="w-full h-48 relative">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqs9m1bD5i61SBgN--xHL7OO4ABUpiPDjBNK4-asgZdSM8znPCIGGQQkYZOF_IFoKPf6_aD4Gmr5xLTipvJy0R5a7x6owCHqQzuJi-QBa79TfS6FGdVh1mdvHt4ZqUd7tPRXVBoKkiKIT9evsckgOLZEvaT1HgKHeDE59HfE2osWceQp5vdS9APdwie-OebFuZavwCav46JM_3rzz2o8CNfT-rFx4CBkQIVtAIMQX7NnMZwCh7DhV9IQ" 
              alt="Serene view from inside a lush forest" 
            />
            <div className="absolute top-4 left-4 bg-surface-tint text-on-primary px-3 py-1 rounded-full font-label-bold text-label-bold shadow-sm">
              Moderada
            </div>
          </div>
          <div className="p-6 flex flex-col flex-grow">
            <h3 className="font-headline-sm text-headline-sm text-primary mb-2 text-xl">Trilha da Cachoeira Escondida</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-4 flex-grow line-clamp-2">Um percurso úmido e verdejante que culmina em uma piscina natural intocada.</p>
            <div className="flex flex-wrap gap-4 mb-6 pt-2 border-t border-outline-variant/20">
              <div className="flex items-center gap-1 text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary text-sm" data-icon="route">route</span>
                <span className="font-caption text-caption">8 km</span>
              </div>
              <div className="flex items-center gap-1 text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary text-sm" data-icon="schedule">schedule</span>
                <span className="font-caption text-caption">4 Horas</span>
              </div>
            </div>
            <button className="w-full border-2 border-primary text-primary font-label-bold text-label-bold px-6 py-2 rounded-lg hover:bg-surface-container-low transition-colors active:scale-95">
              Escolher Aventura
            </button>
          </div>
        </article>

        {/* Regular Card 2 */}
        <article className="md:col-span-4 bg-surface rounded-2xl shadow-[0_4px_20px_rgba(62,39,35,0.05)] overflow-hidden flex flex-col hover:shadow-[0_8px_30px_rgba(62,39,35,0.12)] transition-shadow">
          <div className="w-full h-48 relative">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIm0fU9iBK-s4c7a4kGVj5lDXLvwfAPlG8kyQ0sAKSLd7-xiotJUtqcHvaDFyb3pDdisZd_OLerWtAaUFIFBFUf1oJPFyk3FAS45gSOEbJnP3bMBL7h24_PwklLsMc79TGguWCNElLjC44XupqilaJ6ugaLLwZEbrGN1P_8dvlPCoDlfzIC8s_-y6nplBYRzz9V4Qra78U-vGpbmvXeD5-QU6RBUG-GNvdbLvvyrzWmthY1HS6gRytNQ" 
              alt="Wide angle shot of a flat, meandering gravel path" 
            />
            <div className="absolute top-4 left-4 bg-tertiary text-on-primary px-3 py-1 rounded-full font-label-bold text-label-bold shadow-sm">
              Fácil
            </div>
          </div>
          <div className="p-6 flex flex-col flex-grow">
            <h3 className="font-headline-sm text-headline-sm text-primary mb-2 text-xl">Caminho dos Vales Dourados</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-4 flex-grow line-clamp-2">Ideal para iniciantes. Uma caminhada contemplativa com vistas panorâmicas e pouco desnível.</p>
            <div className="flex flex-wrap gap-4 mb-6 pt-2 border-t border-outline-variant/20">
              <div className="flex items-center gap-1 text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary text-sm" data-icon="route">route</span>
                <span className="font-caption text-caption">5 km</span>
              </div>
              <div className="flex items-center gap-1 text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary text-sm" data-icon="schedule">schedule</span>
                <span className="font-caption text-caption">2 Horas</span>
              </div>
            </div>
            <button className="w-full border-2 border-primary text-primary font-label-bold text-label-bold px-6 py-2 rounded-lg hover:bg-surface-container-low transition-colors active:scale-95">
              Escolher Aventura
            </button>
          </div>
        </article>

        {/* Information Callout Box */}
        <article className="md:col-span-8 bg-surface-container rounded-2xl p-6 md:p-8 flex items-center gap-6 border-l-4 border-secondary shadow-sm">
          <div className="hidden md:flex h-16 w-16 bg-surface rounded-full items-center justify-center shrink-0 shadow-inner">
            <span className="material-symbols-outlined text-secondary text-3xl" data-icon="health_and_safety">health_and_safety</span>
          </div>
          <div>
            <h4 className="font-headline-sm text-headline-sm text-on-secondary-container mb-2">Equipamento de Segurança Incluso</h4>
            <p className="font-body-md text-body-md text-on-surface-variant">Todas as nossas trilhas de dificuldade Moderada e Difícil incluem aluguel gratuito de capacetes, bastões de caminhada e kits de primeiros socorros portáteis. Sua segurança é a base da nossa aventura.</p>
          </div>
        </article>
      </section>
    </>
  );
};

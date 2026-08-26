import React from 'react';


export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#3a3933] border-t-0 text-white mt-0">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter px-margin-mobile md:px-stack-lg py-stack-lg max-w-container-max mx-auto">
        <div className="flex flex-col gap-4">
          <span className="font-headline-sm text-headline-sm text-white">RioMonte Aventura</span>
          <p className="font-caption text-caption text-white/80">
            Sua jornada para o inexplorado começa aqui, com segurança e paixão.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-label-bold text-label-bold text-white mb-2">Nossas Redes</span>
          <nav className="flex items-center gap-6 font-caption text-caption">
            <a className="text-white/80 hover:text-white transition-colors" href="#">Instagram</a>
            <a className="text-white/80 hover:text-white transition-colors" href="#">Facebook</a>
            <a className="text-white/80 hover:text-white transition-colors" href="#">WhatsApp</a>
            <a className="text-white/80 hover:text-white transition-colors" href="#">YouTube</a>
          </nav>
        </div>
        <div className="flex flex-col gap-2 md:items-start justify-end mt-stack-sm md:mt-0 col-span-1 md:col-span-3 border-t border-white/10 pt-4">
          <p className="font-caption text-caption text-white/60 text-left">
            © 2024 RioMonte Turismo de Aventura. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

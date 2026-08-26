import React, { useState } from 'react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    assunto: '',
    mensagem: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const response = await fetch('http://localhost:3000/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.nome,
          email: formData.email,
          subject: formData.assunto,
          message: formData.mensagem,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ nome: '', email: '', assunto: '', mensagem: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Failed to submit form', error);
      setStatus('error');
    }
  };

  return (
    <div className="flex-grow flex flex-col w-full max-w-container-max mx-auto px-margin-mobile md:px-stack-lg py-stack-lg gap-stack-lg">
      <section className="text-center md:text-left max-w-3xl">
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-4">Entre em Contato</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Estamos prontos para planejar sua próxima aventura. Fale conosco para tirar dúvidas, solicitar orçamentos ou reservar sua experiência.</p>
      </section>
      
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_4px_20px_rgba(62,39,35,0.05)] border border-outline/10">
          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            {status === 'success' && (
              <div className="bg-primary/10 text-primary p-4 rounded-lg font-label-bold">
                Mensagem enviada com sucesso! Entraremos em contato em breve.
              </div>
            )}
            {status === 'error' && (
              <div className="bg-error/10 text-error p-4 rounded-lg font-label-bold">
                Ocorreu um erro ao enviar a mensagem. Tente novamente.
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-label-bold text-label-bold text-on-surface" htmlFor="nome">Nome</label>
                <input 
                  className="w-full bg-surface-container-lowest border border-outline/20 rounded-lg px-4 py-3 text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300" 
                  id="nome" 
                  name="nome" 
                  placeholder="Seu nome completo" 
                  type="text"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-bold text-label-bold text-on-surface" htmlFor="email">E-mail</label>
                <input 
                  className="w-full bg-surface-container-lowest border border-outline/20 rounded-lg px-4 py-3 text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300" 
                  id="email" 
                  name="email" 
                  placeholder="seu@email.com" 
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="font-label-bold text-label-bold text-on-surface" htmlFor="assunto">Assunto</label>
              <select 
                className="w-full bg-surface-container-lowest border border-outline/20 rounded-lg px-4 py-3 text-on-surface focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%233E2723%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:right_1rem_center] pr-10" 
                id="assunto" 
                name="assunto"
                value={formData.assunto}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um assunto</option>
                <option value="duvida">Dúvidas Gerais</option>
                <option value="reserva">Reservas</option>
                <option value="parceria">Parcerias</option>
              </select>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="font-label-bold text-label-bold text-on-surface" htmlFor="mensagem">Mensagem</label>
              <textarea 
                className="w-full bg-surface-container-lowest border border-outline/20 rounded-lg px-4 py-3 text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all duration-300 resize-y" 
                id="mensagem" 
                name="mensagem" 
                placeholder="Como podemos ajudar?" 
                rows={5}
                value={formData.mensagem}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            
            <button 
              className="self-start mt-2 bg-secondary text-on-secondary font-label-bold text-label-bold px-8 py-4 rounded-[32px] hover:bg-secondary/90 transition-all duration-300 active:scale-95 shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2" 
              type="submit"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' && (
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              )}
              {status === 'submitting' ? 'Enviando...' : 'Fale com a RioMonte'}
            </button>
          </form>
        </div>
        
        {/* Contact Info */}
        <div className="space-y-stack-sm md:sticky md:top-24 h-fit flex flex-col gap-4">
          <div className="flex items-center gap-4 bg-surface-container text-on-surface p-6 rounded-[24px] transition-transform hover:-translate-y-1 hover:shadow-sm">
            <div className="w-12 h-12 rounded-full bg-outline/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-surface">chat</span>
            </div>
            <div>
              <h3 className="font-label-bold text-label-bold mb-1">WhatsApp</h3>
              <p className="font-body-md text-body-md">+55 (21) 99999-0000</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 bg-surface-container text-on-surface p-6 rounded-[24px] transition-transform hover:-translate-y-1 hover:shadow-sm">
            <div className="w-12 h-12 rounded-full bg-outline/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-surface">mail</span>
            </div>
            <div>
              <h3 className="font-label-bold text-label-bold mb-1">E-mail</h3>
              <p className="font-body-md text-body-md">contato@riomonte.com</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 bg-surface-container text-on-surface p-6 rounded-[24px] transition-transform hover:-translate-y-1 hover:shadow-sm">
            <div className="w-12 h-12 rounded-full bg-outline/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-surface">location_on</span>
            </div>
            <div>
              <h3 className="font-label-bold text-label-bold mb-1">Localização</h3>
              <p className="font-body-md text-body-md">Estrada do Parque Nacional, 1500<br/>Teresópolis - RJ, 25950-000</p>
            </div>
          </div>
          
          <div className="relative h-64 md:h-48 rounded-[24px] overflow-hidden mt-4 shadow-sm group">
            <img 
              alt="Sede Administrativa" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCH13E4N2s1f2yUaXlO90s3Kz23mZ4O1n22_R1m15E_8k0z5B3Q2tQ22_4oT69J31M0H7q6q8X1z4L3yO3_1Z9uY32o_t7T8Z5_24R9Y4yU0y2P0V6Z3S7wN1H9M0D5H2J8k6Q2W8Z3O5N1B6m2_9q0R8C3Q2A9_W3mZ0x8Y5V8q9U0_T6" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
              <div className="flex items-center gap-2 text-white">
                <span className="material-symbols-outlined text-secondary border border-secondary rounded-full p-1">play_arrow</span>
                <span className="font-label-bold text-label-bold">Sede Administrativa</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4 mt-2">
            <span className="font-label-bold text-label-bold text-on-surface-variant">Siga-nos:</span>
            <a className="w-10 h-10 rounded-full bg-surface-container border border-outline/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors" href="#">
              <span className="material-symbols-outlined" data-icon="photo_camera">photo_camera</span>
            </a>
            <a className="w-10 h-10 rounded-full bg-surface-container border border-outline/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors" href="#">
              <span className="material-symbols-outlined" data-icon="thumb_up">thumb_up</span>
            </a>
            <a className="w-10 h-10 rounded-full bg-surface-container border border-outline/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors" href="#">
              <span className="material-symbols-outlined" data-icon="play_arrow">play_arrow</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronRight, ChevronLeft, Instagram, Mail, MessageCircle } from 'lucide-react';

// --- Types ---
type Page = 'home' | 'collection' | 'about' | 'edition-defectio';

// --- Components ---

const ContactModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-md overflow-hidden shadow-2xl"
          >
            <div className="p-8 md:p-12">
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-2xl font-serif tracking-tight">Contato</h2>
                <button onClick={onClose} className="text-black/40 hover:text-black transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <a 
                  href="mailto:contato@ampoule.com" 
                  className="flex items-center p-6 border border-black/5 hover:border-black/20 hover:bg-paper transition-all group"
                >
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center mr-6">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-black/40 mb-1">E-mail</p>
                    <p className="text-sm font-medium">contato@ampoule.com</p>
                  </div>
                  <ChevronRight size={16} className="ml-auto text-black/20 group-hover:text-black transition-colors" />
                </a>

                <a 
                  href="https://wa.me/551931671059" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center p-6 border border-black/5 hover:border-black/20 hover:bg-paper transition-all group"
                >
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center mr-6">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-black/40 mb-1">WhatsApp</p>
                    <p className="text-sm font-medium">+55 19 3167-1059</p>
                  </div>
                  <ChevronRight size={16} className="ml-auto text-black/20 group-hover:text-black transition-colors" />
                </a>

                <a 
                  href="https://instagram.com/aampoule_" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center p-6 border border-black/5 hover:border-black/20 hover:bg-paper transition-all group"
                >
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center mr-6">
                    <Instagram size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-black/40 mb-1">Instagram</p>
                    <p className="text-sm font-medium">@aampoule_</p>
                  </div>
                  <ChevronRight size={16} className="ml-auto text-black/20 group-hover:text-black transition-colors" />
                </a>
              </div>

              <div className="mt-12 pt-8 border-t border-black/5 text-center">
                <p className="text-[10px] uppercase tracking-[0.3em] text-black/30 italic">Atendimento Exclusivo</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Navbar = ({ currentPage, setPage, isTransparent, onContactClick }: { currentPage: Page, setPage: (p: Page) => void, isTransparent: boolean, onContactClick: () => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links: { name: string, id: Page }[] = [
    { name: 'Início', id: 'home' },
    { name: 'Coleção', id: 'collection' },
    { name: 'Sobre', id: 'about' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${isTransparent ? 'bg-transparent py-8' : 'bg-white/90 backdrop-blur-md py-4 border-b border-black/5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={20} /> : <Menu size={20} className={isTransparent ? 'text-white' : 'text-black'} />}
        </button>

        {/* Desktop Navigation - Left */}
        <div className="hidden md:flex space-x-12 flex-1">
          {links.slice(0, 2).map((link) => (
            <button
              key={link.id}
              onClick={() => setPage(link.id)}
              className={isTransparent ? 'nav-link-white' : 'nav-link'}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Brand Logo */}
        <div className="flex-none text-center">
          <button onClick={() => setPage('home')} className={`text-2xl font-serif tracking-[0.4em] uppercase ${isTransparent ? 'text-white' : 'text-black'}`}>
            <span translate="no" className="notranslate">Ampoule</span>
          </button>
        </div>

        {/* Desktop Navigation - Right */}
        <div className="hidden md:flex space-x-12 flex-1 justify-end">
          {links.slice(2).map((link) => (
            <button
              key={link.id}
              onClick={() => setPage(link.id)}
              className={isTransparent ? 'nav-link-white' : 'nav-link'}
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={onContactClick}
            className={isTransparent ? 'nav-link-white' : 'nav-link'}
          >
            Contato
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-black/5 py-8 flex flex-col items-center space-y-6 md:hidden"
          >
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setPage(link.id);
                  setIsMenuOpen(false);
                }}
                className="nav-link text-black"
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => {
                onContactClick();
                setIsMenuOpen(false);
              }}
              className="nav-link text-black"
            >
              Contato
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onExplore }: { onExplore: () => void }) => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <motion.div 
        initial={{ scale: 1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 bg-[#2a1a0a]"
      >
        <picture className="w-full h-full">
          <source media="(max-width: 640px)" srcSet="https://lh3.googleusercontent.com/d/1FvZKBjj064yI9Y6EpKFWxZz7qC2HNKUw" />
          <source media="(max-width: 1024px)" srcSet="https://lh3.googleusercontent.com/d/1FvZKBjj064yI9Y6EpKFWxZz7qC2HNKUw" />
          <img 
            src="https://lh3.googleusercontent.com/d/1nIjeMR2PkUvckimwpRYvFwRGR0Hrsc1T" 
            alt="Ampoule Luxury Texture" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </picture>
      </motion.div>
      
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-white/60 text-[10px] uppercase tracking-[0.5em] mb-6"
        >
          Artes Colecionáveis
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="text-white text-5xl md:text-8xl font-serif mb-12 tracking-tight"
        >
          A Essência do <br /> <span className="italic">Raro</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <button 
            onClick={onExplore}
            className="px-10 py-4 border border-white/30 text-white text-[10px] uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all duration-500"
          >
            Explorar Coleção
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/60 to-transparent" />
      </motion.div>
    </section>
  );
};

const Collection = ({ setPage }: { setPage: (p: Page) => void }) => {
  const items = [
    { id: 1, name: "Defectio Solis Romae", image: "https://lh3.googleusercontent.com/d/1m6osQZQaGAeYoEozQiBdOF6nqRCgzZ5t", page: 'edition-defectio' as Page },
    { id: 2, name: "Apep", image: "https://picsum.photos/seed/apep-neutral/1200/1200?blur=8", page: null },
    { id: 3, name: "Court of Moons", image: "https://images.unsplash.com/photo-1615529328331-f8917597711f?q=80&w=800&auto=format&fit=crop", page: null },
  ];

  return (
    <section className="py-32 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-20 space-y-8 md:space-y-0">
          <div className="max-w-xl text-center md:text-left">
            <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-4 block">Curadoria Exclusiva</span>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight text-black">Coleção <br /> <span className="italic">Eclipse Riddles</span></h2>
          </div>
          <div className="flex space-x-8">
            <button className="text-[10px] uppercase tracking-[0.2em] border-b border-black pb-1">Todos</button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-y-24">
          {items.map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="group cursor-pointer"
              onClick={() => item.page && setPage(item.page)}
            >
              <div className="aspect-video overflow-hidden bg-paper mb-6 relative flex items-center justify-center">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover md:grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                {!item.page && (
                  <div className="absolute inset-0 bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <span className="text-black/80 text-[10px] uppercase tracking-[0.5em] font-medium bg-white/40 px-6 py-3 border border-white/50">Em Breve</span>
                  </div>
                )}
              </div>
              <div className="flex justify-between items-start opacity-60 group-hover:opacity-100 transition-opacity">
                <div>
                  <h3 className="font-serif text-lg mb-1">{item.name}</h3>
                  <p className="text-[10px] uppercase tracking-widest text-black/40">Edição Limitada</p>
                </div>
                {item.page && <ChevronRight size={16} className="mt-1" />}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EditionDefectioPage = ({ onContactClick, setPage }: { onContactClick: () => void, setPage: (p: Page) => void }) => {
  const desktopMedia = [
    { type: 'image', src: "https://lh3.googleusercontent.com/d/1m6osQZQaGAeYoEozQiBdOF6nqRCgzZ5t" },
    { type: 'image', src: "https://lh3.googleusercontent.com/d/1nIjeMR2PkUvckimwpRYvFwRGR0Hrsc1T" }
  ];

  const mobileMedia = [
    { type: 'image', src: "https://lh3.googleusercontent.com/d/1aKpf4NBFC4NR_xJ4piCP_jUkr7t9mNIq" },
    { type: 'image', src: "https://lh3.googleusercontent.com/d/1eTkNa5CBdJtpj9_ju_u4JpgVdQN0IGAm" },
    { type: 'image', src: "https://lh3.googleusercontent.com/d/1N18mFzH472UxxIGONXnc6llYdSaojfLH" }
  ];

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1280);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const media = isMobile ? mobileMedia : desktopMedia;

  const [currentIndex, setCurrentIndex] = useState(0);

  // Reset index if it goes out of bounds when resizing
  useEffect(() => {
    if (currentIndex >= media.length) {
      setCurrentIndex(0);
    }
  }, [media.length, currentIndex]);

  const nextMedia = () => {
    setCurrentIndex((prev) => (prev + 1) % media.length);
  };

  const prevMedia = () => {
    setCurrentIndex((prev) => (prev - 1 + media.length) % media.length);
  };

  const handleDragEnd = (e: any, { offset, velocity }: any) => {
    const swipe = offset.x;
    if (swipe < -50) {
      nextMedia();
    } else if (swipe > 50) {
      prevMedia();
    }
  };

  const currentItem = media[currentIndex];

  return (
    <section className="bg-white">
      {/* Big Photo Carousel */}
      <div className="w-full h-[60vh] md:h-[80vh] overflow-hidden relative group">
        <AnimatePresence mode="wait">
          {currentItem.type === 'image' ? (
            <motion.img 
              key={`img-${currentIndex}`}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
              src={currentItem.src} 
              alt={`Defectio Solis Romae - Vista ${currentIndex + 1}`} 
              className="w-full h-full object-cover cursor-grab active:cursor-grabbing"
              referrerPolicy="no-referrer"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
            />
          ) : (
            <motion.video
              key={`vid-${currentIndex}`}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
              src={currentItem.src}
              className="w-full h-full object-cover cursor-grab active:cursor-grabbing"
              autoPlay
              loop
              muted
              playsInline
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
            />
          )}
        </AnimatePresence>
        
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />

        {/* Navigation Buttons */}
        <div className="absolute inset-0 flex items-center justify-between px-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <button 
            onClick={prevMedia}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={nextMedia}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
          {media.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${idx === currentIndex ? 'bg-white w-8' : 'bg-white/30'}`}
            />
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-24">
        {/* Text Underneath */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-24"
        >
          <span className="text-gold text-[10px] uppercase tracking-[0.5em] mb-6 block">Edição Especial</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-12 leading-tight">Defectio Solis <br /> <span className="italic">Romae</span></h1>
          
          <div className="space-y-8 text-black/70 leading-relaxed font-light text-xl">
            <p>Primeira obra da coleção Eclipse Riddles, de Pedro Ca.V, Defectio Solis Romae nasce como uma paisagem silenciosa construída entre matéria, luz e tempo. A obra se organiza em camadas: na base, um campo profundo em linho marsala sustenta uma geografia formada por sete montanhas em linho natural, evocando as sete colinas que deram origem à cidade de Roma. Entre essas elevações surge o couro marsala, revelado pela luz que emerge discretamente debaixo das montanhas, criando uma topografia de sombras e profundidades. Acima dessa paisagem repousa a lua — um elemento móvel que atravessa o horizonte da obra e altera continuamente a percepção da cena, transformando a relação entre montanhas, vales e matéria.</p>
            <p>Inspirada nos eclipses que, na Roma imperial, eram frequentemente interpretados como sinais divinos, a obra dialoga com um fenômeno celeste registrado nos céus da cidade no século III. Naquele tempo, eclipses eram vistos como presságios capazes de perturbar a ordem do mundo e lançar inquietação sobre o império. Em Defectio Solis Romae, esse instante de suspensão é traduzido em forma e luz: um território onde paisagem, história e movimento se encontram, e onde a presença da lua redefine continuamente o equilíbrio entre revelação e silêncio.</p>
          </div>
        </motion.div>

        {/* Technical Specifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="bg-paper p-12 md:p-16 mb-24"
        >
          <h3 className="text-[10px] uppercase tracking-[0.4em] mb-12 text-black/40 border-b border-black/5 pb-4">Especificações Técnicas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end border-b border-black/5 pb-2 gap-1 sm:gap-4">
              <span className="text-[10px] uppercase tracking-widest text-black/40">Material</span>
              <span className="text-sm font-medium text-left sm:text-right">Couro Legítimo & Linho Puro</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end border-b border-black/5 pb-2 gap-1 sm:gap-4">
              <span className="text-[10px] uppercase tracking-widest text-black/40">Dimensões</span>
              <span className="text-sm font-medium text-left sm:text-right">25cm x 13cm</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end border-b border-black/5 pb-2 gap-1 sm:gap-4">
              <span className="text-[10px] uppercase tracking-widest text-black/40">Interatividade</span>
              <span className="text-sm font-medium text-left sm:text-right">Peça Móvel (Efeito Eclipse)</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end border-b border-black/5 pb-2 gap-1 sm:gap-4">
              <span className="text-[10px] uppercase tracking-widest text-black/40">Peso</span>
              <span className="text-sm font-medium text-left sm:text-right">~500g</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end border-b border-black/5 pb-2 gap-1 sm:gap-4">
              <span className="text-[10px] uppercase tracking-widest text-black/40">Edição</span>
              <span className="text-sm font-medium text-left sm:text-right">01 a 20 (Numerada e Assinada)</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end border-b border-black/5 pb-2 gap-1 sm:gap-4">
              <span className="text-[10px] uppercase tracking-widest text-black/40">Certificação</span>
              <span className="text-sm font-medium text-left sm:text-right">Certificado de Autenticidade Incluso</span>
            </div>

          </div>
        </motion.div>

        {/* Contact Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-center space-y-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <button 
              onClick={onContactClick}
              className="px-16 py-6 bg-black text-white text-[10px] uppercase tracking-[0.4em] hover:bg-gold transition-all duration-500 shadow-2xl"
            >
              Entre em Contato
            </button>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-black/30 italic">Peça disponível para aquisição privada</p>
        </motion.div>
      </div>
    </section>
  );
};

const About = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <section className="bg-paper py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-6 block">Nossa Herança</span>
              <h2 className="text-5xl md:text-7xl font-serif mb-12 leading-[1.1]"><span translate="no" className="notranslate">Ampoule</span>: <br /> Onde a Arte <br /> Encontra o <span className="italic text-gold">Legado</span></h2>
              <div className="space-y-6 text-black/70 leading-relaxed font-light">
                <p>A <span translate="no" className="notranslate">Ampoule</span> nasceu do desejo de preservar a beleza em sua forma mais pura. Cada peça em nossa coleção é mais do que um objeto; é um fragmento de história, meticulosamente selecionado para os paladares mais exigentes.</p>
                <p>Nossa filosofia reside no minimalismo luxuoso. Acreditamos que o verdadeiro prestígio não grita, mas sussurra através da qualidade impecável dos materiais e da visão artística sem concessões.</p>
              </div>
            </motion.div>
          </div>
          
          <div className="lg:col-span-7 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              className="relative z-10 aspect-[4/5] md:aspect-video overflow-hidden"
            >
              <img 
                src="https://drive.google.com/thumbnail?id=1LhNoYrwR5Wl_uCw0NaQewRG_f8p8IvbC&sz=w1200" 
                alt="Studio" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute -bottom-12 -right-12 z-20 hidden md:block w-72 aspect-square overflow-hidden border-[12px] border-paper"
            >
              <img 
                src="https://images.unsplash.com/photo-1581783898377-1c85bf937427?q=80&w=800&auto=format&fit=crop" 
                alt="Detail" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ onContactClick, setPage }: { onContactClick: () => void, setPage: (p: Page) => void }) => {
  return (
    <footer className="bg-black text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-serif tracking-[0.4em] uppercase mb-8"><span translate="no" className="notranslate">Ampoule</span></h2>
            <p className="text-white/40 text-xs leading-relaxed max-w-xs">Elevando o colecionismo ao patamar da alta costura artística. Peças únicas para legados eternos.</p>
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] mb-8 text-white/60">Navegação</h4>
            <ul className="space-y-4 text-xs text-white/40">
              <li><button onClick={() => setPage('collection')} className="hover:text-white transition-colors">Coleção</button></li>
              <li><button onClick={() => setPage('about')} className="hover:text-white transition-colors">História</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] mb-8 text-white/60">Contato</h4>
            <div className="flex space-x-6">
              <button onClick={onContactClick} className="text-white/40 hover:text-white transition-colors">
                <Instagram size={18} />
              </button>
              <button onClick={onContactClick} className="text-white/40 hover:text-white transition-colors">
                <Mail size={18} />
              </button>
              <button onClick={onContactClick} className="text-white/40 hover:text-white transition-colors">
                <MessageCircle size={18} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-[10px] text-white/20 uppercase tracking-widest">© 2026 <span translate="no" className="notranslate">Ampoule</span>. Todos os direitos reservados.</p>
          <p className="text-[10px] text-white/20 uppercase tracking-widest italic">Crafted with Excellence</p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [scrolled, setScrolled] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="min-h-screen">
      <Navbar 
        currentPage={page} 
        setPage={setPage} 
        isTransparent={page === 'home' && !scrolled} 
        onContactClick={() => setIsContactModalOpen(true)}
      />
      
      <main>
        <AnimatePresence mode="wait">
          {page === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Hero onExplore={() => setPage('collection')} />
              <section className="py-32 bg-white text-center px-6">
                <div className="max-w-3xl mx-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                  >
                    <span className="text-gold text-[10px] uppercase tracking-[0.4em] mb-6 block">O Manifesto</span>
                    <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">A arte não é apenas vista, <br /> ela é <span className="italic">sentida</span>.</h2>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-black/60">
                      <span>Peças Numeradas</span>
                      <span className="hidden sm:block text-gold/50 text-xs">•</span>
                      <span>Produção Limitada</span>
                      <span className="hidden sm:block text-gold/50 text-xs">•</span>
                      <span>Feitas à Mão no Brasil</span>
                    </div>

                    <p className="text-black/60 font-light leading-relaxed mb-12">Na <span translate="no" className="notranslate">Ampoule</span>, cada criação é um diálogo entre o passado e o futuro. Buscamos a perfeição no detalhe, a alma na matéria e a eternidade no instante.</p>
                    <button onClick={() => setPage('about')} className="text-[10px] uppercase tracking-[0.3em] border-b border-black pb-1 hover:text-gold hover:border-gold transition-all duration-300">Descubra Nossa História</button>
                  </motion.div>
                </div>
              </section>
              <Collection setPage={setPage} />
            </motion.div>
          )}

          {page === 'collection' && (
            <motion.div
              key="collection"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="pt-20"
            >
              <Collection setPage={setPage} />
            </motion.div>
          )}

          {page === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="pt-20"
            >
              <About setPage={setPage} />
              <section className="py-32 bg-white px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="text-center">
                    <h4 className="font-serif text-3xl mb-4 italic">Qualidade</h4>
                    <p className="text-xs text-black/50 leading-relaxed">Materiais nobres provenientes de fontes sustentáveis e éticas ao redor do globo.</p>
                  </div>
                  <div className="text-center">
                    <h4 className="font-serif text-3xl mb-4 italic">Exclusividade</h4>
                    <p className="text-xs text-black/50 leading-relaxed">Cada peça é numerada e acompanhada de um certificado de autenticidade digital e físico.</p>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {page === 'edition-defectio' && (
            <motion.div
              key="edition-defectio"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="pt-20"
            >
              <EditionDefectioPage onContactClick={() => setIsContactModalOpen(true)} setPage={setPage} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onContactClick={() => setIsContactModalOpen(true)} setPage={setPage} />

      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
    </div>
  );
}

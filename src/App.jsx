import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Instagram, 
  Facebook, 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  Sparkles, 
  ArrowRight,
  Menu,
  X,
  Navigation,
  Heart
} from 'lucide-react';

// --- DATOS DE SERVICIOS CON IMÁGENES ACTUALIZADAS Y VERIFICADAS ---
const SERVICES_DATA = {
  manos: [
    { 
      id: 1, 
      title: "Esmaltado Semipermanente", 
      price: "$8.000", 
      duration: "45 min", 
      description: "Limpieza profunda de cutículas combinado con un esmaltado de larga duración que mantiene el brillo por hasta 21 días.", 
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 2, 
      title: "Kapping Gel Fortificador", 
      price: "$10.500", 
      duration: "60 min", 
      description: "El tratamiento ideal si buscas dejar crecer tus uñas. Aplicamos una capa fina de gel que actúa como escudo protector.", 
      image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 3, 
      title: "Soft Gel / Press On", 
      price: "$14.000", 
      duration: "90 min", 
      description: "Extensiones completas con tips de gel de última generación. Acabado 100% natural, ligeras y súper resistentes.", 
      image: "https://http2.mlstatic.com/D_NQ_NP_613242-MLA54411204531_032023-O.webp" 
    },
    { 
      id: 4, 
      title: "Nail Art de Autor", 
      price: "$2.000+", 
      duration: "15 min", 
      description: "Desde francesitas modernas hasta diseños a mano alzada, cristales Swarovski y efectos chrome/holográficos.", 
      image: "https://www.bellezapura.com/wp-content/uploads/2017/03/IMG_7866-2-1200x900.jpg" 
    },
  ],
  pies: [
    { 
      id: 5, 
      title: "Belleza de Pies Tradicional", 
      price: "$9.000", 
      duration: "50 min", 
      description: "Un mimo necesario. Corte técnico, repujado de cutículas, torno suave para durezas y esmaltado tradicional.", 
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNN3HPjI6T7XxOgiDBab5NzI_zMYn9Is3DVA&s" 
    },
    { 
      id: 6, 
      title: "Spa de Pies Deluxe", 
      price: "$12.500", 
      duration: "70 min", 
      description: "La experiencia completa: exfoliación con sales marinas, máscara de fango hidratante, masajes relajantes y esmaltado.", 
      image: "https://thumbs.dreamstime.com/b/belleza-mujer-mojando-pies-en-spa-pedicure-center-primer-plano-de-sus-gris-taz%C3%B3n-agua-con-p%C3%A9talos-flotantes-lujo-detalle-los-la-214309952.jpg" 
    },
  ],
  cejas: [
    { 
      id: 7, 
      title: "Perfilado Visagismo", 
      price: "$5.000", 
      duration: "30 min", 
      description: "No es solo depilar. Diseñamos la ceja perfecta según la morfología de tu rostro usando pinza e hilo hindú.", 
      image: "https://euroestetica.cl/wp-content/uploads/2022/12/Diseno-sin-titulo-3.png" 
    },
    { 
      id: 8, 
      title: "Laminado (Brow Lamination)", 
      price: "$11.000", 
      duration: "45 min", 
      description: "Alisado del vello rebelde para dar un efecto de ceja más poblada, peinada y definida. Incluye perfilado.", 
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLk0Ve-WDMA5iYYvxlwgAenaSJdm3D8rDlBQ&s" 
    },
    { 
      id: 9, 
      title: "Henna Brows", 
      price: "$7.000", 
      duration: "40 min", 
      description: "Pigmentación natural sobre la piel y vello. Ideal para rellenar huecos y dar un efecto maquillaje tipo sombreado.", 
      image: "https://i.pinimg.com/736x/d3/f9/58/d3f9586475b9ace87fae3ba804fd0948.jpg" 
    },
  ],
  combos: [
    { 
      id: 10, 
      title: "Pack Total Beauty", 
      price: "$19.000", 
      oldPrice: "$22.000", 
      duration: "120 min", 
      description: "El favorito de todas. Esmaltado Semi Manos + Belleza de Pies Semi + Perfilado de Cejas.", 
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80", 
      isPromo: true 
    },
    { 
      id: 11, 
      title: "Combo Mirada", 
      price: "$15.000", 
      oldPrice: "$17.000", 
      duration: "60 min", 
      description: "Lifting de Pestañas + Laminado de Cejas + Tinte. Despierta con la mirada perfecta.", 
      image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80", 
      isPromo: true 
    },
  ]
};

// --- TIPS DE BELLEZA ---
const BEAUTY_TIPS = [
  { id: 1, title: "Hidratación es clave", text: "Aplica aceite de cutículas 2 veces al día para que tu esmaltado dure más tiempo intacto.", category: "Uñas" },
  { id: 2, title: "No arranques el esmalte", text: "Retirar el semipermanente arrancándolo daña capas de tu uña. Ven a retirarlo con nosotras.", category: "Cuidado" },
  { id: 3, title: "Cejas más tupidas", text: "Peina tus cejas con aceite de ricino todas las noches para estimular el crecimiento.", category: "Cejas" },
  { id: 4, title: "Protector solar", text: "Tus manos también envejecen. Usa protector solar antes de salir, especialmente después del servicio.", category: "Piel" },
];

// --- COMPONENTE: CANVAS ANIMADO DEL HEADER ---
const HeaderBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return; // Asegurar que el canvas existe
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    const particles = Array.from({ length: 20 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 60 + 20,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      color: `hsla(${Math.random() * 40 + 330}, 60%, 95%, 0.5)`
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Fondo con degradado muy sutil
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#fffcfc');
      gradient.addColorStop(1, '#fff1f2'); 
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -p.radius) p.x = canvas.width + p.radius;
        if (p.x > canvas.width + p.radius) p.x = -p.radius;
        if (p.y < -p.radius) p.y = canvas.height + p.radius;
        if (p.y > canvas.height + p.radius) p.y = -p.radius;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      animationFrameId = window.requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none" />;
};

// --- COMPONENTE: MODAL DE DETALLE ---
const ServiceModal = ({ service, onClose, onBook }) => {
  if (!service) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/80 backdrop-blur p-2 rounded-full z-10 hover:bg-white transition-colors"
          >
            <X className="w-5 h-5 text-stone-600" />
          </button>

          <div className="h-64 relative">
             <img 
              src={service.image} 
              alt={service.title} 
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="text-2xl font-light">{service.title}</h3>
              <p className="opacity-90 flex items-center gap-2 text-sm mt-1">
                <Clock className="w-4 h-4" /> {service.duration}
              </p>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <p className="text-stone-600 leading-relaxed mb-6 text-lg font-light">
              {service.description}
            </p>
            
            {service.isPromo && (
              <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 mb-6 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-rose-700">Este servicio incluye una hidratación extra de regalo esta semana.</p>
              </div>
            )}

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-stone-100">
              <div className="flex flex-col">
                {service.oldPrice && <span className="text-sm text-stone-400 line-through">{service.oldPrice}</span>}
                <span className="text-3xl font-light text-stone-900">{service.price}</span>
              </div>
              <button 
                onClick={() => onBook(service.title)}
                className="bg-stone-900 text-white px-8 py-3 rounded-full font-medium hover:bg-rose-500 transition-colors shadow-lg flex items-center gap-2"
              >
                Reservar Turno <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// --- COMPONENTE: WIDGET DE TIPS FLOTANTE ---
const BeautyTipsWidget = () => {
  const [currentTip, setCurrentTip] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % BEAUTY_TIPS.length);
    }, 6000); // Cambia cada 6 segundos
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-stone-100 border-y border-stone-200 py-3 overflow-hidden relative z-20">
      <div className="container mx-auto px-4 flex items-center justify-center gap-3">
        <Sparkles className="w-4 h-4 text-rose-400 animate-pulse" />
        <AnimatePresence mode='wait'>
          <motion.p
            key={currentTip}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-sm text-stone-600 font-medium text-center italic"
          >
            <span className="font-bold text-rose-500 not-italic bg-rose-100 px-2 py-0.5 rounded-full text-xs mr-2 uppercase tracking-wider">
              Tip #{currentTip + 1}
            </span>
            {BEAUTY_TIPS[currentTip].text}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
};

// --- COMPONENTE PRINCIPAL ---
export default function BeautySalonApp() {
  const [activeCategory, setActiveCategory] = useState('manos');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  
  // Scroll del Hero
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  // Scroll del Parallax Blog
  const blogRef = useRef(null);
  const { scrollYProgress: blogScrollY } = useScroll({
    target: blogRef,
    offset: ["start end", "end start"]
  });
  // La imagen se mueve un 20% en vertical mientras scrolleas, creando el efecto
  const blogParallaxY = useTransform(blogScrollY, [0, 1], ["-20%", "20%"]);


  // --- FUNCIÓN DE SCROLL SUAVE PERSONALIZADO ---
  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsMenuOpen(false);
  };

  const openWhatsApp = (serviceName = "") => {
    // Número con formato internacional (+5491124952866)
    const phone = "5491124952866"; 
    const text = serviceName 
      ? `Hola! Me interesa reservar un turno para: *${serviceName}*. Vi la web y me encantó.`
      : `Hola! Quisiera consultar por turnos disponibles.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const openGPS = () => {
    const address = "Av. Libertador 1234, Buenos Aires"; 
    const query = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  return (
    // ESTAS CLASES SON CRUCIALES PARA EL DISEÑO BASE
    <div className="font-sans text-slate-800 bg-stone-50 min-h-screen selection:bg-rose-200 overflow-x-hidden">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-lg border-b border-stone-100 z-50 shadow-sm transition-all duration-300">
        <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-stone-900 rounded-full flex items-center justify-center text-white">
              <span className="font-serif italic font-bold">L</span>
            </div>
            <span className="text-lg md:text-xl font-semibold tracking-widest uppercase text-stone-800 hidden sm:block">L'Esthétique</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-500 uppercase tracking-wide">
            <a 
              href="#servicios" 
              onClick={(e) => handleScroll(e, 'servicios')}
              className="hover:text-rose-500 transition-colors cursor-pointer"
            >
              Servicios
            </a>
            <a 
              href="#tips" 
              onClick={(e) => handleScroll(e, 'tips')}
              className="hover:text-rose-500 transition-colors cursor-pointer"
            >
              Blog & Tips
            </a>
            <a 
              href="#contacto" 
              onClick={(e) => handleScroll(e, 'contacto')}
              className="hover:text-rose-500 transition-colors cursor-pointer"
            >
              Contacto
            </a>
            <button 
              onClick={() => openWhatsApp()}
              className="bg-stone-900 text-white px-6 py-2.5 rounded-full hover:bg-stone-700 transition-all transform hover:scale-105 shadow-lg text-xs tracking-widest"
            >
              RESERVAR
            </button>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-stone-800">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "100vh" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white absolute top-full left-0 w-full overflow-hidden flex flex-col"
            >
              <div className="flex flex-col p-8 gap-6 text-center text-lg font-light h-full">
                <a 
                  href="#servicios" 
                  onClick={(e) => handleScroll(e, 'servicios')} 
                  className="py-2 text-stone-800 border-b border-stone-100"
                >
                  Servicios
                </a>
                <a 
                  href="#tips" 
                  onClick={(e) => handleScroll(e, 'tips')} 
                  className="py-2 text-stone-800 border-b border-stone-100"
                >
                  Tips de Cuidado
                </a>
                <a 
                  href="#contacto" 
                  onClick={(e) => handleScroll(e, 'contacto')} 
                  className="py-2 text-stone-800 border-b border-stone-100"
                >
                  Ubicación
                </a>
                <button onClick={() => { openWhatsApp(); setIsMenuOpen(false); }} className="bg-rose-400 text-white py-4 rounded-xl font-medium mt-4 shadow-xl">
                  Reservar ahora por WhatsApp
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden pt-16">
        <HeaderBackground />
        
        <motion.div 
          style={{ opacity, scale }}
          className="relative z-10 container mx-auto px-4 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 border border-stone-300 rounded-full text-[10px] md:text-xs tracking-[0.2em] text-stone-500 uppercase bg-white/60 backdrop-blur-md shadow-sm">
              <Star className="w-3 h-3 text-rose-400" /> Experiencia Premium
            </div>
            <h1 className="text-5xl md:text-8xl font-thin mb-6 text-stone-900 leading-[1.1] tracking-tight">
              Arte en tus <span className="font-serif italic text-rose-500 font-normal">detalles</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-500 mb-10 max-w-xl mx-auto font-light leading-relaxed">
              Especialistas en cuidado de uñas, pedicuría clínica y diseño de miradas. Un espacio donde la técnica y el relax se encuentran.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => openWhatsApp()}
                className="w-full sm:w-auto px-10 py-4 bg-stone-900 text-white rounded-full font-medium text-sm tracking-widest hover:bg-rose-500 transition-colors shadow-2xl flex items-center justify-center gap-3 uppercase"
              >
                Agendar Turno
              </button>
              <a 
                href="#servicios"
                onClick={(e) => handleScroll(e, 'servicios')}
                className="w-full sm:w-auto px-10 py-4 bg-white border border-stone-200 text-stone-800 rounded-full font-medium text-sm tracking-widest hover:bg-stone-50 transition-colors flex items-center justify-center gap-3 uppercase cursor-pointer"
              >
                Ver Menú
              </a>
            </div>
          </motion.div>
        </motion.div>
      </header>

      {/* --- WIDGET TIPS --- */}
      <BeautyTipsWidget />

      {/* --- SERVICIOS / CATEGORIAS --- */}
      <section id="servicios" className="py-20 md:py-32 bg-white relative z-10">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-light mb-6 text-stone-900">Nuestros Servicios</h2>
            <p className="text-stone-500 max-w-lg mx-auto text-lg font-light">Tratamientos personalizados diseñados para resaltar tu belleza natural.</p>
          </motion.div>

          {/* Categoría Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-16 sticky top-20 z-40 bg-white/90 backdrop-blur py-4 md:static md:bg-transparent md:py-0">
            {['manos', 'pies', 'cejas', 'combos'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-full text-xs md:text-sm font-bold uppercase tracking-widest transition-all duration-500 ${
                  activeCategory === cat 
                    ? 'bg-stone-900 text-white shadow-xl transform -translate-y-1' 
                    : 'bg-stone-50 text-stone-400 hover:bg-stone-100 border border-stone-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid de Servicios */}
          <motion.div 
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto"
          >
            {SERVICES_DATA[activeCategory].map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }} 
                onClick={() => setSelectedService(item)}
                className="group cursor-pointer"
              >
                {/* Card Imagen */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-6 bg-stone-200 shadow-sm">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80"; 
                    }}
                  />
                  {item.isPromo && (
                    <div className="absolute top-4 left-4 bg-rose-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                      Promo Semanal
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="bg-white/90 backdrop-blur px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      Ver Detalle
                    </span>
                  </div>
                </div>

                {/* Card Info */}
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-xl md:text-2xl font-light text-stone-900 group-hover:text-rose-500 transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-lg font-medium text-stone-800">{item.price}</span>
                </div>
                <p className="text-stone-500 font-light line-clamp-2 mb-4">{item.description}</p>
                <div className="flex items-center text-xs font-bold text-stone-400 uppercase tracking-wider gap-4">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.duration}</span>
                  <span className="flex items-center gap-1 text-rose-400 group-hover:translate-x-2 transition-transform">Reservar <ArrowRight className="w-3 h-3" /></span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- SECCIÓN DE TIPS CON PARALLAX --- */}
      <section id="tips" ref={blogRef} className="py-32 relative overflow-hidden">
        
        {/* Elemento de Fondo Parallax */}
        <motion.div 
          style={{ y: blogParallaxY }}
          className="absolute inset-0 w-full h-[140%] -top-[20%] z-0"
        >
           <img 
             src="https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=2000&auto=format&fit=crop" 
             alt="Spa Background" 
             className="w-full h-full object-cover"
           />
        </motion.div>

        {/* Capa blanca semi-transparente para legibilidad */}
        <div className="absolute inset-0 bg-white/85 backdrop-blur-[1px] z-0" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-rose-500 font-bold tracking-widest uppercase text-xs mb-2 block">Beauty Blog</span>
              <h2 className="text-3xl md:text-4xl font-light text-stone-900">Secretos de Expertas</h2>
            </div>
            <p className="text-stone-500 max-w-md text-sm md:text-right font-light">
              Tips diarios para mantener tus uñas, piel y cejas perfectas entre visita y visita.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BEAUTY_TIPS.map((tip, index) => (
              <motion.div
                key={tip.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-stone-200/50 hover:-translate-y-1"
              >
                <div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center text-rose-400 mb-6">
                  <Heart className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-3 block">{tip.category}</span>
                <h3 className="text-lg font-medium mb-3 text-stone-800">{tip.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed mb-4">
                  {tip.text}
                </p>
                <div className="w-8 h-0.5 bg-rose-200"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer id="contacto" className="bg-stone-950 text-stone-400 pt-24 pb-12 rounded-t-[3rem] relative z-10 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            
            {/* Brand */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-white">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-stone-950">
                  <span className="font-serif italic font-bold">L</span>
                </div>
                <span className="text-xl font-semibold uppercase tracking-wide">L'Esthétique</span>
              </div>
              <p className="text-sm leading-loose font-light">
                Elevando el estándar de belleza. Tu momento de relax y cuidado personal en un ambiente diseñado para ti.
              </p>
              <div className="flex gap-4 pt-2">
                <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                  <Facebook size={18} />
                </a>
              </div>
            </div>

            {/* Contacto */}
            <div>
              <h4 className="text-white font-medium mb-8 tracking-wider uppercase text-xs">Contacto Directo</h4>
              <ul className="space-y-6 text-sm font-light">
                <li className="flex items-start gap-4">
                  <Phone className="w-5 h-5 mt-1 text-stone-600" />
                  <div className="flex flex-col">
                    <a href="#" onClick={() => openWhatsApp()} className="hover:text-rose-400 transition-colors text-white text-lg">+54 9 11 2495-2866</a>
                    <span className="text-xs text-stone-600 mt-1">Lunes a Sábado 9:00 - 20:00hs</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 mt-1 text-stone-600" />
                  <span>
                    Av. Libertador 1234<br />
                    Buenos Aires, Argentina
                  </span>
                </li>
              </ul>
            </div>

            {/* Navegación GPS */}
            <div>
              <h4 className="text-white font-medium mb-8 tracking-wider uppercase text-xs">¿Cómo llegar?</h4>
              <p className="text-sm mb-6 font-light">
                Haz click para abrir tu GPS favorito y venir directo.
              </p>
              <button 
                onClick={openGPS}
                className="w-full py-4 bg-stone-800 text-white rounded-xl flex items-center justify-center gap-3 hover:bg-rose-600 transition-all group text-xs font-bold uppercase tracking-widest"
              >
                <Navigation className="w-4 h-4 group-hover:animate-pulse" />
                Abrir Mapa
              </button>
            </div>

             {/* Links */}
             <div>
              <h4 className="text-white font-medium mb-8 tracking-wider uppercase text-xs">Legal</h4>
              <ul className="space-y-4 text-sm font-light">
                <li><a href="#" className="hover:text-white transition-colors">Políticas de Cancelación</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Trabaja con nosotras</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-stone-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-600 font-light">
            <p>&copy; {new Date().getFullYear()} L'Esthétique. Todos los derechos reservados.</p>
            <p className="mt-2 md:mt-0">Diseñado con pasión y React.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button 
        onClick={() => openWhatsApp()}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 w-14 h-14 md:w-16 md:h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-40 hover:shadow-green-900/20"
        aria-label="Contactar por WhatsApp"
      >
        <Phone className="w-7 h-7 md:w-8 md:h-8" />
      </button>

      {/* MODAL POPUP */}
      <ServiceModal 
        service={selectedService} 
        onClose={() => setSelectedService(null)} 
        onBook={openWhatsApp}
      />

    </div>
  );
}
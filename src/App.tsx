/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  Wifi, 
  Waves, 
  Sparkles, 
  Utensils, 
  Dumbbell, 
  Menu, 
  X, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Twitter,
  ChevronRight,
  ArrowRight,
  Calendar,
  Users,
  BedDouble,
  LogOut
} from 'lucide-react';

// --- Constants ---
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1920",
  about: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
  room1: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800",
  room2: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&q=80&w=800",
  room3: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800",
  pool: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=600",
  spa: "https://images.unsplash.com/photo-1540555700478-4be2077e5e94?auto=format&fit=crop&q=80&w=600",
  dining: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600",
};

// --- Custom Components ---

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('.interactive') ||
        target.onclick
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className={`custom-cursor ${isHovering ? 'hovering' : ''}`}
      animate={{
        x: mousePosition.x - (isHovering ? 30 : 10),
        y: mousePosition.y - (isHovering ? 30 : 10),
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 300, mass: 0.5 }}
    />
  );
};

const SectionHeading = ({ title, subtitle, light = false }: { title: string; subtitle?: string; light?: boolean }) => (
  <div className="text-center mb-16 px-4">
    <motion.p
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4"
    >
      {subtitle}
    </motion.p>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
      className={`text-4xl md:text-5xl font-serif ${light ? 'text-white' : 'text-white'}`}
    >
      {title}
    </motion.h2>
    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: '80px' }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, duration: 0.8 }}
      className="h-1 bg-gold mx-auto mt-6"
    />
  </div>
);

// --- Sections ---

const Navbar = ({ onAuthOpen }: { onAuthOpen: (type: 'login' | 'signup') => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-dark py-4 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-serif tracking-tighter flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-black font-bold">G</div>
          <span className="hidden sm:inline-block font-bold">THE GOLDEN <span className="text-gold">CROWN</span></span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-gold transition-colors tracking-wide uppercase"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#booking" 
            className="px-6 py-2 bg-gold text-black rounded-full font-bold text-sm tracking-wide uppercase btn-bubble transition-transform hover:scale-105"
          >
            Book Now
          </a>
          <button 
            onClick={() => onAuthOpen('login')}
            className="p-2 border border-white/20 rounded-full hover:bg-white/10 transition-colors"
          >
            <Users size={18} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass-dark border-t border-white/10 lg:hidden p-8 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium hover:text-gold transition-colors tracking-wide uppercase border-b border-white/5 pb-2"
              >
                {link.name}
              </a>
            ))}
            <div className="flex gap-4 mt-4">
              <button 
                onClick={() => { setIsMobileMenuOpen(false); onAuthOpen('login'); }}
                className="flex-1 px-6 py-3 bg-white/10 rounded-xl font-bold uppercase text-sm tracking-wide border border-white/20"
              >
                Login
              </button>
              <button 
                onClick={() => { setIsMobileMenuOpen(false); onAuthOpen('signup'); }}
                className="flex-1 px-6 py-3 bg-gold text-black rounded-xl font-bold uppercase text-sm tracking-wide"
              >
                Signup
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with parallax effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${IMAGES.hero})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black z-10" />

      {/* Content */}
      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold font-medium tracking-[0.5em] uppercase mb-6 text-sm md:text-base">
            Escape to Paradise
          </p>
          <h1 className="text-5xl md:text-8xl font-serif mb-8 leading-tight">
            Welcome to <br />
            <span className="text-gradient-gold">The Golden Crown</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Experience Luxury, Comfort & Royal Living in the heart of serenity.
            Every stay is a story waiting to be told.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <motion.a 
              href="#rooms"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-gold text-black font-bold uppercase tracking-widest text-sm rounded-full btn-bubble flex items-center gap-2"
            >
              Explore Rooms <ArrowRight size={18} />
            </motion.a>
            <motion.a 
              href="#about"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 glass border border-white/20 text-white font-bold uppercase tracking-widest text-sm rounded-full flex items-center gap-2"
            >
              About Us <ChevronRight size={18} />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-60"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
        <div className="w-[1px] h-12 bg-gold/50" />
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-2 border-gold/20">
              <img src={IMAGES.about} alt="Hotel Interior" className="w-full h-auto" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold/10 blur-[100px] z-0" />
            <div className="absolute -top-6 -left-6 w-32 h-32 border-l-4 border-t-4 border-gold rounded-tl-3xl z-20 hidden md:block" />
            
            <div className="absolute -bottom-8 -left-8 glass p-6 z-20 hidden md:block shadow-xl">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-gold">25+</div>
                <div className="text-xs uppercase tracking-widest font-bold opacity-80">Years of <br /> Excellence</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4">Our Legacy</p>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 text-white">Sophistication and Hospitality Redefined</h2>
            <div className="space-y-6 text-white/70 leading-relaxed font-light">
              <p>
                Founded in 1999, The Golden Crown has been the pinnacle of luxury hosting. We believe that a hotel is more than just a place to sleep; it's a sanctuary where every detail is crafted for your comfort.
              </p>
              <p>
                Our team of dedicated professionals is committed to providing a personalized experience that exceeds all expectations. From our architectural grandeur to our Michelin-star cuisine, we invite you to immerse yourself in royal living.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold/10 rounded-xl text-gold"><Sparkles size={24} /></div>
                <div>
                  <h4 className="font-bold mb-1">Premium Quality</h4>
                  <p className="text-xs opacity-60">Handpicked amenities for you</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold/10 rounded-xl text-gold"><MapPin size={24} /></div>
                <div>
                  <h4 className="font-bold mb-1">Scenic Locations</h4>
                  <p className="text-xs opacity-60">Breath-taking views always</p>
                </div>
              </div>
            </div>

            <button className="mt-12 px-8 py-4 border border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300 font-bold uppercase text-xs tracking-widest rounded-xl">
              Learn More About Us
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

interface RoomCardProps {
  room: any;
  index: number;
}

const RoomCard = ({ room, index }: RoomCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.2 }}
    className="luxury-card glass-dark overflow-hidden rounded-3xl"
  >
    <div className="relative h-64 overflow-hidden group">
      <img 
        src={room.image} 
        alt={room.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-4 left-4 glass px-4 py-1 text-xs font-bold uppercase tracking-widest text-gold border border-gold/30">
        Best Seller
      </div>
      <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex items-center gap-1 text-gold">
          {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < room.rating ? "currentColor" : "none"} />)}
          <span className="text-white text-[10px] ml-2">({room.reviews} reviews)</span>
        </div>
      </div>
    </div>
    <div className="p-8">
      <h3 className="text-2xl font-serif mb-3 text-white">{room.name}</h3>
      <p className="text-white/60 text-sm mb-6 font-light leading-relaxed">
        {room.description}
      </p>
      
      <div className="flex flex-wrap gap-4 mb-8">
        {room.amenities.map((item: any, i: number) => (
          <div key={i} className="flex items-center gap-2 text-xs opacity-80 bg-white/5 px-2 py-1 rounded-lg">
            {item.icon} <span>{item.name}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div>
          <span className="text-gold text-2xl font-bold">${room.price}</span>
          <span className="text-white/40 text-xs uppercase tracking-widest ml-1">/ Night</span>
        </div>
        <button className="px-6 py-3 bg-gold text-black rounded-xl font-bold uppercase text-xs tracking-widest btn-bubble">
          Book Now
        </button>
      </div>
    </div>
  </motion.div>
);

const Rooms = () => {
  const roomsList = [
    {
      name: "Grand Royal Suite",
      image: IMAGES.room1,
      price: 850,
      rating: 5,
      reviews: 124,
      description: "Our signature suite featuring panoramic ocean views, private balcony, and king-size gold leaf detailed furniture.",
      amenities: [
        { name: "Ocean View", icon: <Waves size={14} /> },
        { name: "Free WiFi", icon: <Wifi size={14} /> },
        { name: "Mini Bar", icon: <Utensils size={14} /> },
      ]
    },
    {
      name: "Deluxe Twin Room",
      image: IMAGES.room2,
      price: 450,
      rating: 4,
      reviews: 89,
      description: "Perfect for family or friends, offering double beds with hand-stitched silk linens and a sophisticated workspace.",
      amenities: [
        { name: "City View", icon: <MapPin size={14} /> },
        { name: "Smart TV", icon: <BedDouble size={14} /> },
        { name: "24h Butler", icon: <Users size={14} /> },
      ]
    },
    {
      name: "Penthouse Sanctuary",
      image: IMAGES.room3,
      price: 1200,
      rating: 5,
      reviews: 45,
      description: "Ultimate privacy at the top floor with private pool, glass walls, and a dedicated personal chef service.",
      amenities: [
        { name: "Private Pool", icon: <Waves size={14} /> },
        { name: "Spa Bath", icon: <Sparkles size={14} /> },
        { name: "Gym Access", icon: <Dumbbell size={14} /> },
      ]
    },
  ];

  return (
    <section id="rooms" className="py-24 bg-black relative">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="container mx-auto px-6">
        <SectionHeading title="Luxury Accommodations" subtitle="Our Rooms" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
          {roomsList.map((room, idx) => (
            <RoomCard key={room.name} room={room} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const servicesList = [
    { icon: <Wifi />, name: "High-Speed WiFi", desc: "Stay connected with gigabit internet throughout the property." },
    { icon: <Waves />, name: "Infinity Pool", desc: "Temperature-controlled swimming pool with a stunning horizon view." },
    { icon: <Sparkles />, name: "Grand Spa", desc: "Traditional and modern therapies provided by certified specialists." },
    { icon: <Utensils />, name: "Royal Dining", desc: "Michelin-star restaurant serving exquisite global cuisines." },
    { icon: <Dumbbell />, name: "Fitness Center", desc: "Top-of-the-line equipment with professional personal trainers." },
    { icon: <BedDouble />, name: "Luxury Sleep", desc: "Ergonomic beds with high-thread-count Egyptian cotton." },
  ];

  return (
    <section id="services" className="py-24 bg-dark-bg">
      <div className="container mx-auto px-6">
        <SectionHeading title="World-Class Amenities" subtitle="Our Services" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {servicesList.map((service, idx) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-10 hover:border-gold/50 transition-all duration-500 interactive group"
            >
              <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-black transition-colors duration-500">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold mb-4 text-white uppercase tracking-wider">{service.name}</h4>
              <p className="text-white/60 text-sm leading-relaxed font-light">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const photos = [
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1535827841776-24afc1e255ac?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1564501025351-aa1535e86024?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?auto=format&fit=crop&q=80&w=800",
  ];

  return (
    <section id="gallery" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <SectionHeading title="Moments of Luxury" subtitle="Our Gallery" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {photos.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative aspect-square overflow-hidden rounded-3xl group cursor-pointer"
            >
              <img 
                src={src} 
                alt={`Gallery ${idx}`} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="p-4 bg-black/80 rounded-full text-gold scale-0 group-hover:scale-100 transition-transform duration-500">
                  <Star size={32} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const testimonials = [
    { name: "Johnathan Wick", role: "Business Traveler", rating: 5, text: "The attention to detail is mind-blowing. I've stayed in luxury hotels across 40 countries, but The Golden Crown truly feels like a royal residence." },
    { name: "Elena Gilbert", role: "Wedding Guest", rating: 5, text: "Everything was magical. The food was beyond spectacular and the spa experience left me feeling completely rejuvenated. Exceptional service!" },
    { name: "Marquis de Sade", role: "Food Critic", rating: 4, text: "The dining experience is 10/10. Michelin quality in a comfortable setting. The wine list is impressive and the staff's knowledge is flawless." },
  ];

  return (
    <section id="reviews" className="py-24 bg-dark-bg relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-gold/5 blur-[100px] rounded-full" />
      <div className="container mx-auto px-6">
        <SectionHeading title="What Our Guests Say" subtitle="Testimonials" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {testimonials.map((review, idx) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass p-10 relative flex flex-col justify-between interactive"
            >
              <div className="absolute -top-4 left-10 p-2 bg-gold text-black rounded-lg">
                <Star size={20} fill="currentColor" />
              </div>
              <p className="text-white/80 font-light italic leading-relaxed mb-8">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center font-bold text-gold">
                  {review.name[0]}
                </div>
                <div>
                  <h5 className="font-bold text-white tracking-wide">{review.name}</h5>
                  <p className="text-[10px] uppercase tracking-widest text-gold">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Booking = () => {
  return (
    <section id="booking" className="py-24 bg-black relative">
       <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto glass p-8 md:p-16 border-2 border-gold/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-serif mb-6 text-white uppercase tracking-tighter">Reservation</h2>
              <p className="text-white/60 mb-10 font-light leading-relaxed">
                Take the first step towards an unforgettable experience. Use our seamless booking system to secure your royal stay today.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-white/80">
                  <div className="p-3 bg-gold/20 text-gold rounded-full"><Phone size={20} /></div>
                  <div>
                    <p className="text-xs uppercase tracking-widest font-bold opacity-50">Call Us</p>
                    <p className="font-medium">+1 (234) 567 8910</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-white/80">
                  <div className="p-3 bg-gold/20 text-gold rounded-full"><Mail size={20} /></div>
                  <div>
                    <p className="text-xs uppercase tracking-widest font-bold opacity-50">Email Support</p>
                    <p className="font-medium">concierge@goldencrown.com</p>
                  </div>
                </div>
              </div>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold opacity-80">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" placeholder="e.g. James Bond" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold opacity-80">Room Type</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white/80 focus:outline-none focus:border-gold transition-colors">
                    <option>Grand Royal Suite</option>
                    <option>Deluxe Twin Room</option>
                    <option>Penthouse Sanctuary</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 relative">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold opacity-80">Check In</label>
                  <div className="absolute right-4 bottom-3 text-white/30 pointer-events-none"><Calendar size={18} /></div>
                  <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" />
                </div>
                <div className="space-y-2 relative">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold opacity-80">Check Out</label>
                  <div className="absolute right-4 bottom-3 text-white/30 pointer-events-none"><Calendar size={18} /></div>
                  <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold opacity-80">Guests</label>
                <input type="number" min="1" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" defaultValue="2" />
              </div>

              <button className="w-full py-4 bg-gold text-black font-bold uppercase tracking-[0.2em] text-sm rounded-xl btn-bubble mt-4 hover:scale-[1.02] active:scale-[0.98] transition-transform">
                Confirm Reservation
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 bg-dark-bg border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="text-2xl font-serif tracking-tighter flex items-center gap-2">
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-black font-bold">G</div>
              <span className="font-bold">THE <span className="text-gold">CROWN</span></span>
            </div>
            <p className="text-white/40 text-sm font-light leading-relaxed">
              Offering the finest luxury living experience since 1999. Your comfort is our royal command.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-black transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-black transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-white">Quick Links</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#rooms" className="hover:text-gold transition-colors">Room Types</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-white">Guest Services</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#" className="hover:text-gold transition-colors">Booking Guide</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Dining Reservation</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Spa Membership</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Private Events</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Sustainability</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-white">Contact Info</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li className="flex items-center gap-3"><MapPin size={16} className="text-gold" /> 123 Luxury Ave, Diamond Coast</li>
              <li className="flex items-center gap-3"><Phone size={16} className="text-gold" /> +1 (234) 567 8910</li>
              <li className="flex items-center gap-3"><Mail size={16} className="text-gold" /> hello@goldencrown.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest font-bold opacity-30">
          <p>&copy; 2024 The Golden Crown Hotel & Resort. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Authentication Modals ---

const AuthModal = ({ type, isOpen, onClose }: { type: 'login' | 'signup', isOpen: boolean, onClose: () => void }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md glass-dark p-10 border-gold/30 shadow-2xl"
        >
          <button onClick={onClose} className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors">
            <X size={24} />
          </button>
          
          <div className="text-center mb-8">
            <h3 className="text-3xl font-serif text-white mb-2">{type === 'login' ? 'Welcome Back' : 'Join the Royalty'}</h3>
            <p className="text-sm text-white/50">{type === 'login' ? 'Please enter your account details' : 'Create your account to start booking'}</p>
          </div>

          <div className="space-y-6">
            {type === 'signup' && (
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gold">Full Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" placeholder="Your Name" />
              </div>
            )}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gold">Email Address</label>
              <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" placeholder="email@example.com" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gold">Password</label>
              <input type="password" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" placeholder="••••••••" />
            </div>

            <button className="w-full py-4 bg-gold text-black font-bold uppercase tracking-widest text-xs rounded-xl btn-bubble shadow-lg shadow-gold/10">
              {type === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
            
            <div className="text-center text-xs text-white/40">
              {type === 'login' ? (
                <>Don't have an account? <button className="text-gold font-bold hover:underline">Sign Up</button></>
              ) : (
                <>Already have an account? <button className="text-gold font-bold hover:underline">Sign In</button></>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

// --- Main App Component ---

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [authType, setAuthType] = useState<'login' | 'signup' | null>(null);

  return (
    <div className="min-h-screen bg-black font-sans selection:bg-gold selection:text-black">
      <CustomCursor />
      
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gold z-[100] origin-left" 
        style={{ scaleX }} 
      />

      <Navbar onAuthOpen={(type) => setAuthType(type)} />

      <main>
        <Hero />
        <About />
        <Rooms />
        <Services />
        <Gallery />
        <Reviews />
        <Booking />
      </main>

      <Footer />

      <AuthModal 
        type={authType || 'login'} 
        isOpen={!!authType} 
        onClose={() => setAuthType(null)} 
      />
    </div>
  );
}

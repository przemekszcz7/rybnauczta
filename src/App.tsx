import { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  Fish, 
  Flame, 
  Package, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Set up the IntersectionObserver for scroll animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once animated, we don't need to observe it anymore
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-brand-dark text-brand-cream font-sans selection:bg-brand-gold selection:text-brand-dark overflow-x-hidden">
      
      {/* 2. NAWIGACJA — <header> / <nav> */}
      <header id="main-header" className="sticky top-0 w-full z-50 bg-brand-dark/90 backdrop-blur-md border-b border-brand-gold/40 transition duration-300">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="font-serif text-xl sm:text-2xl font-bold text-brand-gold tracking-[3px] hover:text-brand-gold-light transition duration-300 uppercase">
            Rybna Uczta
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#o-nas" className="font-sans text-xs uppercase tracking-[2px] font-semibold text-brand-cream hover:text-brand-gold transition duration-300">
              O nas
            </a>
            <a href="#oferta" className="font-sans text-xs uppercase tracking-[2px] font-semibold text-brand-cream hover:text-brand-gold transition duration-300">
              Oferta
            </a>
            <a href="#galeria" className="font-sans text-xs uppercase tracking-[2px] font-semibold text-brand-cream hover:text-brand-gold transition duration-300">
              Galeria
            </a>
            <a href="#kontakt" className="font-sans text-xs uppercase tracking-[2px] font-semibold text-brand-cream hover:text-brand-gold transition duration-300">
              Kontakt
            </a>
          </nav>

          {/* Hamburger Button for Mobile */}
          <button 
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-brand-cream hover:text-brand-gold p-1 transition duration-300 focus:outline-hidden"
            aria-label="Menu nawigacji"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown Menu */}
        {mobileMenuOpen && (
          <div id="mobile-menu-panel" className="md:hidden w-full bg-brand-dark border-b border-brand-gold/20 flex flex-col items-center py-6 gap-5 animate-fade-in-up">
            <a 
              href="#o-nas" 
              onClick={handleMobileLinkClick}
              className="font-sans text-sm uppercase tracking-[2px] font-bold text-brand-cream hover:text-brand-gold transition duration-300 py-1"
            >
              O nas
            </a>
            <a 
              href="#oferta" 
              onClick={handleMobileLinkClick}
              className="font-sans text-sm uppercase tracking-[2px] font-bold text-brand-cream hover:text-brand-gold transition duration-300 py-1"
            >
              Oferta
            </a>
            <a 
              href="#galeria" 
              onClick={handleMobileLinkClick}
              className="font-sans text-sm uppercase tracking-[2px] font-bold text-brand-cream hover:text-brand-gold transition duration-300 py-1"
            >
              Galeria
            </a>
            <a 
              href="#kontakt" 
              onClick={handleMobileLinkClick}
              className="font-sans text-sm uppercase tracking-[2px] font-bold text-brand-cream hover:text-brand-gold transition duration-300 py-1"
            >
              Kontakt
            </a>
          </div>
        )}
      </header>

      {/* 3. HERO — sekcja powitalna */}
      <section 
        id="hero"
        className="relative min-h-screen flex items-center justify-center pt-16 md:pt-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(11,31,42,0.65) 0%, rgba(11,31,42,0.85) 100%), url('https://i.ibb.co/VcnMLnhP/660456954-948982668090988-2907194330444148604-n.jpg')`
        }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center z-10 py-12">
          {/* Tag above title */}
          <span className="font-mono text-xs md:text-sm text-brand-gold tracking-[4px] uppercase block mb-3 animate-fade-in-up">
            — świeże i wędzone —
          </span>

          {/* Main Title */}
          <h1 className="font-serif text-[42px] sm:text-6xl md:text-[80px] font-bold text-brand-cream tracking-normal leading-[1.1] uppercase select-none animate-fade-in-up">
            Rybna Uczta
          </h1>

          {/* Subtitle */}
          <p className="font-sans text-lg sm:text-xl text-brand-steel max-w-2xl mx-auto mt-6 leading-relaxed animate-fade-in-up [animation-delay:0.2s]">
            Ryby prosto z natury. Wędzone tradycją, świeże każdego dnia.
          </p>

          {/* Two Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-10 animate-fade-in-up [animation-delay:0.4s]">
            {/* Call Action Button */}
            <a 
              href="tel:604168196" 
              className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold-light text-brand-dark px-8 py-4 text-[13px] font-semibold tracking-[2px] uppercase transition duration-300 flex items-center justify-center gap-2"
              style={{ borderRadius: '2px' }}
            >
              <Phone className="w-4 h-4" />
              Zadzwoń teraz
            </a>
            
            {/* Outline Offer Button */}
            <a 
              href="#oferta" 
              className="w-full sm:w-auto border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-dark px-8 py-[14px] text-[13px] font-semibold tracking-[2px] uppercase transition duration-300 flex items-center justify-center gap-2"
              style={{ borderRadius: '2px' }}
            >
              Nasza oferta
            </a>
          </div>
        </div>
      </section>

      {/* 4. PASEK INFORMACYJNY — między hero a ofertą */}
      <section id="info-bar" className="bg-brand-gold py-6 relative z-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-around items-center gap-6 text-brand-dark">
            
            {/* Address Info */}
            <div className="flex items-center gap-3 font-sans font-semibold text-sm uppercase tracking-wider text-center md:text-left">
              <MapPin className="w-5 h-5 shrink-0 text-brand-dark" />
              <span>Nowe Grochale 19, 05-155</span>
            </div>

            {/* Phone Info */}
            <a 
              href="tel:604168196" 
              className="flex items-center gap-3 font-sans font-semibold text-sm uppercase tracking-wider text-center md:text-left hover:opacity-80 transition duration-300"
            >
              <Phone className="w-5 h-5 shrink-0 text-brand-dark" />
              <span>604 168 196</span>
            </a>

            {/* Fish Info */}
            <div className="flex items-center gap-3 font-sans font-semibold text-sm uppercase tracking-wider text-center md:text-left">
              <Fish className="w-5 h-5 shrink-0 text-brand-dark" />
              <span>Ryby wędzone i świeże</span>
            </div>

          </div>
        </div>
      </section>

      {/* 5. SEKCJA „O NAS" — id="o-nas" */}
      <section id="o-nas" className="py-20 md:py-28 bg-brand-dark scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            
            {/* Left Column: Content */}
            <div className="reveal-on-scroll">
              <span className="font-mono text-xs text-brand-gold tracking-[3px] uppercase block mb-3">
                — kim jesteśmy —
              </span>
              <h2 className="font-serif text-3xl sm:text-[42px] font-bold text-brand-cream leading-tight">
                Pasja do ryb w każdym kawałku
              </h2>
              {/* Gold separator */}
              <div className="w-[60px] h-[2px] bg-brand-gold my-6"></div>
              
              <div className="space-y-4 font-sans text-brand-steel text-base sm:text-[17px] leading-relaxed">
                <p>
                  Rybna Uczta to rodzinna tradycja sprzedaży ryb w sercu Mazowsza. 
                  Oferujemy ryby wędzone metodą tradycyjną oraz świeże ryby w najwyższej jakości.
                </p>
                <p>
                  Każdy nasz produkt pochodzi ze sprawdzonych źródeł. Dbamy o to, 
                  aby trafił do Państwa w stanie idealnej świeżości — bo smak jest dla nas najważniejszy.
                </p>
              </div>
            </div>

            {/* Right Column: Image */}
            <div className="reveal-on-scroll [animation-delay:0.2s]">
              <div className="relative group">
                <img 
                  src="https://i.ibb.co/S4X9B3Tw/660097788-948982628090992-1921002672446299684-n.jpg"
                  alt="Wędzone ryby z tradycyjnej wędzarni Rybna Uczta"
                  className="w-full h-[300px] sm:h-[420px] md:h-[480px] object-cover border-[3px] border-brand-gold/30 rounded-xs relative z-10 transition duration-500 group-hover:border-brand-gold"
                />
                {/* Visual shadow block representing ruff-hewn authenticity */}
                <div className="absolute -inset-2 border border-brand-gold/10 -z-0 pointer-events-none translate-x-2 translate-y-2 group-hover:translate-x-1 group-hover:translate-y-1 transition duration-500"></div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. SEKCJA „OFERTA" — id="oferta" */}
      <section id="oferta" className="py-20 md:py-28 bg-brand-secondary scroll-mt-16 border-t border-b border-brand-gold/10">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto reveal-on-scroll">
            <span className="font-mono text-xs text-brand-gold tracking-[3px] uppercase block mb-3">
              — co oferujemy —
            </span>
            <h2 className="font-serif text-3xl sm:text-[48px] font-bold text-brand-cream">
              Nasza Oferta
            </h2>
            <p className="font-sans text-base sm:text-lg text-brand-steel mt-4">
              Starannie wyselekcjonowane ryby. Tradycyjne wędzenie. Zawsze świeże.
            </p>
          </div>

          {/* Offer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 md:mt-16">
            
            {/* Card 1 — Ryby Wędzone */}
            <div className="bg-white/[0.04] border border-brand-gold/20 rounded-[4px] p-8 md:p-10 hover:border-brand-gold hover:translate-y-[-4px] transition-all duration-300 flex flex-col justify-between relative group reveal-on-scroll">
              <div>
                <div className="w-12 h-12 bg-brand-dark/40 border border-brand-gold/30 rounded-xs flex items-center justify-center mb-6 group-hover:bg-brand-gold/10 transition duration-300">
                  <Flame className="w-6 h-6 text-brand-gold group-hover:scale-110 transition duration-300" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-brand-cream mb-4">
                  Ryby Wędzone
                </h3>
                <p className="font-sans text-sm text-brand-steel leading-relaxed mb-6">
                  Tradycyjnie wędzone na zimno i gorąco. Intensywny aromat, wyjątkowy smak. Idealne na każdą okazję.
                </p>
              </div>
              {/* Gold absolute accent line on bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold/40 group-hover:bg-brand-gold transition duration-300"></div>
            </div>

            {/* Card 2 — Ryby Świeże */}
            <div className="bg-white/[0.04] border border-brand-gold/20 rounded-[4px] p-8 md:p-10 hover:border-brand-gold hover:translate-y-[-4px] transition-all duration-300 flex flex-col justify-between relative group reveal-on-scroll [animation-delay:0.1s]">
              <div>
                <div className="w-12 h-12 bg-brand-dark/40 border border-brand-gold/30 rounded-xs flex items-center justify-center mb-6 group-hover:bg-brand-gold/10 transition duration-300">
                  <Fish className="w-6 h-6 text-brand-gold group-hover:scale-110 transition duration-300" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-brand-cream mb-4">
                  Ryby Świeże
                </h3>
                <p className="font-sans text-sm text-brand-steel leading-relaxed mb-6">
                  Dostępne na bieżąco, zawsze w najwyższej jakości. Sprowadzane ze sprawdzonych, certyfikowanych akwenów prosto do Twojego stołu.
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold/40 group-hover:bg-brand-gold transition duration-300"></div>
            </div>

            {/* Card 3 — Sprzedaż Lokalna */}
            <div className="bg-white/[0.04] border border-brand-gold/20 rounded-[4px] p-8 md:p-10 hover:border-brand-gold hover:translate-y-[-4px] transition-all duration-300 flex flex-col justify-between relative group reveal-on-scroll [animation-delay:0.2s]">
              <div>
                <div className="w-12 h-12 bg-brand-dark/40 border border-brand-gold/30 rounded-xs flex items-center justify-center mb-6 group-hover:bg-brand-gold/10 transition duration-300">
                  <Package className="w-6 h-6 text-brand-gold group-hover:scale-110 transition duration-300" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-brand-cream mb-4">
                  Sprzedaż Bezpośrednia
                </h3>
                <p className="font-sans text-sm text-brand-steel leading-relaxed mb-6">
                  Zapraszamy bezpośrednio do naszej stacjonarnej lokalizacji: Nowe Grochale 19. Dowiedz się więcej o aktualnej ofercie telefonicznie.
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold/40 group-hover:bg-brand-gold transition duration-300"></div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. GALERIA — id="galeria" */}
      <section id="galeria" className="py-20 md:py-28 bg-brand-dark scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto reveal-on-scroll mb-14">
            <span className="font-mono text-xs text-brand-gold tracking-[3px] uppercase block mb-3">
              — nasze produkty —
            </span>
            <h2 className="font-serif text-3xl sm:text-[48px] font-bold text-brand-cream">
              Galeria
            </h2>
          </div>

          {/* Grid of Images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-[1100px] mx-auto">
            
            {/* Image 1 */}
            <div className="relative overflow-hidden group border border-brand-gold/20 rounded-xs h-[320px] reveal-on-scroll">
              <img 
                src="https://i.ibb.co/VcnMLnhP/660456954-948982668090988-2907194330444148604-n.jpg"
                alt="Smakowity polski pstrąg i ryby wędzone w Rybna Uczta"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-gold/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>

            {/* Image 2 */}
            <div className="relative overflow-hidden group border border-brand-gold/20 rounded-xs h-[320px] reveal-on-scroll [animation-delay:0.1s]">
              <img 
                src="https://i.ibb.co/S4X9B3Tw/660097788-948982628090992-1921002672446299684-n.jpg"
                alt="Wędzenie tradycyjne drewnie liściastym sekcja wędzarni"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-gold/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>

            {/* Image 3 */}
            <div className="relative overflow-hidden group border border-brand-gold/20 rounded-xs h-[320px] reveal-on-scroll [animation-delay:0.2s]">
              <img 
                src="https://i.ibb.co/1fsZ7wyR/660506840-948982591424329-8317892317660356737-n.jpg"
                alt="Rybne przysmaki, świeże ryby z transportu lokalnego Nowe Grochale"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-gold/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. SEKCJA KONTAKT — id="kontakt" */}
      <section id="kontakt" className="py-20 md:py-28 bg-brand-secondary scroll-mt-16 border-t border-brand-gold/10">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto reveal-on-scroll mb-12 md:mb-16">
            <span className="font-mono text-xs text-brand-gold tracking-[3px] uppercase block mb-3">
              — odwiedź nas —
            </span>
            <h2 className="font-serif text-3xl sm:text-[48px] font-bold text-brand-cream">
              Kontakt i Lokalizacja
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
            
            {/* Left Column: Contact Data */}
            <div className="lg:col-span-5 space-y-8 reveal-on-scroll">
              
              {/* Address Item */}
              <div className="border-l-3 border-brand-gold pl-4">
                <span className="font-mono text-[11px] text-brand-gold uppercase tracking-[2px] block mb-1">
                  Adres
                </span>
                <p className="font-sans text-lg text-brand-cream font-medium">
                  Nowe Grochale 19, 05-155
                </p>
              </div>

              {/* Phone Item */}
              <div className="border-l-3 border-brand-gold pl-4">
                <span className="font-mono text-[11px] text-brand-gold uppercase tracking-[2px] block mb-1">
                  Telefon (Zadzwoń bezpośrednio)
                </span>
                <a 
                  href="tel:604168196" 
                  className="font-sans text-[22px] font-bold text-brand-cream hover:text-brand-gold transition duration-300 block mt-1"
                >
                  604 168 196
                </a>
              </div>

              {/* Facebook Social Media Item */}
              <div className="border-l-3 border-brand-gold pl-4">
                <span className="font-mono text-[11px] text-brand-gold uppercase tracking-[2px] block mb-2">
                  Social Media
                </span>
                <div>
                  <a 
                    href="https://www.facebook.com/profile.php?id=100089377906932"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-dark px-6 py-2.5 inline-flex items-center gap-2 tracking-[1px] text-xs font-semibold uppercase transition duration-300"
                    style={{ borderRadius: '2px' }}
                  >
                    Profil Facebook
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>

            {/* Right Column: Google Maps */}
            <div className="lg:col-span-7 reveal-on-scroll [animation-delay:0.2s]">
              <div className="relative pb-[56.25%] h-0 overflow-hidden border border-brand-gold/30 rounded-xs shadow-xl">
                <iframe 
                  src="https://maps.google.com/maps?q=Nowe%20Grochale%2019%2C%2005-155&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="absolute top-0 left-0 w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  title="Mapa wskazująca lokalizację Rybna Uczta Nowe Grochale 19"
                ></iframe>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-brand-footer py-10 border-t border-brand-gold/20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            {/* Copyright */}
            <p className="font-sans text-xs sm:text-sm text-brand-steel">
              © 2026 Rybna Uczta. Wszelkie prawa zastrzeżone.
            </p>
            {/* Short address snippet */}
            <p className="font-sans text-xs sm:text-sm text-brand-steel font-medium">
              Nowe Grochale 19 · 604 168 196
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}

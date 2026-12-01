import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Shield } from 'lucide-react';

interface HeroImage {
  src: string;
  /** object-position: where the subject of the tall portrait photo sits */
  focus: string;
  /** slow drift while the slide is on screen */
  motion: 'down' | 'up' | 'zoom';
  title: string;
  sub: string;
}

const SLIDE_MS = 6000;
const FADE_MS = 1200;

const HERO_IMAGES: HeroImage[] = [
  {
    src: '/BHC8.jpg',
    focus: '50% 30%',
    motion: 'down',
    title: 'Gothic Revival West Elevation',
    sub: 'Historic Judicial Quarter, Fort',
  },
  {
    src: '/BHC1.jpg',
    focus: '50% 30%',
    motion: 'down',
    title: 'Colonnaded Balconies & Chambers',
    sub: 'Advocates & Counsel Quarters',
  },
  {
    src: '/BHC2.jpg',
    focus: '50% 20%',
    motion: 'down',
    title: 'Historic Portico & Corridors',
    sub: 'Chambers of Legal Heritage',
  },
  {
    src: '/BHC3.jpg',
    focus: '50% 30%',
    motion: 'down',
    title: 'Architectural Vaults & Archways',
    sub: 'Bombay High Court Heritage',
  },
  {
    src: '/BHC4.jpg',
    focus: '50% 40%',
    motion: 'down',
    title: 'Carved Gothic Archways & Colonnades',
    sub: 'Architectural Heritage of Bombay Law',
  },
  {
    src: '/BHC5.jpg',
    focus: '50% 42%',
    motion: 'down',
    title: 'Courtroom Wings & Corridors',
    sub: 'Judicial Precinct Mumbai',
  },
  {
    src: '/BHC6.jpg',
    focus: '50% 50%',
    motion: 'zoom',
    title: 'Historic Spiral Staircase',
    sub: 'Library & Archival Halls',
  },
  {
    src: '/BHC7.jpg',
    focus: '50% 45%',
    motion: 'up',
    title: 'Gothic Windows & Stonework',
    sub: 'Facade & Architectural Detail',
  },
  {
    src: '/BHC9.jpg',
    focus: '50% 35%',
    motion: 'down',
    title: 'Fort Legal Precinct Quarters',
    sub: 'Mumbai High Court Environs',
  },
  {
    src: '/BHC10.jpg',
    focus: '50% 60%',
    motion: 'zoom',
    title: 'Stained Glass & High Ceilings',
    sub: 'Judicial Chambers & Halls',
  },
  {
    src: '/BHC11.jpg',
    focus: '50% 55%',
    motion: 'zoom',
    title: 'Verandahs & Historic Archways',
    sub: 'Advocates Walkways',
  },
  {
    src: '/BHC12.jpg',
    focus: '50% 60%',
    motion: 'up',
    title: 'Pillared Porticos & Stone Carvings',
    sub: 'Bombay Legal Landmark',
  },
  {
    src: '/BHC13.jpg',
    focus: '50% 30%',
    motion: 'down',
    title: 'Heritage Stairwells & Corridors',
    sub: 'Chambers of Justice',
  },
  {
    src: '/BHC14.jpg',
    focus: '50% 35%',
    motion: 'down',
    title: 'Gothic Arches & Quadrangle',
    sub: 'Fort Judicial District',
  },
  {
    src: '/BHC15.jpg',
    focus: '50% 30%',
    motion: 'down',
    title: 'Fort Legal Precinct Quadrangle',
    sub: 'Mumbai • Pune • Delhi Network',
  },
];

export const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [cycle, setCycle] = useState(0);

  const goTo = (next: number) => {
    const target = (next + HERO_IMAGES.length) % HERO_IMAGES.length;
    if (target === currentIndex) return;
    setPrevIndex(currentIndex);
    setCycle((c) => c + 1);
    setCurrentIndex(target);
  };

  // Auto-advance is driven by the progress bar's animation (see onAnimationEnd below),
  // so the bar and the slideshow always stay in step.

  // Warm the cache for the upcoming slide so cross-fades never flash
  useEffect(() => {
    const next = new Image();
    next.src = HERO_IMAGES[(currentIndex + 1) % HERO_IMAGES.length].src;
  }, [currentIndex]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const active = HERO_IMAGES[currentIndex];
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="about"
      className="relative z-20 w-full min-h-[620px] md:min-h-[680px] lg:min-h-[740px] flex items-center overflow-hidden bg-[#071E28] text-white"
    >
      {/* Auto-sliding full-bleed banner */}
      <div
        id="hero-background-image-container"
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        {HERO_IMAGES.map((img, idx) => {
          const isActive = idx === currentIndex;
          const isLeaving = idx === prevIndex;
          const animate = isActive || isLeaving;
          return (
            <div
              key={img.src}
              className="absolute inset-0 w-full h-full transition-opacity ease-in-out"
              style={{
                opacity: isActive ? 1 : 0,
                zIndex: isActive ? 1 : isLeaving ? 0 : -1,
                transitionDuration: `${FADE_MS}ms`,
              }}
            >
              {(animate || idx === (currentIndex + 1) % HERO_IMAGES.length) && (
                <img
                  key={isActive ? `active-${cycle}` : `idle-${idx}`}
                  src={img.src}
                  alt=""
                  draggable={false}
                  className={`absolute inset-x-0 top-0 w-full ${
                    img.motion === 'zoom' ? 'h-full' : 'h-[118%]'
                  } object-cover select-none will-change-transform ${
                    animate ? `hero-anim-${img.motion}` : ''
                  }`}
                  style={
                    {
                      objectPosition: img.focus,
                      '--hero-dur': `${SLIDE_MS + FADE_MS}ms`,
                    } as React.CSSProperties
                  }
                />
              )}
            </div>
          );
        })}

        {/* Readability: deep navy on the text side, photo stays vivid on the right */}
        <div
          id="hero-gradient-overlay"
          className="absolute inset-0 z-2 bg-gradient-to-r from-[#071E28]/95 via-[#071E28]/70 via-45% to-[#071E28]/15"
        />
        {/* Soft top shade under the header and bottom shade behind the slide controls */}
        <div className="absolute inset-x-0 top-0 h-40 z-2 bg-gradient-to-b from-[#071E28]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 z-2 bg-gradient-to-t from-[#071E28]/90 via-[#071E28]/40 to-transparent" />

        {/* Subtle radial ambient warmth */}
        <div className="absolute top-1/4 left-1/5 w-[500px] h-[350px] bg-[#D4AF60]/10 rounded-full blur-3xl pointer-events-none z-2" />

        {/* Bottom divider with warm gold hairline */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF60]/50 to-transparent z-3" />
      </div>

      {/* Slide caption, counter, arrows and progress */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-5 sm:pb-7">
          <div className="flex items-end justify-between gap-4">
            <div key={currentIndex} className="min-w-0 hero-caption-in hidden sm:block">
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E5C178] truncate">
                {active.sub}
              </p>
              <p className="font-serif text-sm text-[#FAF6EC]/90 truncate">{active.title}</p>
            </div>

            <div className="flex items-center gap-3 ml-auto shrink-0">
              <span className="font-mono text-xs tracking-widest text-[#FAF6EC]/80 tabular-nums">
                <span className="text-[#E5C178]">{pad(currentIndex + 1)}</span> / {pad(HERO_IMAGES.length)}
              </span>
            </div>
          </div>

          {/* Progress hairline for the current slide */}
          <div className="mt-4 h-[2px] w-full bg-white/15 overflow-hidden rounded-full">
            <div
              key={`${currentIndex}-${cycle}`}
              className="h-full bg-[#E5C178] hero-progress"
              onAnimationEnd={() => goTo(currentIndex + 1)}
              style={
                {
                  '--hero-dur': `${SLIDE_MS}ms`,
                } as React.CSSProperties
              }
            />
          </div>
        </div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 lg:pt-36 pb-28 sm:pb-32 w-full">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Institution Pre-title Badge */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0C3844]/95 border border-[#D4AF60]/60 rounded-xs mb-5 shadow-xs backdrop-blur-xs"
          >
            <Shield className="w-3.5 h-3.5 text-[#D4AF60] shrink-0" />
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-[#FAF6EC]">
              Bombay Litigation And Corporate Co.
            </span>
          </motion.div>

          {/* Main Headline with high-contrast typography */}
          <motion.h1
            id="hero-headline"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold text-[#FAF6EC] tracking-tight leading-[1.14] drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
          >
            Ahead of The Curve<br />
            <span className="text-[#E5C178]">Breaking New Ground</span>
          </motion.h1>

          {/* Subheading with Identity & Metro Offices */}
          <motion.div
            id="hero-subheading-block"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 mb-6"
          >
            <h2 className="text-base sm:text-lg md:text-xl font-bold uppercase tracking-wider text-[#D4AF60] font-serif drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]">
              PAN India Law Firm • Mumbai • Pune • Delhi
            </h2>
            <p className="text-sm sm:text-base text-[#D6E0E6] font-sans mt-2.5 max-w-xl leading-relaxed font-normal drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
              Advocates and corporate counsel providing trial-tested advocacy, corporate conveyancing, dispute resolution, and institutional advisory across India.
            </p>
          </motion.div>

          {/* Action Buttons: Area of Practise */}
          <motion.div
            id="hero-action-buttons"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3 sm:gap-4 mt-6"
          >
            <a
              id="hero-btn-practice"
              href="#practice"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('practice');
              }}
              className="px-6 sm:px-7 py-3 bg-[#9A7228] hover:bg-[#835F1E] text-white text-xs sm:text-sm font-semibold rounded-sm transition-all shadow-md flex items-center gap-2 group cursor-pointer border border-[#E5C178]/30"
            >
              <span>Area of Practise</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 text-[#FAF6EC]" />
            </a>

            <a
              id="hero-btn-contact"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('contact');
              }}
              className="px-5 sm:px-6 py-3 bg-[#0C3844]/90 hover:bg-[#104858] text-[#FAF6EC] border border-[#D4AF60]/50 text-xs sm:text-sm font-semibold rounded-sm transition-all flex items-center gap-2 cursor-pointer shadow-xs backdrop-blur-xs group"
            >
              <span>Engage Counsel</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 text-[#FAF6EC]" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

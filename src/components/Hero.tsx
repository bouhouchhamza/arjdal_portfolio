import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkWidth = () => {
      setIsDesktop(window.innerWidth >= 900);
    };
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  const stats = [
    { value: '+7', label: 'Years of Experience' },
    { value: '+60', label: 'Projects Delivered' },
    { value: '+3', label: 'Core Services' },
  ];

  return (
    <section 
      style={{
        height: '100vh',
        minHeight: '620px',
      }}
      className="w-full flex items-center pt-[70px] pb-10 hero-premium-bg"
    >
      
      {/* Inner layout container (width: 92%; height: 100%; margin: 0 auto) */}
      <div 
        style={{
          position: 'relative',
          width: '92%',
          height: '100%',
          margin: '0 auto',
          display: isDesktop ? 'grid' : 'flex',
          flexDirection: isDesktop ? undefined : 'column',
          gridTemplateColumns: isDesktop ? '28% 44% 28%' : undefined,
          gridTemplateRows: isDesktop ? '1fr auto 1fr' : undefined,
          alignItems: 'center',
          justifyContent: isDesktop ? undefined : 'center',
          zIndex: 10,
        }}
        className="gap-12 min-[900px]:gap-0 py-8 lg:py-0"
      >
        
        {/* ROW 1, COLUMN 1: Left Headline */}
        <div 
          style={{
            gridRow: isDesktop ? '1' : undefined,
            gridColumn: isDesktop ? '1' : undefined,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            height: isDesktop ? '100%' : 'auto',
          }}
          className="w-full pt-8 lg:pt-16"
        >
          <h1 
            className="font-anek tracking-tight text-[#D8D8D8] uppercase text-left"
            style={{
              fontSize: 'clamp(2rem, 3.4vw, 4.05rem)',
              lineHeight: '0.9',
              fontWeight: 300,
              maxWidth: isDesktop ? '30vw' : '100%',
            }}
          >
            The Way Your <br />
            Business Looks <br />
            <span className="text-white font-medium text-stroke-accent-solid">Changes</span> <br />
            Everything.
          </h1>
        </div>

        {/* ROW 2, COLUMN 1: Left View Work Button */}
        <div 
          style={{
            gridRow: isDesktop ? '2' : undefined,
            gridColumn: isDesktop ? '1' : undefined,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            height: isDesktop ? '100%' : 'auto',
          }}
          className="w-full py-4 min-[900px]:py-8"
        >
          <a
            href="#work"
            className="group flex items-center justify-center bg-[#DEF81D] hover:shadow-[0_0_20px_#DEF81D] transition-all duration-300 cursor-pointer"
            style={{
              width: 'clamp(90px, 8vw, 154px)',
              height: 'clamp(32px, 3vw, 51px)',
              borderRadius: '4px',
            }}
          >
            <span 
              className="font-dm font-semibold text-[#0B0B0B]"
              style={{ fontSize: 'clamp(0.55rem, 0.75vw, 0.9rem)' }}
            >
              View Work →
            </span>
          </a>
        </div>

        {/* ROW 3, COLUMN 1: Left Description */}
        <div 
          style={{
            gridRow: isDesktop ? '3' : undefined,
            gridColumn: isDesktop ? '1' : undefined,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            alignItems: 'flex-start',
            height: isDesktop ? '100%' : 'auto',
          }}
          className="w-full pb-8 lg:pb-16"
        >
          <div className="border-t border-white/10 pt-6 w-full" style={{ maxWidth: isDesktop ? '18vw' : '100%' }}>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-dm font-semibold text-[11px] leading-[19px] text-[#DEF81D] tracking-[2px] uppercase">
                THE STUDIO
              </span>
              <div className="w-8 h-[0.99px] bg-[#DEF81D]/30" />
            </div>
            <p 
              className="font-syne text-left"
              style={{
                fontSize: 'clamp(0.55rem, 0.7vw, 0.85rem)',
                lineHeight: '1.15',
                color: 'rgba(255,255,255,0.42)',
              }}
            >
              helping businesses across Africa, Europe, and the MENA region build identities, digital experiences, and visual systems that perform across markets.
            </p>
          </div>
        </div>

        {/* COLUMN 2: Center Glowing Circle Centerpiece (Spans rows 1-3 to remain perfectly centered) */}
        <div 
          style={{
            gridRow: isDesktop ? '1 / span 3' : undefined,
            gridColumn: isDesktop ? '2' : undefined,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
          }}
          className="w-full py-8 min-[900px]:py-0"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-full bg-transparent flex items-center justify-center relative cursor-pointer group"
            style={{
              width: 'clamp(260px, 24vw, 380px)',
              height: 'clamp(260px, 24vw, 380px)',
              border: 'clamp(7px, 0.7vw, 12px) solid white',
              boxShadow: '0 0 24px rgba(255,255,255,0.95), 0 0 55px rgba(255,255,255,0.55), 0 0 95px rgba(255,255,255,0.25)',
            }}
          >
            {/* Ambient Spinning Ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-white/5 animate-spin-slow pointer-events-none" />

            {/* Glowing Text overlay */}
            <span 
              className="glowing-circle-logo transition-transform duration-500 group-hover:scale-105 select-none"
            >
              BPLstudios
            </span>
          </motion.div>
        </div>

        {/* ROW 1, COLUMN 3: Right Stats + Founder Info */}
        <div 
          style={{
            gridRow: isDesktop ? '1' : undefined,
            gridColumn: isDesktop ? '3' : undefined,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: isDesktop ? 'flex-end' : 'flex-start',
            height: isDesktop ? '100%' : 'auto',
          }}
          className="w-full pt-8 lg:pt-16 gap-6"
        >
          {/* Stats Row */}
          <div 
            style={{
              display: 'flex',
              gap: 'clamp(14px, 1.5vw, 28px)',
              justifyContent: isDesktop ? 'flex-end' : 'flex-start',
            }}
            className="w-full"
          >
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col" style={{ alignItems: isDesktop ? 'flex-end' : 'flex-start' }}>
                <span 
                  className="font-anek font-semibold text-[#C1CBCC]"
                  style={{
                    fontSize: 'clamp(1.6rem, 2.6vw, 3.2rem)',
                    lineHeight: '0.9',
                  }}
                >
                  {stat.value}
                </span>
                <span 
                  className="font-dm text-white uppercase mt-1 tracking-wider whitespace-nowrap"
                  style={{ fontSize: 'clamp(0.45rem, 0.5vw, 0.6rem)', lineHeight: '1.2' }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Founder text */}
          <p 
            className="font-syne text-[rgba(255,255,255,0.46)] tracking-wide"
            style={{
              fontSize: 'clamp(0.75rem, 1.25vw, 1.5rem)',
              lineHeight: '1',
              maxWidth: isDesktop ? '22vw' : '100%',
              textAlign: isDesktop ? 'right' : 'left',
            }}
          >
            I'm Ahmed Arjdal, a designer and co-founder based in Agadir
          </p>
        </div>

        {/* ROW 2, COLUMN 3: Right Contact Us Button */}
        <div 
          style={{
            gridRow: isDesktop ? '2' : undefined,
            gridColumn: isDesktop ? '3' : undefined,
            display: 'flex',
            alignItems: 'center',
            justifyContent: isDesktop ? 'flex-end' : 'flex-start',
            height: isDesktop ? '100%' : 'auto',
          }}
          className="w-full py-4 min-[900px]:py-8"
        >
          <a
            href="#contact"
            className="group flex flex-row justify-center items-center gap-[10px] bg-transparent rounded-[4px] border border-[#DEF81D] hover:bg-[#DEF81D]/5 transition-all duration-300 cursor-pointer"
            style={{
              width: 'clamp(90px, 6.5vw, 123px)',
              height: 'clamp(32px, 3vw, 52px)',
              padding: '14px',
              boxSizing: 'border-box',
            }}
          >
            <span 
              className="font-dm font-semibold text-[#F5F2EC] flex items-center justify-center whitespace-nowrap"
              style={{ fontSize: 'clamp(0.55rem, 0.75vw, 0.9rem)' }}
            >
              Contact us →
            </span>
          </a>
        </div>

        {/* ROW 3, COLUMN 3: Right Description */}
        <div 
          style={{
            gridRow: isDesktop ? '3' : undefined,
            gridColumn: isDesktop ? '3' : undefined,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            alignItems: isDesktop ? 'flex-end' : 'flex-start',
            height: isDesktop ? '100%' : 'auto',
          }}
          className="w-full pb-8 lg:pb-16"
        >
          <div className="border-t border-white/10 pt-6 w-full flex flex-col" style={{ maxWidth: isDesktop ? '22vw' : '100%', alignItems: isDesktop ? 'flex-end' : 'flex-start' }}>
            <p 
              className="font-syne text-white"
              style={{
                fontSize: 'clamp(0.75rem, 1.25vw, 1.5rem)',
                lineHeight: '1.15',
                textAlign: isDesktop ? 'right' : 'left',
              }}
            >
              Every project is approached with precision, intention, and a commitment to creating work that doesn't just look good, but performs.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

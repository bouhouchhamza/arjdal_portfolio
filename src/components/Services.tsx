import { useState, useRef, useEffect } from 'react';

interface Service {
  id: string;
  name: string;
  bg: string;
  num: string;
}

export default function Services() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const [cardOffset, setCardOffset] = useState(358);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(true);

  const services: Service[] = [
    {
      id: 'uxui',
      name: 'UX/UI Design',
      bg: 'linear-gradient(160deg,#1137ff 0%,#1236d8 48%,#8fa0ff 100%)',
      num: '01',
    },
    {
      id: 'graphic',
      name: 'Graphic Design',
      bg: 'linear-gradient(160deg,#ff4a00 0%,#ff6b00 55%,#ff9c1a 100%)',
      num: '02',
    },
    {
      id: 'direction',
      name: 'Art Direction',
      bg: 'linear-gradient(160deg,#8d958c 0%,#6f786f 50%,#b8beb6 100%)',
      num: '03',
    },
    {
      id: 'marketing',
      name: 'Marketing',
      bg: 'linear-gradient(160deg,#7567c9 0%,#4c77d8 55%,#11d6ff 100%)',
      num: '04',
    },
    {
      id: 'support',
      name: 'Support',
      bg: 'linear-gradient(160deg,#111111 0%,#222222 55%,#333333 100%)',
      num: '05',
    },
  ];

  useEffect(() => {
    const checkWidth = () => {
      setIsDesktop(window.innerWidth >= 900);
    };
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  useEffect(() => {
    const updateOffset = () => {
      if (scrollRef.current && scrollRef.current.firstElementChild) {
        setCardOffset(scrollRef.current.firstElementChild.clientWidth + 20); // Card width + 20px gap
      }
    };
    updateOffset();
    window.addEventListener('resize', updateOffset);
    return () => window.removeEventListener('resize', updateOffset);
  }, [currentIndex, isDesktop]);

  const handleNext = () => {
    if (currentIndex < services.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  // Mouse Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartX.current;
    setDragOffset(deltaX);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const threshold = 65;
    if (dragOffset < -threshold && currentIndex < services.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else if (dragOffset > threshold && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
    setDragOffset(0);
  };

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    dragStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - dragStartX.current;
    setDragOffset(deltaX);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const threshold = 65;
    if (dragOffset < -threshold && currentIndex < services.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else if (dragOffset > threshold && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
    setDragOffset(0);
  };

  return (
    <section
      id="services"
      style={{
        height: 'auto',
        background: '#030303',
        overflow: 'hidden',
        borderTop: '1px solid rgba(255,255,255,0.12)',
        borderBottom: '1px solid rgba(255,255,255,0.12)',
        boxSizing: 'border-box',
        paddingTop: isDesktop ? '130px' : '40px',
        paddingBottom: isDesktop ? '180px' : '60px',
      }}
      className="w-full flex items-center"
    >
      <div
        className="mx-auto flex flex-col justify-center w-full"
        style={{
          width: 'min(92%, 1700px)',
          boxSizing: 'border-box',
        }}
      >
        {/* Symmetrical Premium Section Intro Block */}
        <div 
          className="section-intro" 
          style={{ 
            marginLeft: isDesktop ? '8%' : '0px', 
            width: isDesktop ? 'calc(100% - 8%)' : '100%',
            marginBottom: '0px',
          }}
        >
          <div className="section-intro-left">
            <div className="section-intro-label">
              <span className="section-intro-line" />
              <span>SERVICES</span>
            </div>
            <h2 className="section-intro-title">What we do</h2>
          </div>
          <div 
            className="section-intro-right"
            style={{
              alignSelf: isDesktop ? 'flex-start' : 'auto',
              alignItems: 'flex-start',
              paddingTop: isDesktop ? '28px' : '0px',
            }}
          >
            <p className="section-intro-p">
              We build direction, visual clarity, and high-impact digital experiences. Our services are curated to bring luxury, minimal, and premium aesthetics to global startups and brands.
            </p>
          </div>
        </div>

        {/* Cards Area with Relative positioning */}
        <div
          className="cards-area"
          style={{
            position: 'relative',
            marginTop: isDesktop ? '80px' : '20px',
            display: 'flex',
            alignItems: 'flex-start',
            width: '100%',
          }}
        >
          {/* Viewport Wrapper */}
          <div
            style={{
              marginLeft: isDesktop ? '8%' : '0px',
              width: isDesktop ? 'calc(100% - 8%)' : '100%',
              overflow: 'hidden',
            }}
          >
            {/* Sliding Cards Track */}
            <div
              ref={scrollRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              style={{
                display: 'flex',
                gap: '20px',
                transition: isDragging ? 'none' : 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
                transform: `translateX(calc(-${currentIndex * cardOffset}px + ${dragOffset}px))`,
                cursor: isDragging ? 'grabbing' : 'grab',
                touchAction: 'pan-y',
                width: 'max-content',
              }}
            >
              {services.map((service) => (
                /* Card Column wrapper */
                <div
                  key={service.id}
                  className="flex flex-col flex-shrink-0 text-left animate-none"
                  style={{
                    width: isDesktop ? 'clamp(260px, 338px, 338px)' : 'calc(100vw - 48px)',
                  }}
                >
                  {/* Card itself */}
                  <div
                    className="w-full relative overflow-hidden flex flex-col items-center group select-none"
                    style={{
                      height: isDesktop
                        ? 'clamp(300px, 405px, 405px)'
                        : '420px',
                      borderRadius: '4px',
                      background: service.bg,
                    }}
                  >
                    {/* Subtle Luxury Gradient Overlay */}
                    <div
                      className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/50 pointer-events-none"
                      style={{ zIndex: 1 }}
                    />

                    {/* Small Icon Top-Left */}
                    {service.id === 'uxui' && (
                      <svg
                        className="absolute w-[10px] h-[10px] text-white/80"
                        viewBox="0 0 100 100"
                        fill="currentColor"
                        style={{ top: '18px', left: '18px', zIndex: 10 }}
                      >
                        <polygon points="50,10 90,50 50,90 10,50" />
                      </svg>
                    )}

                    {service.id === 'graphic' && (
                      <svg
                        className="absolute w-[9px] h-[9px] text-white/80"
                        viewBox="0 0 100 100"
                        fill="currentColor"
                        style={{ top: '18px', left: '18px', zIndex: 10 }}
                      >
                        <rect x="10" y="10" width="80" height="80" />
                      </svg>
                    )}

                    {service.id === 'direction' && (
                      <svg
                        className="absolute w-[10px] h-[10px] text-white/80"
                        viewBox="0 0 100 100"
                        fill="currentColor"
                        style={{ top: '18px', left: '18px', zIndex: 10 }}
                      >
                        <polygon points="50,5 90,25 90,75 50,95 10,75 10,25" />
                      </svg>
                    )}

                    {service.id === 'marketing' && (
                      <svg
                        className="absolute w-[10px] h-[10px] text-white/80"
                        viewBox="0 0 100 100"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        style={{ top: '18px', left: '18px', zIndex: 10 }}
                      >
                        <circle cx="50" cy="50" r="40" />
                        <line x1="50" y1="50" x2="80" y2="20" />
                      </svg>
                    )}

                    {service.id === 'support' && (
                      <svg
                        className="absolute w-[10px] h-[10px] text-white/80"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        style={{ top: '18px', left: '18px', zIndex: 10 }}
                      >
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                      </svg>
                    )}

                    {/* Service Title centered near top */}
                    <h3
                      className="absolute font-syne text-white text-center w-full px-4"
                      style={{
                        top: '36px',
                        left: 0,
                        fontSize: 'clamp(22px, 1.68vw, 35px)',
                        fontWeight: 500,
                        lineHeight: '1',
                        letterSpacing: '-0.06em',
                        zIndex: 10,
                      }}
                    >
                      {service.name}
                    </h3>

                    {/* Decorative Card Mockups / Vector Shapes based on card ID */}
                    {service.id === 'uxui' && (
                      <>
                        <svg className="absolute bottom-0 left-0 w-full h-[45%] opacity-70 text-white/50 pointer-events-none" viewBox="0 0 100 50" fill="none" stroke="currentColor" strokeWidth="1" style={{ zIndex: 3 }}>
                          <path d="M 0 35 Q 25 15, 50 30 T 100 20" stroke="white" strokeWidth="1.2" />
                          <circle cx="50" cy="30" r="2.8" fill="#DEF81D" stroke="white" strokeWidth="0.8" />
                        </svg>
                        
                        <div className="absolute text-white font-syne select-none text-left" style={{ bottom: '68px', left: '22px', zIndex: 10 }}>
                          <span className="text-[7.5px] opacity-50 block uppercase tracking-wider font-dm">Monthly Users</span>
                          <span className="text-[21px] font-bold tracking-tighter leading-none">12,552</span>
                        </div>

                        <div className="absolute text-white/40 font-dm text-[7px] uppercase tracking-widest select-none" style={{ bottom: '18px', left: '22px', zIndex: 10, display: 'flex', gap: '22px' }}>
                          <span>Apr</span>
                          <span>May</span>
                        </div>
                      </>
                    )}

                    {service.id === 'graphic' && (
                      <>
                        <svg className="absolute inset-0 w-full h-full opacity-10 text-white/40 pointer-events-none" style={{ zIndex: 2 }}>
                          <defs>
                            <pattern id="grid-pattern" width="18" height="18" patternUnits="userSpaceOnUse">
                              <path d="M 18 0 L 0 0 0 18" fill="none" stroke="currentColor" strokeWidth="0.5" />
                            </pattern>
                          </defs>
                          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
                        </svg>

                        <div
                          className="absolute bg-[#0C0C0C] shadow-2xl overflow-hidden"
                          style={{
                            bottom: '-34px',
                            right: '-19px',
                            width: '135px',
                            height: '202px',
                            borderRadius: '18px',
                            border: '3px solid #1C1C1F',
                            transform: 'rotate(-12deg)',
                            zIndex: 5,
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10" />
                          
                          <div
                            className="absolute flex items-center justify-center shadow-lg"
                            style={{
                              top: '22px',
                              left: '22px',
                              width: '33px',
                              height: '33px',
                              borderRadius: '8px',
                              background: 'linear-gradient(135deg, #ff4a00, #ff9c1a)',
                            }}
                          >
                            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                              <line x1="9" y1="9" x2="15" y2="15" />
                              <line x1="15" y1="9" x2="9" y2="15" />
                            </svg>
                          </div>

                          <div className="absolute font-dm text-[6px] text-white/30 uppercase tracking-widest text-left" style={{ bottom: '18px', left: '18px' }}>
                            <span>BPLAN OS</span>
                          </div>
                        </div>
                      </>
                    )}

                    {service.id === 'direction' && (
                      <>
                        <svg className="absolute w-full h-[25%] opacity-20 text-white pointer-events-none" viewBox="0 0 100 20" fill="none" stroke="currentColor" strokeWidth="0.75" style={{ top: '42%', zIndex: 3 }}>
                          <path d="M 0 10 C 30 -5, 40 25, 70 10 C 85 2, 95 18, 100 10" />
                        </svg>

                        <div className="absolute w-[80%] flex flex-col gap-2" style={{ bottom: '30px', left: '10%', zIndex: 5 }}>
                          <div
                            className="px-3 py-2 flex items-center justify-between border border-white/10"
                            style={{
                              background: 'rgba(255, 255, 255, 0.08)',
                              backdropFilter: 'blur(10px)',
                              WebkitBackdropFilter: 'blur(10px)',
                              borderRadius: '6px',
                              transform: 'translateY(-4px)',
                            }}
                          >
                            <span className="font-syne text-[9px] font-semibold text-white uppercase tracking-wider">Consultation</span>
                            <span className="font-dm text-[7px] text-white/50 font-bold">01</span>
                          </div>
                          
                          <div
                            className="px-3 py-2 flex items-center justify-between border border-white/10"
                            style={{
                              background: 'rgba(255, 255, 255, 0.08)',
                              backdropFilter: 'blur(10px)',
                              WebkitBackdropFilter: 'blur(10px)',
                              borderRadius: '6px',
                              transform: 'translateX(8px) translateY(-2px)',
                            }}
                          >
                            <span className="font-syne text-[9px] font-semibold text-white uppercase tracking-wider">Project Support</span>
                            <span className="font-dm text-[7px] text-white/50 font-bold">02</span>
                          </div>
                        </div>

                        <div
                          className="absolute flex items-center justify-center bg-white/20 border border-white/20 rounded-full cursor-pointer hover:bg-white/30 transition-colors"
                          style={{
                            top: '38%',
                            right: '22px',
                            width: '26px',
                            height: '26px',
                            zIndex: 10,
                          }}
                        >
                          <svg className="w-2.5 h-2.5 text-white fill-white ml-0.5" viewBox="0 0 24 24">
                            <polygon points="5,3 19,12 5,21" />
                          </svg>
                        </div>
                      </>
                    )}

                    {service.id === 'marketing' && (
                      <>
                        <div
                          className="absolute rounded-full border border-white/10"
                          style={{
                            width: '150px',
                            height: '150px',
                            bottom: '-34px',
                            left: '-34px',
                            background: 'radial-gradient(circle at center, rgba(17, 214, 255, 0.25), transparent 75%)',
                            backdropFilter: 'blur(8px)',
                            WebkitBackdropFilter: 'blur(8px)',
                            zIndex: 3,
                          }}
                        />
                        <svg className="absolute bottom-6 right-6 w-18 h-18 opacity-25 text-white" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" style={{ zIndex: 4 }}>
                          <line x1="10" y1="90" x2="90" y2="90" />
                          <path d="M 10 70 L 30 50 L 50 65 L 90 20" strokeWidth="2" />
                          <circle cx="90" cy="20" r="3" fill="#DEF81D" stroke="none" />
                        </svg>
                      </>
                    )}

                    {service.id === 'support' && (
                      <div
                        className="absolute border border-white/5"
                        style={{
                          bottom: '26px',
                          width: '85%',
                          height: '128px',
                          background: 'rgba(255, 255, 255, 0.02)',
                          borderRadius: '6px',
                          padding: '12px',
                          boxSizing: 'border-box',
                          zIndex: 5,
                        }}
                      >
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="font-dm text-[6px] text-white/40 uppercase tracking-wider">System Status</span>
                          <span className="w-1 h-1 rounded-full bg-[#DEF81D] animate-pulse" />
                        </div>
                        <div className="w-full bg-white/5 h-[0.5px] mb-2.5" />
                        <div className="flex flex-col gap-1.5">
                          <div className="flex justify-between text-[6px] text-white/60">
                            <span>Load balancer</span>
                            <span>99.9%</span>
                          </div>
                          <div className="w-full bg-white/10 h-0.5 rounded-full overflow-hidden">
                            <div className="bg-[#DEF81D] h-full" style={{ width: '99.9%' }} />
                          </div>
                          
                          <div className="flex justify-between text-[6px] text-white/60 mt-0.5">
                            <span>Memory usage</span>
                            <span>42%</span>
                          </div>
                          <div className="w-full bg-white/10 h-0.5 rounded-full overflow-hidden">
                            <div className="bg-white/40 h-full" style={{ width: '42%' }} />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Small labels/details inside card at the very bottom */}
                    <div
                      className="absolute flex items-center justify-between w-full px-5"
                      style={{
                        bottom: '16px',
                        fontFamily: 'DM Sans, sans-serif',
                        fontSize: '6px',
                        color: 'rgba(255,255,255,0.4)',
                        letterSpacing: '1px',
                        zIndex: 10,
                      }}
                    >
                      <span>BPLAN DESIGN</span>
                      <span>[ {service.num} ]</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Symmetrical Left Previous Button centered relative to cards height (Y = 202.5px) */}
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="absolute z-20 flex items-center justify-center transition-all duration-300 hover:bg-[#222] active:scale-95 disabled:opacity-20 cursor-pointer text-[#FFFFFF] font-dm border-none select-none"
            style={{
              left: isDesktop ? '110px' : '2%',
              top: isDesktop ? '202.5px' : '210px',
              transform: 'translateY(-50%)',
              width: '56px',
              height: '56px',
              background: '#1C1C1F',
              borderRadius: '4px',
              fontSize: '18px',
              lineHeight: 1,
              opacity: 0.85,
            }}
            aria-label="Previous service card"
          >
            ‹
          </button>
        </div>

        {/* Bottom Footer Row with Centered Text descriptions and Y-aligned Right Next Button */}
        <div
          className="services-footer"
          style={{
            marginLeft: isDesktop ? '8%' : '0px',
            width: isDesktop ? 'calc(100% - 8%)' : '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '32px',
            boxSizing: 'border-box',
            position: 'relative',
            paddingRight: '2%',
          }}
        >
          {/* Services Texts container */}
          <div
            className="services-texts"
            style={{
              display: 'flex',
              gap: '20px',
              flexGrow: 1,
              flexDirection: isDesktop ? 'row' : 'column',
            }}
          >
            {/* Left text block under first card */}
            <p
              style={{
                width: isDesktop ? '338px' : '100%',
                fontFamily: 'Syne, sans-serif',
                fontWeight: 500,
                fontSize: '12px',
                lineHeight: '1',
                letterSpacing: '-0.03em',
                color: 'rgba(197,197,197,0.65)',
                textAlign: 'left',
                flexShrink: 0,
              }}
            >
              ability to craft digital products that not only meet<br />
              but exceed the expectations of our clients.<br />
              We pride ourselves on our
            </p>

            {/* Right text block under second card */}
            <p
              style={{
                width: isDesktop ? '338px' : '100%',
                fontFamily: 'Syne, sans-serif',
                fontWeight: 500,
                fontSize: '12px',
                lineHeight: '1',
                letterSpacing: '-0.03em',
                color: 'rgba(197,197,197,0.65)',
                textAlign: 'left',
                flexShrink: 0,
              }}
            >
              With a wealth of experience and expertise in<br />
              the field of digital product development, we<br />
              understand how to design user-friendly<br />
              interfaces that captivate and engage audiences.
            </p>
          </div>

          {/* Right Next Button Y-aligned with text */}
          <button
            onClick={handleNext}
            disabled={currentIndex === services.length - 1}
            className="services-next flex items-center justify-center transition-all duration-300 hover:brightness-110 active:scale-95 disabled:opacity-20 cursor-pointer text-[#030303] font-dm border-none select-none font-bold shrink-0 animate-none"
            style={{
              width: '56px',
              height: '56px',
              background: '#DEF81D',
              borderRadius: '4px',
              fontSize: '18px',
              lineHeight: 1,
            }}
            aria-label="Next service card"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

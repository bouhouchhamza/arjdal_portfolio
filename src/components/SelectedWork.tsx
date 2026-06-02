import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BentoProject {
  id: string;
  name: string;
  bgUrl: string;
  tile1Url: string;
  tile2Url: string;
  tile3Bg: string;
  tile3Text: string;
  paletteColors: string[];
  tile5Bg: string;
  tile6Bg: string;
  logoSymbol: string;
  logoName: string;
  accentBg: string;
  logoColor: string;
}

export default function SelectedWork() {
  const [activeProject, setActiveProject] = useState<string>('majourneys');
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkWidth = () => {
      setIsDesktop(window.innerWidth >= 900);
    };
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  const projects: BentoProject[] = [
    {
      id: 'majourneys',
      name: 'MAJOURNEYS',
      bgUrl: 'https://images.unsplash.com/photo-1547234935-80c7145ec969?q=80&w=1200&auto=format&fit=crop',
      tile1Url: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=400&auto=format&fit=crop',
      tile2Url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=600&auto=format&fit=crop',
      tile3Bg: '#040033',
      tile3Text: 'Journey with us',
      paletteColors: ['#040033', '#C58B37', '#FFDEAD', '#FFFFFF'],
      tile5Bg: 'linear-gradient(135deg, #a87c43 0%, #684820 100%)',
      tile6Bg: '#040036',
      logoSymbol: 'mj',
      logoName: 'Majourneys',
      accentBg: '#C58B37',
      logoColor: '#C58B37',
    },
    {
      id: 'salama',
      name: 'SALAMA',
      bgUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop',
      tile1Url: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop',
      tile2Url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=600&auto=format&fit=crop',
      tile3Bg: '#0d2416',
      tile3Text: 'Care with us',
      paletteColors: ['#0A2216', '#34D399', '#A7F3D0', '#FFFFFF'],
      tile5Bg: 'linear-gradient(135deg, #059669 0%, #064E3B 100%)',
      tile6Bg: '#0A2216',
      logoSymbol: 'sl',
      logoName: 'Salama',
      accentBg: '#34d399',
      logoColor: '#34D399',
    },
    {
      id: 'lexieum',
      name: 'LEXIEUM',
      bgUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop',
      tile1Url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop',
      tile2Url: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=600&auto=format&fit=crop',
      tile3Bg: '#1e1e1e',
      tile3Text: 'Defend with us',
      paletteColors: ['#1A1A1A', '#C58B37', '#E5E7EB', '#FFFFFF'],
      tile5Bg: 'linear-gradient(135deg, #B58543 0%, #3A2B15 100%)',
      tile6Bg: '#1C1C1F',
      logoSymbol: 'lx',
      logoName: 'Lexieum',
      accentBg: '#C58B37',
      logoColor: '#C58B37',
    },
    {
      id: 'abrirbat',
      name: 'ABRIRBAT',
      bgUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
      tile1Url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
      tile2Url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=600&auto=format&fit=crop',
      tile3Bg: '#1c1324',
      tile3Text: 'Build with us',
      paletteColors: ['#1C1324', '#A78BFA', '#D8B4FE', '#FFFFFF'],
      tile5Bg: 'linear-gradient(135deg, #6D28D9 0%, #31105E 100%)',
      tile6Bg: '#160D1E',
      logoSymbol: 'ab',
      logoName: 'Abrirbat',
      accentBg: '#a78bfa',
      logoColor: '#A78BFA',
    },
    {
      id: 'stream',
      name: 'STREAM N..',
      bgUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
      tile1Url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop',
      tile2Url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=600&auto=format&fit=crop',
      tile3Bg: '#041021',
      tile3Text: 'Stream with us',
      paletteColors: ['#041021', '#38BDF8', '#7DD3FC', '#FFFFFF'],
      tile5Bg: 'linear-gradient(135deg, #0284C7 0%, #0369A1 100%)',
      tile6Bg: '#050F1B',
      logoSymbol: 'st',
      logoName: 'Stream',
      accentBg: '#38bdf8',
      logoColor: '#38BDF8',
    },
    {
      id: 'polo-red',
      name: 'POLO RED',
      bgUrl: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1200&auto=format&fit=crop',
      tile1Url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
      tile2Url: 'https://images.unsplash.com/photo-1550537687-c91072c4792d?q=80&w=600&auto=format&fit=crop',
      tile3Bg: '#300303',
      tile3Text: 'Feel with us',
      paletteColors: ['#300303', '#F87171', '#FCA5A5', '#FFFFFF'],
      tile5Bg: 'linear-gradient(135deg, #DC2626 0%, #7F1D1D 100%)',
      tile6Bg: '#240303',
      logoSymbol: 'pr',
      logoName: 'Polo Red',
      accentBg: '#f87171',
      logoColor: '#F87171',
    },
  ];

  const currentProject = projects.find(p => p.id === activeProject) || projects[0];

  return (
    <section 
      id="work" 
      className="w-full bg-[#030303]"
      style={{
        border: '1px solid rgba(255,255,255,0.12)',
        paddingTop: isDesktop ? '4vw' : '40px',
        paddingBottom: isDesktop ? '4vw' : '40px',
        boxSizing: 'border-box',
      }}
    >
      <div 
        style={{
          width: '100%',
          paddingLeft: 'var(--page-x)',
          paddingRight: '0px',
          boxSizing: 'border-box',
        }}
        className="projects-container"
      >
        {/* Header Block placed outside the grid for clean vertical flow */}
        <div 
          style={{
            marginBottom: isDesktop ? '2vw' : '20px',
          }}
          className="flex flex-col items-start gap-1 projects-header"
        >
          <div className="flex items-center gap-2">
            <div className="w-5 h-[1px] bg-[#D8D8D8]/60" />
            <span 
              className="font-dm font-medium text-[#D8D8D8]/60 tracking-[1.5px] uppercase"
              style={{ fontSize: 'clamp(6px, 0.45vw, 9px)' }}
            >
              SELECTED WORK
            </span>
          </div>
          <h2 
            className="font-anek text-[#D8D8D8]"
            style={{ 
              fontWeight: 300,
              fontSize: 'clamp(24px, 2vw, 42px)',
              lineHeight: '0.95',
            }}
          >
            Projects
          </h2>
        </div>

        {/* Grid container with exact visual proportions */}
        <div 
          style={{
            display: isDesktop ? 'grid' : 'flex',
            flexDirection: isDesktop ? undefined : 'column',
            gridTemplateColumns: isDesktop ? '1fr auto' : undefined,
            columnGap: isDesktop ? '4%' : undefined,
            rowGap: isDesktop ? undefined : '30px',
            alignItems: 'start',
            width: '100%',
          }}
          className="projects-grid"
        >
          
          {/* LEFT: Project Visual (occupies 1fr on desktop) */}
          <div 
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
            className="project-visual"
          >
            <motion.div 
              whileHover={{ scale: 1.002 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full overflow-hidden relative cursor-pointer"
              style={{
                height: isDesktop ? 'clamp(260px, 28vw, 420px)' : 'auto',
                aspectRatio: isDesktop ? undefined : '16 / 9',
                width: '100%',
                borderRadius: 0,
              }}
            >
              {/* Cover Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center pointer-events-none"
                style={{ 
                  backgroundImage: `linear-gradient(180deg, #0C0C0C 0%, rgba(0, 0, 0, 0) 50%, #0C0C0C 100%), url(${currentProject.bgUrl})`,
                }}
              />
              <div className="absolute inset-0 bg-black/40 pointer-events-none" />

              {/* Centered Dark Bento Mockup Card */}
              <div 
                className="absolute p-[1.5%] grid grid-cols-[2fr_1.1fr] gap-[1.5%] shadow-2xl z-10 overflow-hidden"
                style={{
                  left: '6%',
                  top: '15%',
                  width: '88%',
                  height: '58%',
                  borderRadius: '10px',
                  background: '#0C0C0CEE',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                }}
              >
                {/* Ambient glow matching project theme */}
                <div 
                  className="absolute inset-0 opacity-15 blur-[40px] pointer-events-none transition-all duration-700"
                  style={{
                    background: `radial-gradient(circle at center, ${currentProject.accentBg}, transparent 70%)`
                  }}
                />

                <AnimatePresence mode="wait">
                  {/* Left Half: Sub-Bento Grid of 4 Tiles */}
                  <motion.div 
                    key={`left-${activeProject}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-[1fr_2fr] grid-rows-[1fr_0.45fr] gap-[8px] h-full"
                  >
                    {/* Tile 1 (top-left): Mascot mockup */}
                    <div 
                      className="bg-[#E9E9E9] rounded-[6px] bg-cover bg-center shadow-sm"
                      style={{ backgroundImage: `url(${currentProject.tile1Url})` }}
                    />
                    
                    {/* Tile 2 (top-right): Dunes landscape */}
                    <div 
                      className="bg-[#E9E9E9] rounded-[6px] bg-cover bg-center shadow-sm"
                      style={{ backgroundImage: `url(${currentProject.tile2Url})` }}
                    />

                    {/* Tile 4 (bottom-left): Slogan badge + custom flask SVG */}
                    <div 
                      className="rounded-[6px] px-2 py-1 flex items-center justify-between shadow-sm relative overflow-hidden"
                      style={{ 
                        backgroundColor: currentProject.tile3Bg,
                        transform: 'rotate(-0.72deg)'
                      }}
                    >
                      <div className="flex flex-col text-left justify-center z-10 select-none">
                        <span 
                          className="text-white text-[1.4vw] md:text-[10px] lg:text-[12px] font-normal leading-tight mix-blend-color-dodge whitespace-nowrap"
                          style={{ fontFamily: 'Aclonica, sans-serif', letterSpacing: '0.05em' }}
                        >
                          Journey
                        </span>
                      </div>
                      
                      {/* Minimalist flask/bottle vector SVG */}
                      <svg className="w-4 h-4 text-white/80 z-10 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6m-5 0v3m4-3v3M6 9h12v11a2 2 0 01-2 2H8a2 2 0 01-2-2V9zm3 0c0-1.5 1-3 3-3s3 1.5 3 3" />
                      </svg>
                    </div>

                    {/* Tile 5 (bottom-right): Color Palette vertical stripes */}
                    <div 
                      className="bg-[#E9E9E9] rounded-[6px] overflow-hidden flex shadow-sm"
                      style={{ border: `2px solid ${currentProject.paletteColors[0]}` }}
                    >
                      {currentProject.paletteColors.map((color, cIdx) => (
                        <div 
                          key={cIdx} 
                          style={{ backgroundColor: color }}
                          className="flex-grow h-full"
                        />
                      ))}
                    </div>

                  </motion.div>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  {/* Right Half: Tile 3 (large right logo card - spans full height) */}
                  <motion.div 
                    key={`right-${activeProject}`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-[6px] flex flex-col items-center justify-center relative overflow-hidden shadow-sm h-full"
                    style={{ backgroundColor: currentProject.tile6Bg }}
                  >
                    {/* Background image overlay with opacity */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-45 mix-blend-overlay"
                      style={{ backgroundImage: `url(${currentProject.bgUrl})` }}
                    />
                    
                    {/* Centered debossed circle */}
                    <div 
                      className="w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center relative shadow-inner"
                      style={{ 
                        border: `2px solid ${currentProject.logoColor}`,
                        background: '#0C0C0C',
                        boxShadow: `0 0 10px ${currentProject.logoColor}50`
                      }}
                    >
                      <span 
                        className="text-white text-sm md:text-md font-bold select-none uppercase tracking-tighter"
                        style={{ 
                          fontFamily: 'Aclonica, sans-serif',
                          textShadow: `0 0 6px ${currentProject.logoColor}`
                        }}
                      >
                        {currentProject.logoSymbol}
                      </span>
                    </div>

                    <span 
                      className="font-aclonica font-bold tracking-[2px] uppercase mt-2 select-none"
                      style={{ 
                        fontSize: 'clamp(6px, 0.75vw, 10px)',
                        lineHeight: '14px',
                        background: 'linear-gradient(1.57deg, #C58B37 28.88%, #FFDEAD 65.01%, #E6B975 76.24%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {currentProject.logoName}
                    </span>
                  </motion.div>
                </AnimatePresence>

              </div>
            </motion.div>

            {/* Bottom Paragraph Description - aligned exactly to bottom-right corner of image */}
            <p 
              className="font-syne font-medium text-[#C5C5C5]"
              style={{
                width: isDesktop ? '370px' : '100%',
                marginLeft: isDesktop ? 'auto' : '0px',
                marginTop: isDesktop ? '24px' : '12px',
                fontSize: isDesktop ? '20px' : '14px',
                lineHeight: isDesktop ? '20px' : '1.3',
                textAlign: isDesktop ? 'right' : 'left',
              }}
            >
              From brand identity to product interfaces everything your business needs to look and work at its best.
            </p>
          </div>

          {/* RIGHT: Project names list + Action Button (aligns exactly with BPLAN Copyright watermark columns) */}
          <aside 
            style={{
              height: 'auto',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
              alignSelf: 'start',
              width: isDesktop ? '376.07px' : '100%',
              marginLeft: isDesktop ? 'auto' : '0px',
              marginRight: isDesktop ? 'var(--page-x)' : '0px',
            }}
            className="project-list"
          >
            {/* Interactive Vertical List */}
            <div 
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: isDesktop ? '12px' : '6px',
              }}
              className="w-full"
            >
              {projects.map((project) => {
                const isActive = project.id === activeProject;
                return (
                  <button
                    key={project.id}
                    onClick={() => setActiveProject(project.id)}
                    className="w-full text-left uppercase transition-all duration-300 relative group flex items-center"
                    style={{
                      fontFamily: 'Anek Devanagari, sans-serif',
                      fontWeight: 300,
                      fontSize: isDesktop ? '33.6px' : '19.2px',
                      lineHeight: '1.05',
                      maxWidth: isDesktop ? '380px' : '100%',
                    }}
                  >
                    {/* Hover Glow Dot */}
                    <div 
                      className="absolute left-[-16px] w-2 h-2 rounded-full bg-[#DEF81D] transition-transform duration-300"
                      style={{
                        transform: isActive ? 'scale(1)' : 'scale(0)',
                        boxShadow: '0 0 10px #DEF81D'
                      }}
                    />

                    {/* Active/Inactive state styling */}
                    <span 
                      className="transition-colors duration-300 whitespace-nowrap"
                      style={{
                        color: isActive ? '#FFFFFF' : '#4F4F4F',
                      }}
                    >
                      {project.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <a
              href="#contact"
              className="group flex items-center justify-center bg-[#DEF81D] hover:shadow-[0_0_25px_#DEF81D] transition-all duration-500 text-center"
              style={{
                width: '132px',
                height: '52px',
                padding: '14px 18px',
                gap: '10px',
                background: '#DEF81D',
                borderRadius: '4px',
                border: 'none',
                boxSizing: 'border-box',
                alignSelf: 'flex-start',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '23px',
                letterSpacing: '0.563px',
                color: '#030303',
                textDecoration: 'none',
                marginTop: isDesktop ? '42px' : '20px',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 whitespace-nowrap">
                All Projects →
              </span>
            </a>
          </aside>

        </div>

      </div>
    </section>
  );
}

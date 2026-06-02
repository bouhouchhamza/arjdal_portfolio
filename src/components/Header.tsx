import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('HOME');
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkWidth = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#' },
    { name: 'WORK', href: '#work' },
    { name: 'ABOUT', href: '#about' },
    { name: 'CONTACTS', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' as any }}
      className="sticky top-0 z-50 w-full h-[70px] bg-[#030303] border-b border-white/10 flex items-center justify-between"
      style={{
        paddingLeft: 'var(--page-x)',
        paddingRight: isDesktop ? '0px' : 'var(--page-x)',
      }}
    >
      {/* Logo Left - BPL Outline Box Logo */}
      <a href="#" className="flex items-center group relative z-50" style={{ width: '128.84px', height: '40.54px' }}>
        <svg
          width="128.84"
          height="40.54"
          viewBox="0 0 129 41"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-white transition-all duration-300"
        >
          {/* Outer Outline Box */}
          <rect
            x="0.75"
            y="0.75"
            width="127.34"
            height="39.04"
            stroke="white"
            strokeWidth="1.5"
            className="group-hover:stroke-accentLime transition-colors duration-300"
          />
          {/* Silhouette chess knight / horse profile (Solid White) */}
          <path
            d="M17.5 10.5C17.5 10.5 19.5 10.5 21.5 13C23 14.8 23.5 17 23.5 19C23.5 20.5 22.5 22.5 21 23.5C19.5 24.5 18 25 18 25L17 31.5H12L14 21.5C14 21.5 12.5 21 11.5 20C10.2 18.7 9.5 16.8 9.5 15C9.5 12.5 11.5 10.5 14 10.5C15.5 10.5 16.5 10.5 17.5 10.5Z"
            fill="white"
            className="group-hover:fill-accentLime transition-colors duration-300"
          />
          {/* Bold word BPL */}
          <text
            x="36"
            y="27.5"
            fill="white"
            fontFamily="Inter, sans-serif"
            fontWeight="900"
            fontSize="18"
            letterSpacing="0.5"
            className="group-hover:fill-accentLime transition-colors duration-300"
          >
            BPL
          </text>
        </svg>
      </a>

      {/* Navigation Center (Desktop Group 1597880485) */}
      <nav className="hidden md:flex items-center justify-center gap-10">
        {navLinks.map((link) => {
          const isActive = activeLink === link.name;
          return (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setActiveLink(link.name)}
              className={`font-inter font-semibold text-[14px] line-height-[20px] tracking-wider uppercase transition-colors duration-300 relative py-1 ${
                isActive
                  ? 'text-[#C5C5C5] underline decoration-solid decoration-[1.5px] underline-offset-[6px]'
                  : 'text-[#4F4F4F] hover:text-[#C5C5C5] hover:underline decoration-solid decoration-[1.5px] underline-offset-[6px]'
              }`}
            >
              {link.name}
            </a>
          );
        })}
      </nav>

      {/* Right Watermark Columns (Desktop) */}
      <div 
        className="hidden lg:flex items-center justify-between"
        style={{
          marginRight: 'var(--page-x)',
          width: 'var(--right-meta-width)',
        }}
      >
        {/* Column 1: © BPLAN STUDIOS */}
        <div className="flex flex-col text-right font-inter font-semibold text-[14px] leading-[14px] tracking-[-0.42px] uppercase text-[rgba(197,197,197,0.4)]">
          <span>© BPLAN</span>
          <span>STUDIOS</span>
        </div>

        {/* Column 2: Personal Brand */}
        <div className="flex flex-col text-right font-inter font-semibold text-[14px] leading-[14px] tracking-[-0.42px] uppercase text-[rgba(197,197,197,0.4)]">
          <span>PERSONAL</span>
          <span>BRAND</span>
        </div>
      </div>

      {/* Mobile Menu Toggle Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden p-2 text-textSecondary hover:text-accentLime transition-colors z-50 relative"
        aria-label="Toggle Menu"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Sliding Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-2xl border-b border-white/10 md:hidden overflow-hidden z-40"
          >
            <div className="flex flex-col gap-6 py-10 px-8">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setActiveLink(link.name);
                    setMobileMenuOpen(false);
                  }}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`font-inter text-xl font-semibold tracking-wider uppercase ${
                    activeLink === link.name ? 'text-[#C5C5C5] underline' : 'text-[#4F4F4F]'
                  }`}
                >
                  {link.name}
                </motion.a>
              ))}

              <div className="h-px bg-white/10 my-4" />

              <div className="flex justify-between items-center text-xs font-semibold text-white/30 uppercase tracking-wider font-inter">
                <div className="flex flex-col">
                  <span>© BPLAN</span>
                  <span>STUDIOS</span>
                </div>
                <div className="flex flex-col text-right">
                  <span>PERSONAL</span>
                  <span>BRAND</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

import { useEffect, useState, useRef } from 'react';

export default function StudioPhilosophySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        const newScale = Math.min(width / 1860, 1);
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="studio-philosophy"
      style={{ height: `${1016 * scale}px` }}
    >
      <div 
        className="studio-philosophy__inner"
        style={{
          transform: `translateX(-50%) scale(${scale})`,
          transformOrigin: 'top center',
          top: `${200 * scale}px`,
        }}
      >
        
        {/* LEFT TOP BLOCK */}
        <div className="philosophy-label-lt">THE STUDIO</div>
        <h3 className="philosophy-title-lt">
          BPL Studios started at the<br />
          intersection of spatial<br />
          <span className="philosophy-highlight">thinking</span> and <span className="philosophy-highlight">digital design.</span>
        </h3>

        {/* RIGHT TOP DESCRIPTION */}
        <p className="philosophy-desc-rt">
          Great design speaks across borders. But it doesn't speak the same language twice. I build brands that work in Agadir, Paris, and Dubai—not by looking the same, but by understanding what matters in each market.
        </p>

        {/* LEFT BOTTOM DESCRIPTION */}
        <p className="philosophy-desc-lb">
          Quiet confidence isn't just about minimalism. It's about knowing when to be bold for your market and when to be subtle. The founders I work with know their audience inside out. My job is to make sure the design proves it.
        </p>

        {/* RIGHT BOTTOM BLOCK */}
        <div className="philosophy-right-bottom-block">
          <div className="philosophy-label-rb">THE STUDIO</div>
          <h3 className="philosophy-title-rb">
            A founder's <span className="philosophy-highlight">perspective</span><br />
            <span className="philosophy-highlight">changes</span> the work.
          </h3>
        </div>

      </div>
    </section>
  );
}

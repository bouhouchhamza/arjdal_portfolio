import { useEffect, useRef, useState } from 'react';

export default function HeaderCTA() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      if (!wrapperRef.current) return;
      const width = wrapperRef.current.offsetWidth;
      setScale(Math.min(width / 1903, 1));
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <section ref={wrapperRef} className="header-cta-section" style={{ height: `${1902 * scale}px` }}>
      <div 
        className="header-cta-canvas" 
        style={{ 
          transform: `translateX(-50%) scale(${scale})`
        }}
      >
        {/* Left huge text blocks */}
        <div className="header-cta-left-item" style={{ width: '634px', height: '209px', left: 'calc(50% - 634px/2 - 587.58px)', top: 'calc(50% - 209px/2 - 627.04px)' }}>
          Have a
        </div>
        <div className="header-cta-left-item" style={{ width: '898px', height: '209px', left: 'calc(50% - 898px/2 - 455.21px)', top: 'calc(50% - 209px/2 - 418.04px)' }}>
          project in
        </div>
        <div className="header-cta-left-item" style={{ width: '583px', height: '209px', left: 'calc(50% - 583px/2 - 612.71px)', top: 'calc(50% - 209px/2 - 209.04px)' }}>
          mind?
        </div>
        <div className="header-cta-left-item" style={{ width: '964px', height: '209px', left: 'calc(50% - 964px/2 - 422.21px)', top: 'calc(50% - 209px/2 - 0.04px)' }}>
          Let's build
        </div>
        <div className="header-cta-left-item" style={{ width: '1023px', height: '209px', left: 'calc(50% - 1023px/2 - 392.71px)', top: 'calc(50% - 209px/2 + 208.96px)' }}>
          something
        </div>
        <div className="header-cta-left-item" style={{ width: '517px', height: '209px', left: 'calc(50% - 517px/2 - 645.71px)', top: 'calc(50% - 209px/2 + 417.96px)' }}>
          great
        </div>
        <div className="header-cta-left-item" style={{ width: '885px', height: '209px', left: 'calc(50% - 885px/2 - 461.71px)', top: 'calc(50% - 209px/2 + 626.96px)' }}>
          together.
        </div>



        {/* CTA button */}
        <button 
          className="header-cta-button"
          style={{
            left: '1075.6px',
            top: '1546.15px',
            width: '763px',
            height: '85px'
          }}
        >
          Let’s Talk →
        </button>
      </div>
    </section>
  );
}

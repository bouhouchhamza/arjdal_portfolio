import { useEffect, useRef, useState } from 'react';

export default function InvestmentSection() {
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
    <section ref={wrapperRef} className="investment-section" style={{ height: `${1410 * scale}px` }}>
      <div 
        className="investment-canvas" 
        style={{ 
          transform: `translateX(-50%) scale(${scale})`
        }}
      >
        {/* Background Grid Lines (z-index: 0) */}
        <div className="inv-line inv-line-h1" style={{ left: '-508.85px', top: '506.71px', width: '1903px', height: '1px' }}></div>
        <div className="inv-line inv-line-h2" style={{ left: '-149.4px', top: '1042.27px', width: '2517.76px', height: '1px' }}></div>
        <div className="inv-line inv-line-v1" style={{ left: '231.39px', top: '-32.12px', height: '1140px', width: '1px' }}></div>
        {/* inv-line-v2 is removed here because it is rendered as the unified, continuous .bridge-line in the parent wrapper App.tsx! */}
        <div className="inv-line inv-line-v3" style={{ left: '1204.25px', top: '-281.95px', height: '2234.96px', width: '1px' }}></div>
        <div className="inv-line inv-line-v4" style={{ left: '1693.18px', top: '-185.11px', height: '1897.89px', width: '1px' }}></div>

        {/* Content (z-index: 2) */}
        
        {/* Top Right Label */}
        <div className="inv-label-line"></div>
        <div className="inv-eyebrow">WAYS TO WORK TOGETHER</div>

        {/* Title */}
        <h1 className="inv-title">Investment</h1>

        {/* Left Intro */}
        <div className="inv-intro-left">
          We don't sell design.<br />
          We build direction.
        </div>

        {/* Right Intro */}
        <div className="inv-intro-right">
          If you're scaling across markets, building for<br />
          different cultures, or launching in a region where<br />
          cookie-cutter design fails—let's talk.
        </div>

        {/* Starter Column Group */}
        <div className="inv-group starter-group" style={{ left: '267.24px', top: '547.19px', width: '415px' }}>
          <h3 className="inv-group-title">Starter</h3>
          <span className="inv-group-starting-label">Starting from</span>
          <span className="inv-group-price">500$</span>
          <p className="inv-group-desc">
            FOR EARLY-STAGE BRANDS<br />
            THAT NEED CLARITY.
          </p>
          <div className="inv-group-details" style={{ left: '0.15px', top: '326.34px', height: '133px', width: '100%', position: 'absolute' }}>
            <div className="inv-group-includes">
              <div className="inv-includes-label">Includes:</div>
              <div>Brand direction session</div>
              <div>Basic visual identity</div>
              <div>Simple landing page</div>
            </div>
            <div className="inv-group-outcome" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%' }}>
              <span className="inv-outcome-label">Outcome: </span>
              <span className="inv-outcome-text">A clear and usable starting point</span>
            </div>
          </div>
        </div>

        {/* Core Column Group */}
        <div className="inv-group core-group" style={{ left: '753.32px', top: '547.19px', width: '416px' }}>
          <h3 className="inv-group-title">Core</h3>
          <span className="inv-group-starting-label">Starting from</span>
          <span className="inv-group-price">800$</span>
          <p className="inv-group-desc">
            FOR BRANDS READY TO BUILD<br />
            SOMETHING SERIOUS.
          </p>
          <div className="inv-group-details" style={{ left: '0px', top: '307.34px', height: '152px', width: '100%', position: 'absolute' }}>
            <div className="inv-group-includes">
              <div className="inv-includes-label">Includes:</div>
              <div>Full brand strategy</div>
              <div>Complete visual identity system</div>
              <div>UI/UX for key screens</div>
              <div>Website or landing page</div>
            </div>
            <div className="inv-group-outcome" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%' }}>
              <span className="inv-outcome-label">Outcome: </span>
              <span className="inv-outcome-text">A cohesive and scalable brand</span>
            </div>
          </div>
        </div>

        {/* Signature Column Group */}
        <div className="inv-group signature-group" style={{ left: '1240.25px', top: '547.19px', width: '413px' }}>
          <h3 className="inv-group-title">Signature</h3>
          <span className="inv-group-price sig-price">1,200$</span>
          <span className="inv-group-starting-label sig-starting-label">Starting from</span>
          <p className="inv-group-desc">
            FOR BRANDS THAT WANT IMPACT<br />
            AND DEPTH.
          </p>
          <div className="inv-group-details" style={{ left: '0px', top: '288.34px', height: '171px', width: '100%', position: 'absolute', textAlign: 'right' }}>
            <div className="inv-group-includes">
              <div className="inv-includes-label">Includes:</div>
              <div>Deep brand strategy</div>
              <div>Advanced identity system</div>
              <div>Full product or website design</div>
              <div>Creative direction</div>
              <div>Social media direction</div>
            </div>
            <div className="inv-group-outcome" style={{ position: 'absolute', bottom: 0, right: 0, width: '100%' }}>
              <span className="inv-outcome-label">Outcome: </span>
              <span className="inv-outcome-text">A strong, high-end brand presence</span>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div 
          className="inv-bottom-note"
          style={{
            position: 'absolute',
            left: '794.56px',
            top: '1078.27px',
            right: '734.48px',
            height: '48px',
            zIndex: 2,
            textAlign: 'right'
          }}
        >
          Every project is different<br />
          These are starting points, final pricing depends on scope, timeline, and ambition
        </div>

        {/* Button */}
        <button 
          className="inv-talk-button"
          style={{
            position: 'absolute',
            width: '116px',
            height: '52px',
            left: 'calc(50% - 116px/2 + 346.48px)',
            top: '1078.27px',
            zIndex: 2
          }}
        >
          Let’s talk →
        </button>

        {/* Bottom Right Micro Text */}
        <div className="inv-micro-text">
          Merging Imagination<br />
          with Innovation to CraftUnforgettable, we transform<br />
          visionary ideas into compelling experiences.
        </div>
      </div>
    </section>
  );
}

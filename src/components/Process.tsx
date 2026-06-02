export default function Process() {
  return (
    <section className="process-section">
      <div className="process-line line-2"></div>

      {/* Symmetrical Premium Section Intro Block */}
      <div className="section-intro">
        <div className="section-intro-left">
          <div className="section-intro-label">
            <span className="section-intro-line" />
            <span>HOW I WORK</span>
          </div>
          <h2 className="section-intro-title">The Process</h2>
        </div>
        <div className="section-intro-right">
          <p className="section-intro-p">
            A quiet and intentional design methodology. We move meticulously from discovery to design, refining every detail until the visual solution resonates with absolute clarity.
          </p>
        </div>
      </div>

      {/* Actual span-based border line boxes for perfect Figma replication */}
      <div className="process-line-box process-line-box-2">
        <span className="line top"></span>
        <span className="line left"></span>
        <span className="line right"></span>
      </div>

      <div className="process-line-box process-line-box-3">
        <span className="line bottom"></span>
        <span className="line left"></span>
        <span className="line right"></span>
      </div>

      <div className="process-grid">
        {/* Card 1 */}
        <div className="process-card card-1">
          <span className="process-card-num">1</span>
          <div className="process-card-content">
            <h3 className="process-card-title process-card-title--lime">
              <span className="process-card-icon">◎</span> Discover
            </h3>
            <p className="process-card-desc">
              Deep-dive into your brand, audience, goals, and competitive landscape. No shortcuts — understanding everything first.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="process-card card-2">
          <span className="process-card-num">2</span>
          <div className="process-card-content">
            <h3 className="process-card-title">
              <span className="process-card-icon">✦</span> Design
            </h3>
            <p className="process-card-desc">
              Concept development and creative exploration. Building from core ideas toward a distinct, intentional visual direction.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="process-card card-3">
          <span className="process-card-num">3</span>
          <div className="process-card-content">
            <h3 className="process-card-title">
              <span className="process-card-icon">◈</span> Refine
            </h3>
            <p className="process-card-desc">
              Precision and polish. Iteration based on your feedback until every element earns its place in the final system.
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="process-card card-4">
          <span className="process-card-num">4</span>
          <div className="process-card-content">
            <h3 className="process-card-title process-card-title--lime">
              <span className="process-card-icon">⬟</span> Deliver
            </h3>
            <p className="process-card-desc process-card-desc--lime">
              Final files, guidelines, and handoff. Everything you need to launch and grow — organized, documented, ready.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom quotes */}
      <div className="process-quotes">
        <p className="process-quote">
          I believe great design is quiet confidence. It doesn't shout, it resonates. Every choice is intentional, every detail considered.
        </p>
        <p className="process-quote">
          I believe great design is quiet confidence. It doesn't shout, it resonates. Every choice is intentional, every detail considered.
        </p>
      </div>
    </section>
  );
}

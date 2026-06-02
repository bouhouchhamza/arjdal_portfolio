export default function BrandTicker() {
  const items = [
    "Brand Strategy",
    "Visual Identity",
    "Identity Systems",
    "Digital Presence",
    "Product Interfaces"
  ];

  const renderGroup = (keyPrefix: string, isHidden: boolean = false) => (
    <div className="brand-ticker-group" aria-hidden={isHidden ? "true" : undefined} key={keyPrefix}>
      {items.map((item, idx) => (
        <div className="brand-ticker-item" key={`${keyPrefix}-${idx}`}>
          <span className="brand-ticker-text">{item}</span>
          <div className="brand-ticker-dot" />
        </div>
      ))}
    </div>
  );

  return (
    <section className="brand-ticker">
      <div className="brand-ticker-track">
        {/* Duplicate groups for seamless marquee loop */}
        {renderGroup("g1")}
        {renderGroup("g2", true)}
        {renderGroup("g3", true)}
        {renderGroup("g4", true)}
      </div>
    </section>
  );
}

interface ServicesTickerProps {
  items: string[];
  dotColor?: string;
}

export default function ServicesTicker({ items, dotColor }: ServicesTickerProps) {
  const renderGroup = (keyPrefix: string, isHidden: boolean = false) => (
    <div className="tickerGroup" aria-hidden={isHidden ? "true" : undefined} key={keyPrefix}>
      {items.map((item, idx) => (
        <div className="tickerItem" key={`${keyPrefix}-${idx}`}>
          <span className="tickerText">{item}</span>
          <div 
            className="tickerDot" 
            style={dotColor ? { backgroundColor: dotColor } : undefined} 
          />
        </div>
      ))}
    </div>
  );

  return (
    <section className="ticker">
      <div className="tickerTrack">
        {/* Render 4 groups to guarantee full, robust marquee coverage */}
        {renderGroup("g1")}
        {renderGroup("g2", true)}
        {renderGroup("g3", true)}
        {renderGroup("g4", true)}
      </div>
    </section>
  );
}

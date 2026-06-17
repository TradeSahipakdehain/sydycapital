'use client';

import HeroCanvas from './HeroCanvas';
import useMarketTicker from '@/hooks/useMarketTicker';

export default function Hero() {
  const { ticker } = useMarketTicker(['^NSEI', '^NSEBANK', '^BSESN', 'BTC-USD']);

  return (
    <section className="hero" id="hero">
      <HeroCanvas />
      <div className="container hero-content">
        <div className="trust-badges">
          <span className="trust-badge"><strong>₹12.4B</strong> AUM</span>
          <span className="trust-badge"><strong>12+</strong> Years</span>
          <span className="trust-badge"><strong>64k+</strong> Clients</span>
          <span className="trust-badge">SEBI Registered</span>
        </div>
        <h1 className="hero-headline">
          <span className="light">Vision</span>
          <span className="italic">Shapes</span>
          <span className="light">Wealth</span>
        </h1>
        <div className="hero-subhero">Prosperity Through Vision</div>
        <p className="hero-description">
          Data-driven strategies for investors seeking clarity, discipline,
          and long-term prosperity.
        </p>
        <div className="market-ticker">
          {ticker && ticker.map((item, idx) => (
            <div key={idx} className="ticker-item">
              <span className="ticker-symbol">{item.symbol}</span>
              <span className="ticker-value">{item.price}</span>
              <span className={`ticker-change ${item.change >= 0 ? 'positive' : 'negative'}`}>
                {item.change >= 0 ? '▲' : '▼'} {Math.abs(item.changePercent)}%
              </span>
            </div>
          ))}
        </div>
        <div className="hero-actions">
          <a href="#services" className="cta-pill">
            Explore Services <span className="arrow">→</span>
          </a>
          <a href="#calculators" className="secondary-link">Plan Your Growth</a>
        </div>
      </div>
      <div className="scroll-indicator">Scroll</div>
    </section>
  );
}
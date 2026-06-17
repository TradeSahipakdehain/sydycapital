import { useEffect, useState } from 'react';

interface TickerItem {
  symbol: string;
  price: string;
  change: number;
  changePercent: number;
}

export function useMarketTicker(symbols: string[]) {
  const [ticker, setTicker] = useState<TickerItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/market-data?symbols=${symbols.join(',')}`);
        const data = await res.json();
        setTicker(data);
      } catch (e) {
        // fallback to synthetic
        const fallback = symbols.map(sym => ({
          symbol: sym,
          price: (Math.random() * 100000).toFixed(2),
          change: (Math.random() * 2 - 1),
          changePercent: +(Math.random() * 2 - 1).toFixed(2),
        }));
        setTicker(fallback);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, [symbols]);

  return { ticker };
}
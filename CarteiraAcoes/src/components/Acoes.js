// components/Acoes.js
import React, { useEffect, useState } from 'react';
import { getLatestPrices } from '../../services/polygon';

export default function Acoes({ onDataReceived }) {
  const [stocks, setStocks] = useState([]);
  const symbols = ['AAPL', 'TSLA', 'AMZN', 'MSFT', 'GOOGL'];

  useEffect(() => {
    const fetchStocks = async () => {
      const data = await getLatestPrices(symbols);
      setStocks(data);
      onDataReceived(data); 
    };
    fetchStocks();
  }, []);

  return null; 
}

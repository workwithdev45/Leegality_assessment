import { useEffect, useState } from 'react';

const PriceFilter = ({ minPrice, maxPrice, onPriceChange }) => {
  const [min, setMin] = useState(minPrice);
  const [max, setMax] = useState(maxPrice);

  // if user clicks clear all then inputs also should become empty
  useEffect(() => {
    setMin(minPrice);
    setMax(maxPrice);
  }, [minPrice, maxPrice]);

  // waiting till user stop typing otherwise on every key list will filter
  useEffect(() => {
    if (min === minPrice && max === maxPrice) return;

    const timer = setTimeout(() => {
      onPriceChange(min, max);
    }, 400);

    return () => clearTimeout(timer);
  }, [min, max]);

  const showError = min !== '' && max !== '' && Number(min) > Number(max);

  return (
    <div>
      <div className="priceRow">
        <input
          type="number"
          min="0"
          placeholder="Min"
          value={min}
          onChange={(e) => setMin(e.target.value)}
        />
        <span>to</span>
        <input
          type="number"
          min="0"
          placeholder="Max"
          value={max}
          onChange={(e) => setMax(e.target.value)}
        />
      </div>
      {showError && <p className="hintText">Min price is higher than max price.</p>}
    </div>
  );
};

export default PriceFilter;

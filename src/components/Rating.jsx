const Rating = ({ rating, size }) => {
  const filledWidth = (rating / 5) * 100;

  return (
    <span className={size === 'large' ? 'starRating large' : 'starRating'} title={rating + ' out of 5'}>
      <span className="starsEmpty" aria-hidden="true">
        ★★★★★
        <span className="starsFilled" style={{ width: filledWidth + '%' }}>★★★★★</span>
      </span>
      <span className="ratingNumber">{rating.toFixed(1)}</span>
    </span>
  );
};

export default Rating;

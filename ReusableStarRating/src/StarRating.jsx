import { useState } from "react";

export default function StarRating({ totalStars = 5, onRate }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const handleClick = (starValue) => {
    setRating(starValue);
    if (onRate) {
      onRate(starValue);
    }
  };

  const handleMouseEnter = (starValue) => {
    setHoverRating(starValue);
  };

  const handleMouseLeave = () => {
    setHoverRating(0);
  };

  const displayRating = hoverRating || rating;

  return (
    <div className="star-container">
      {[...Array(totalStars)].map((_, index) => (
        <span
          key={index}
          className={`star ${index < displayRating ? 'filled' : 'empty'}`}
          onClick={() => handleClick(index + 1)}
          onMouseEnter={() => handleMouseEnter(index + 1)}
          onMouseLeave={handleMouseLeave}
        >
          ★
        </span>
      ))}
    </div>
  );
}
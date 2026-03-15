import { useState } from 'react';

// The Contract (Types)
interface StarRatingProps {
  value: number;
  onChange: (value: number) => void;
}

export default function StarRating({ value, onChange }: StarRatingProps) {
  // 1. Local State for Hover (Short-term memory)
  const [hover, setHover] = useState(0);

  // 2. Logic: If hovering, show hover value. Otherwise, show real value.
  const displayRating = hover || value;

  return (
    <div onMouseLeave={() => setHover(0)}> {/* Reset when leaving the whole container */}
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        
        return (
          <span
            key={index}
            // 3. Logic: Compare starValue to our smart displayRating
            className={starValue <= displayRating ? 'filled' : 'empty'}
            
            // 4. Events: Update local hover state
            onMouseEnter={() => setHover(starValue)}
            onClick={() => onChange(starValue)}
            
            style={{ cursor: 'pointer', fontSize: '2rem', color: starValue <= displayRating ? 'gold' : 'grey' }}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}
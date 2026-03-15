import { useState } from 'react';
import StarRating from './StarRating.tsx'; // Make sure this path is correct
import './App.css';

export default function App() {
  const [rating, setRating] = useState(0);

  return (
    <div>
      <h1>Rate this Product</h1>
      <StarRating value={rating} onChange={setRating} />
      <p>Current Rating: {rating}</p>
      <button onClick={() => setRating(0)}>Reset</button>
    </div>
  );
}
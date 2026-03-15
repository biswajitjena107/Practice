import { useState } from 'react';

function App() {
  // 1. Create the state. 'false' means password starts hidden.
  const [isVisible, setIsVisible] = useState(false);
  const [password, setPassword] = useState("");

  const toggleVisibility = () => {
    // 2. This flips the state (true -> false, false -> true)
    setIsVisible(!isVisible);
  };

  return (
    <div className="login-container">
      <div className="input-group">
        <input 
          // 3. THE MAGIC: Type changes based on the state!
          type={isVisible ? "text" : "password"} 
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        
        {/* 4. The Eye Icon Button */}
        <span className="eye-icon" onClick={toggleVisibility}>
          {isVisible ? "🙈" : "👁️"}
        </span>
      </div>
    </div>
  );
}

export default App;
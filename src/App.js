import React, { useState, useRef } from 'react';
import './App.css';

function App() {
  const [clickCount, setClickCount] = useState(0);
  const [buttonPosition, setButtonPosition] = useState({ top: '60%', left: '50%' });
  const [showJumpscare, setShowJumpscare] = useState(false);
  const audioRef = useRef(null);

  const getRandomPosition = () => {
    const top = Math.random() * 80 + 10;
    const left = Math.random() * 80 + 10;
    return { top: `${top}%`, left: `${left}%` };
  };

  const handleButtonClick = () => {
    const newClickCount = clickCount + 1;
    setClickCount(newClickCount);

    if (newClickCount === 6) {
      setShowJumpscare(true);
      if (audioRef.current) {
        audioRef.current.play();
      }
      setTimeout(() => {
        setShowJumpscare(false);
        setClickCount(0);
        setButtonPosition({ top: '60%', left: '50%' });
      }, 3000);
    } else {
      setButtonPosition(getRandomPosition());
    }
  };

  return (
    <div className="App">
      <h1 className="invite-title">Halloween Pre-Party: You're Invited</h1>
      <p className="invite-details">10/31 apt 6 @ 8pm</p>
      
      <button 
        className="scary-button"
        style={buttonPosition}
        onClick={handleButtonClick}
      >
        I'm Down
      </button>

      {showJumpscare && <div className="jumpscare"></div>}

      <audio ref={audioRef} preload="auto">
        <source src="/scream.wav" type="audio/wav" />
      </audio>
    </div>
  );
}

export default App;

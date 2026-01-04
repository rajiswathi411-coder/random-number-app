import React, { useState } from "react";
import "./RandomNumber.css"; // Optional styling

const RandomNumber = () => {
  // Step 1: State to store generated number
  const [number, setNumber] = useState(null);

  // Step 2: Function to generate random number
  const generateNumber = () => {
    const randomNum = Math.floor(Math.random() * 100) + 1; // 1-100
    setNumber(randomNum);
  };

  return (
    <div className="random-container">
      <h1>Random Number Generator</h1>

      {/* Conditional rendering */}
      <h2>
        {number === null
          ? "No number generated yet"
          : `Generated Number: ${number}`}
      </h2>

      <button onClick={generateNumber}>Generate Random Number</button>
    </div>
  );
};

export default RandomNumber;
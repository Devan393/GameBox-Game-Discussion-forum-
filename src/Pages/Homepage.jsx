// import "../Styles/Homepage.css"
// import { useLocation } from "react-router"

// const Homepage = () => {
//     const location = useLocation()
//     const userName = location.state?.userName || "Gamer"

//     return (
//         <div className="homepage">
//             <h1>HOME</h1>
//             <h2>Welcome, {userName}! </h2>
//         </div>
//     )
// }

// export default Homepage

import React, { useState, useEffect } from "react";
import "../Styles/Homepage.css";
import { useLocation } from "react-router";

const Homepage = () => {
  const location = useLocation();
  const userName = location.state?.userName || "Gamer";

  const quotes = [
    "Victory is reserved for those who are willing to pay its price.",
    "Games don't make you violent, lag does.",
    "Keep calm and respawn.",
    "In gaming, there are no limits!",
    "Every game is a new adventure."
  ];

  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 4000); // Change every 4 seconds
    return () => clearInterval(interval);
  }, [quotes.length]);

  return (
    <div className="homepage">
      <h1>HOME</h1>
      <h2>Welcome, {userName}!</h2>
      <div className="quote-banner">{quotes[currentQuote]}</div>
    </div>
  );
};

export default Homepage;

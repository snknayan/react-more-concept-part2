import { useState } from "react";

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const handleSingle = () => {
    let updatedRuns = runs + 1;
    setRuns(updatedRuns);
  };

  const handleSix = () => {
    let updatedRuns = runs + 6;
    setRuns(updatedRuns);
  };

  const handleFour = () => {
    let updatedRuns = runs + 4;
    setRuns(updatedRuns);
  };
  return (
    <div>
      <h3>Player: BD Batsman</h3>
      {runs > 50 && <p>Congratulation! Your score is 50!</p>}
      <h1>Score: {runs}</h1>
      <button onClick={handleSingle}>Singles</button>
      <button onClick={handleFour}>Fours</button>
      <button onClick={handleSix}>SIxes</button>
    </div>
  );
}

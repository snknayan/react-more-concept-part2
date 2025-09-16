import "./App.css";
import Counter from "./counter";
import Batsman from "./batsman";
import Users from "./users";
import { Suspense } from "react";

const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json()
);

function App() {
  function handleClick() {
    alert("Handle Click");
  }

  const handleClick3 = () => {
    alert("Button 3 Cklicked");
  };

  const handleAddFive = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };

  return (
    <>
      <h1>Vite + React</h1>
      <Suspense fallback={<h3>Loading...</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense>
      <Batsman></Batsman>
      <Counter></Counter>

      <button onClick={handleClick}>Click Me</button>
      <button
        onClick={function handleClick2() {
          alert("Cicked 2");
        }}
      >
        Click 2
      </button>
      <button onClick={handleClick3}>Click 3</button>
      <button onClick={() => handleAddFive(10)}>Click Add 5</button>
    </>
  );
}

export default App;

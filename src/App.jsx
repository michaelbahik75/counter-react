import React, { useState } from "react";

function App() {
  const [counter, setCounter] = useState(0);

  const handleClick1 = () => {
    setCounter(counter + 1);
  };

  const handleClick2 = () => {
    setCounter(counter - 1);
  };
  const handleClick3 = () => {
    setCounter(0);
  };
  return (
    <>
      <h1>Simple Counter App </h1>
      <p>Count: {counter}</p>
      <div class="flex justify-between gap-5">
      <button onClick={handleClick1} class="">+</button>
      <button onClick={handleClick3}>Reset</button>

      <button onClick={handleClick2}>-</button>
      </div>
    </>
  );
}

export default App

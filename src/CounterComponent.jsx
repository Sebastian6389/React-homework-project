import React, { useState } from "react";

function CounterComponent() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2>Counter</h2>

      <p className="count-value">Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}

export default CounterComponent;
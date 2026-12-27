import { useState, type ReactNode } from "react";

type CounterProps = {
  initialCount?: number;
};

function Counter({ initialCount = 0}: CounterProps): ReactNode {
  const [count, setCount] = useState(initialCount);

  const increment = () => setCount(prev => prev + 1);

  const reset = () => setCount(initialCount);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
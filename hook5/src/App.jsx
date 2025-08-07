import React, { useState, useMemo } from 'react';


const App = () => {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState('');

  const expensiveCalculation = (num) => {
    console.log('Calculating...');
    for (let i = 0; i < 1000000000; i++) {} // simulate heavy task
    return num * 2;
  };

  const computedValue = useMemo(() => expensiveCalculation(count), [count]);

  return (
    <div>
       <h2>Computed: {computedValue}</h2>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
    </div>
  );
};

export default App
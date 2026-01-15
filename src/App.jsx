import './App.css'
import { useState } from 'react';

function App() {

  const [count, setCount] = useState(0);

  return (
    <>
      <div style={{ fontFamily: "sans-serif" }}>
        <h3>Task 03 — Title Sync</h3>
        <p>Count: {count}</p>
        <button onClick={() => setCount((c) => c + 1)}>+1</button>
      </div>
    </>
  );
}

export default App

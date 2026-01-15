import { useState, useEffect } from "react";

const Task1 = () => {

    const [count, setCount] = useState(0);

    useEffect(() => { if (count > 0) document.title = `Count: ${count}`  }, [count])

    return (
      <div style={{ fontFamily: "sans-serif" }}>
        <h3>Task 01 — Title Sync</h3>
        <p>Count: {count}</p>
        <button onClick={() => setCount((c) => c + 1)}>+1</button>
      </div>
    );

}

export default Task1
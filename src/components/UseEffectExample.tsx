import { useState, useEffect } from "react";

/**
 * useEffect example
 * What it's for: run code after the component renders.
 * Use it for side effects like updating the page title, fetching data, or timers.
 */
function UseEffectExample() {
  const [count, setCount] = useState(0);

  // Side effect: update document title whenever count changes
  useEffect(() => {
    document.title = `Clicked ${count} times`;
    console.log("useEffect ran!");
  }, [count]); // runs only when `count` changes

  return (
    <>
      <h1>useEffect Example</h1>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
    </>
  );
}

export default UseEffectExample;

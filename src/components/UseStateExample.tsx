import { useState } from "react";

/**
 * useState example
 * What it's for: keep a value inside a component and update it when needed.
 * Use it for counters, form values, toggles, and other local state.
 */
function UseStateExample() {
    const [count, setCount] = useState(0)
    const increment = () => {setCount(count + 1)} 
    const decrement = () => {setCount(count - 1)}

    return (
        <>
            <h1>{count}</h1>
            <button
                onClick={increment}
            >
                Increase
            </button>
            <button
                onClick={decrement}
            >
                Decrease
            </button>
        </>
    )
}

export default UseStateExample
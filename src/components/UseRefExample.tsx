import { useRef, useState } from "react";

function UseRefExample() {
    const [count, setCount] = useState(0);
    const lastSavedCount = useRef(0);

    const handleIncrement = () => {
        lastSavedCount.current = count;
        setCount((prev) => prev + 1);
        console.log("Current state:", count + 1);
        console.log("Saved in ref:", lastSavedCount.current);
    };

    return (
        <div>
            <p>State value: {count}</p>
            <p>Last saved value in ref: {lastSavedCount.current}</p>
            <button onClick={handleIncrement}>
                Increment count
            </button>
        </div>
    );
}

export default UseRefExample;


// import { useRef } from "react";
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// function Home() {
//   const countRef = useRef(0);

//   function increment() {
//     countRef.current += 1;
//     alert(`Count is now: ${countRef.current}`);
//   }

//   return (
//     <>
//       <h1>Home Page</h1>
//       <button onClick={increment}>Increment Ref</button>
//       <p>Ref value: {countRef.current}</p>
//       <Link to="/about">Go to About</Link>
//     </>
//   );
// }

// function About() {
//   return (
//     <>
//       <h1>About Page</h1>
//       <Link to="/">Back to Home</Link>
//     </>
//   );
// }

// export default function UseRefExample() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//       </Routes>
//     </Router>
//   );
// }

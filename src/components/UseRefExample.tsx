import { useRef, useEffect } from "react";

function UseRefExample() {
    const renderCount = useRef(0);

    useEffect(() => {
        renderCount.current += 1;
        console.log("Render count:", renderCount.current);
    }, []);

    return <h2>This component has rendered {renderCount.current} times</h2>;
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

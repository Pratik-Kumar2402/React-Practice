import { useState, useMemo } from "react";

function UseMemoExample() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  const items = ["apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango", "apple", "banana", "orange", "grape", "mango"];

  // Memoized filtered list
  const filteredItems = useMemo(() => {
    console.log("Filtering items..."); // runs only when `search` changes
    return items.filter(item => item.toLowerCase().includes(search.toLowerCase()));
  }, [search]);

  return (
    <>
      <h1>useMemo Example</h1>
      <input
        type="text"
        placeholder="Search fruit..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <button onClick={() => setCount(count + 1)}>
        Re-render ({count})
      </button>
    </>
  );
}

export default UseMemoExample;

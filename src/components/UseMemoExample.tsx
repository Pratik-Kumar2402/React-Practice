import { useMemo, useState } from "react";

const fruits = ["apple", "banana", "orange", "grape", "mango"];

function UseMemoExample() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  const filteredFruits = useMemo(() => {
    return fruits.filter((fruit) =>
      fruit.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div>
      <p>Type in the box to filter the fruit list.</p>
      <input
        type="text"
        placeholder="Search fruit..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredFruits.map((fruit) => (
          <li key={fruit}>{fruit}</li>
        ))}
      </ul>

      <button onClick={() => setCount((prev) => prev + 1)}>
        Re-render ({count})
      </button>
    </div>
  );
}

export default UseMemoExample;

import { BrowserRouter as Router, Routes, Route, useSearchParams } from "react-router-dom";

function Product() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = searchParams.get("filter") || "";

  const products = ["apple", "banana", "orange", "grape", "mango"];
  const filteredProducts = products.filter((p) =>
    p.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <>
      <h1>Products</h1>
      <input
        type="text"
        value={filter}
        onChange={(e) => {
          const value = e.target.value;
          if (value) {
            setSearchParams({ filter: value });
          } else {
            setSearchParams({});
          }
        }}
        placeholder="Search..."
      />
      <ul>
        {filteredProducts.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </>
  );
}

export default function UseSearchParamsExample() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Product />} />
      </Routes>
    </Router>
  );
}

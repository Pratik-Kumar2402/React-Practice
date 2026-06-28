import { createContext, useContext, useState } from "react";

// 1. Create a Context
const ThemeContext = createContext({});

// 2. Create a Provider component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Consume Context in a child component
function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      style={{
        backgroundColor: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#000" : "#fff",
        padding: "10px 20px",
        border: "1px solid",
      }}
    >
      Current Theme: {theme}
    </button>
  );
}

// 4. Use Provider at the root
export default function UseContextExample() {
  return (
    <ThemeProvider>
      <h1>useContext Example</h1>
      <ThemeButton />
    </ThemeProvider>
  );
}

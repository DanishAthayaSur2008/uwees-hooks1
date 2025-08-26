import React, { useState, useEffect, useDebugValue } from "react";

function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("Error reading localStorage key:", key, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error("Error setting localStorage key:", key, error);
    }
  }, [key, storedValue]);

  useDebugValue(key, (k) => `localStorage key: ${k}`);

  return [storedValue, setStoredValue];
}

function App() {
  const [name, setName] = useLocalStorage("username", "");

  return (
    <div style={{ padding: "20px" }}>
      <h2>useLocalStorage Hook</h2>
      <input
        type="text"
        placeholder="Masukkan nama..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Halo, {name || "Anonymous"} 🗿🗿🗿</p>
    </div>
  );
}

export default App;

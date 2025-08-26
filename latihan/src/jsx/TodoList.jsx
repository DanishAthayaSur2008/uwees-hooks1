import React, { useState, useRef, useMemo, useEffect } from "react";

// Custom Hook untuk localStorage
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("Error reading localStorage:", error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error("Error setting localStorage:", error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

// Komponen utama
function App() {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef();

  // Hitung todo yang sudah selesai
  const completedCount = useMemo(() => {
    return todos.filter((todo) => todo.completed).length;
  }, [todos]);

  // Tambah todo
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setTodos([
      ...todos,
      { id: Date.now(), text: inputValue, completed: false },
    ]);
    setInputValue("");
    inputRef.current.focus(); // otomatis fokus setelah submit
  };

  // Toggle selesai
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Hapus todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div
      style={{ maxWidth: "400px", margin: "30px auto", textAlign: "center" }}
    >
      <h2>📝 To-Do List</h2>

      {/* Form tambah todo */}
      <form onSubmit={handleAddTodo}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Tambah todo..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={{ padding: "8px", width: "70%" }}
        />
        <button
          type="submit"
          style={{ padding: "8px 12px", marginLeft: "5px" }}
        >
          Add
        </button>
      </form>

      {/* List Todo */}
      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{ 
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "10px",
              padding: "8px",
              border: "1px solid #ddd",
              borderRadius: "6px",
              background: todo.completed ? "#ffffffff" : "#000000ff",
            }}
          >
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{
                cursor: "pointer",
                textDecoration: todo.completed ? "line-through" : "none",
                flex: 1,
                textAlign: "left",
              }}
            >
              {todo.text}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "4px",
                marginLeft: "10px",
              }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>

      {/* Statistik */}
      <p>
        ✅ Selesai: {completedCount} / {todos.length}
      </p>
    </div>
  );
}

export default App;
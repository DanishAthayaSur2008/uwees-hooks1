import React, { useRef, forwardRef, useImperativeHandle } from "react";

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current.focus();
    },
    clear: () => {
      inputRef.current.value = "";
    },
  }));

  return <input ref={inputRef} type="text" {...props} />;
});

function App() {
  const inputRef = useRef();

  const handleFocus = () => {
    inputRef.current.focus();
  };

  const handleClear = () => {
    inputRef.current.clear();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Custom Input dengan forwardRef</h2>
      <CustomInput ref={inputRef} placeholder="Ketik sesuatu..." />
      <br />
      <button onClick={handleFocus}>Fokuskan Input</button>
      <button onClick={handleClear} style={{ marginLeft: "10px" }}>
        Hapus Input
      </button>
    </div>
  );
}

export default App;

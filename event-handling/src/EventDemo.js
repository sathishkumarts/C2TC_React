import React, { useState } from "react";
import "./App.css"

function EventDemo() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  const [color, setColor] = useState("red");

  // Event Handler as a separate function
  function handleButtonClick() {
    setCount(count + 1);
  }

  // Event Handler using Arrow Function
  const handleMouseOver = () => {
    setColor("green");
  };

  // Inline Event Handler will be used directly in JSX

  return (
    <div>
      <h2 style={{ color: color }}>Event Handling Examples</h2>

      {/* Separate function */}
      <button style={{backgroundColor:'gray'}} onClick={handleButtonClick}>
        Click Me (Count: {count})
      </button>

      <br /><br />

      {/* Arrow function */}
      <button style={{backgroundColor:'red'}} onMouseOver={handleMouseOver} onMouseOut={() => setColor("blue")}>
        Hover Me (Color changes)
      </button>

      <br /><br />

      {/* Inline function */}
      <input
        type="text"
        placeholder="Type something"
        onChange={(e) => setText(e.target.value)}
      />
      <p>You typed: <h1>{text}</h1></p>

      <br />

      {/* Passing arguments to event handler */}
      <button style={{backgroundColor:'green'}} onClick={() => alert(`Hello, ${text || "User"}!`)}>
        Greet
      </button>
    </div>
  );
}

export default EventDemo;

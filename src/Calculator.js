import React, { useState, useEffect } from "react";
import "./Calculator.css";

function Calculator() {
  const [input, setInput] = useState("");
  const [minimalMode, setMinimalMode] = useState(false); // toggle state

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleBackspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleCalculate = () => {
    try {
      setInput(eval(input).toString()); // ⚠️ eval only for demo
    } catch {
      setInput("Error");
    }
  };

  // 🎹 Keyboard support
  useEffect(() => {
    const handleKeyDown = (event) => {
      const { key } = event;

      if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
        setInput((prev) => prev + key);
      } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleCalculate();
      } else if (key === "Backspace") {
        handleBackspace();
      } else if (key.toLowerCase() === "c") {
        handleClear();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="calculator">
      <h2>Calculator App</h2>

      {/* 🔘 Toggle Button */}
      <button
        className="toggle-btn"
        onClick={() => setMinimalMode((prev) => !prev)}
      >
        {minimalMode ? "Switch to Full Mode" : "Switch to Minimal Mode"}
      </button>

      <input type="text" value={input} readOnly />

      <div className="buttons">
        {minimalMode ? (
          // Minimal mode: only equal button
          <button onClick={handleCalculate}>=</button>
        ) : (
          // Full calculator buttons
          <>
            <button onClick={handleClear}>AC</button>
            <button onClick={handleBackspace}>⌫</button>
            <button onClick={() => handleClick("/")}>÷</button>
            <button onClick={() => handleClick("*")}>×</button>

            <button onClick={() => handleClick("7")}>7</button>
            <button onClick={() => handleClick("8")}>8</button>
            <button onClick={() => handleClick("9")}>9</button>
            <button onClick={() => handleClick("-")}>−</button>

            <button onClick={() => handleClick("4")}>4</button>
            <button onClick={() => handleClick("5")}>5</button>
            <button onClick={() => handleClick("6")}>6</button>
            <button onClick={() => handleClick("+")}>+</button>

            <button onClick={() => handleClick("1")}>1</button>
            <button onClick={() => handleClick("2")}>2</button>
            <button onClick={() => handleClick("3")}>3</button>
            <button onClick={handleCalculate}>=</button>

            <button
              onClick={() => handleClick("0")}
              style={{ gridColumn: "span 2" }}
            >
              0
            </button>
            <button onClick={() => handleClick(".")}>.</button>
          </>
        )}
      </div>
    </div>
  );
}

export default Calculator;

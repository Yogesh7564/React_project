import React, { useState } from "react";

function ScientificCalculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const calculate = () => {
    try {
      let expression = input
        .replace(/sin\(/g, "Math.sin(")
        .replace(/cos\(/g, "Math.cos(")
        .replace(/tan\(/g, "Math.tan(")
        .replace(/sqrt\(/g, "Math.sqrt(")
        .replace(/log\(/g, "Math.log10(")
        .replace(/π/g, "Math.PI");

      setInput(eval(expression).toString());
    } catch {
      setInput("Error");
    }
  };

  const clear = () => {
    setInput("");
  };

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "#f4f4f4",
    },
    card: {
      width: "380px",
      backgroundColor: "#fff",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    },
    display: {
      width: "100%",
      height: "60px",
      fontSize: "24px",
      textAlign: "right",
      marginBottom: "15px",
      padding: "10px",
      border: "1px solid #ccc",
      borderRadius: "5px",
      boxSizing: "border-box",
    },
    buttons: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "10px",
    },
    button: {
      padding: "15px",
      fontSize: "18px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      backgroundColor: "#007bff",
      color: "white",
    },
  };

  const btns = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "+", "=",
    "sin(", "cos(", "tan(", "sqrt(",
    "log(", "π", "(", ")",
    "C"
  ];

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ textAlign: "center" }}>
          🔬 Scientific Calculator
        </h2>

        <input
          type="text"
          value={input}
          readOnly
          style={styles.display}
        />

        <div style={styles.buttons}>
          {btns.map((btn) => (
            <button
              key={btn}
              style={styles.button}
              onClick={() => {
                if (btn === "=") {
                  calculate();
                } else if (btn === "C") {
                  clear();
                } else {
                  handleClick(btn);
                }
              }}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ScientificCalculator;
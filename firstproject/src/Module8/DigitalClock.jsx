import React, { useEffect, useState } from "react";

function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "#f4f4f4",
    },
    card: {
      backgroundColor: "#fff",
      padding: "30px",
      borderRadius: "15px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      textAlign: "center",
      width: "350px",
    },
    title: {
      marginBottom: "20px",
      color: "#333",
    },
    clock: {
      fontSize: "3rem",
      fontWeight: "bold",
      color: "#007bff",
      letterSpacing: "3px",
    },
    date: {
      marginTop: "15px",
      fontSize: "1rem",
      color: "#666",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🕒 Digital Clock</h1>

        <div style={styles.clock}>
          {time.toLocaleTimeString()}
        </div>

        <div style={styles.date}>
          {time.toLocaleDateString()}
        </div>
      </div>
    </div>
  );
}

export default DigitalClock;
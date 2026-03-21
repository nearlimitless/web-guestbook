"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Entry type
type Entry = {
  id: number;
  name: string;
  message: string;
};

// Header Component
function Header({ darkMode, toggleDark }: { darkMode: boolean; toggleDark: () => void }) {
  return (
    <div
      style={{
        width: "100%",
        padding: "16px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "fixed",
        top: 0,
        left: 0,
        backgroundColor: darkMode ? "#1e293b" : "#ffffff",
        color: darkMode ? "#e2e8f0" : "#0f172a",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        zIndex: 1000,
      }}
    >
      <h1 style={{ margin: 0, fontSize: "18px" }}> Home </h1>
      <button
        onClick={toggleDark}
        style={{
          padding: "6px 12px",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
        }}
      >
        {darkMode ? "Light" : "Dark"}
      </button>
    </div>
  );
}

export default function Home() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const addEntry = () => {
    if (!name.trim() || !message.trim()) return;

    const newEntry: Entry = {
      id: Date.now(),
      name,
      message,
    };

    setEntries([newEntry, ...entries]);
    setName("");
    setMessage("");
  };

  const styles = {
    page: {
      minHeight: "100vh",
      paddingTop: "80px",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
      backgroundColor: darkMode ? "#0f172a" : "#f1f5f9",
      transition: "all 0.3s ease",
      padding: "20px",
    } as React.CSSProperties,

    card: {
      width: "100%",
      maxWidth: "500px",
      backgroundColor: darkMode ? "#1e293b" : "#ffffff",
      color: darkMode ? "#e2e8f0" : "#0f172a",
      padding: "20px",
      borderRadius: "16px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
      marginTop: "100px",
    } as React.CSSProperties,

    input: {
      width: "100%",
      padding: "10px",
      marginBottom: "10px",
      borderRadius: "10px",
      border: "1px solid #ccc",
      backgroundColor: darkMode ? "#334155" : "#fff",
      color: darkMode ? "#fff" : "#000",
    } as React.CSSProperties,

    button: {
      width: "100%",
      padding: "10px",
      borderRadius: "10px",
      border: "none",
      backgroundColor: "#3b82f6",
      color: "white",
      cursor: "pointer",
      fontWeight: "bold",
    } as React.CSSProperties,

    entry: {
      padding: "12px",
      borderRadius: "12px",
      marginTop: "10px",
      backgroundColor: darkMode ? "#334155" : "#f8fafc",
      border: "1px solid #ddd",
    } as React.CSSProperties,
  };

  return (
    <>
      <Header darkMode={darkMode} toggleDark={() => setDarkMode(!darkMode)} />

      <div style={styles.page}>
        <div style={styles.card}>
          <h1 style={{ fontSize: "large", padding: "5px" }}>Guestbook</h1>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />

          <textarea
            placeholder="Your message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={styles.input}
          />

          <button onClick={addEntry} style={styles.button}>
            Submit
          </button>

          <h2 style={{ marginTop: "20px" }}>Messages</h2>

          {entries.length === 0 && <p>No messages yet.</p>}

          {entries.map((entry) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={styles.entry}
            >
              <strong>{entry.name}</strong>
              <p>{entry.message}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
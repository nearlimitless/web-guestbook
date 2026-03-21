"use client";
import { useState } from "react";

// Define the type for an entry
type Entry = {
  id: number;
  name: string;
  message: string;
};

export default function Home() {
  const [name, setName] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [entries, setEntries] = useState<Entry[]>([]);

  const addEntry = () => {
    if (name.trim() === "" || message.trim() === "") return;

    const newEntry: Entry = {
      id: Date.now(),
      name,
      message,
    };

    setEntries([newEntry, ...entries]);
    setName("");
    setMessage("");
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto", padding: "20px" }}>
      <h1>Guestbook</h1>

      {/* Name Input */}
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setName(e.target.value)
        }
        style={{ width: "100%", marginBottom: "10px" }}
      />

      {/* Message Input */}
      <textarea
        placeholder="Your message"
        value={message}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
          setMessage(e.target.value)
        }
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <button onClick={addEntry}>Submit</button>

      <hr />

      {/* Entries */}
      <h2>Messages</h2>
      {entries.length === 0 && <p>No messages yet.</p>}

      {entries.map((entry) => (
        <div
          key={entry.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginTop: "10px",
          }}
        >
          <strong>{entry.name}</strong>
          <p>{entry.message}</p>
        </div>
      ))}
    </div>
  );
}
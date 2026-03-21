"use client";
import { useState } from "react";
import { motion } from "framer-motion";

// Entry type
type Entry = {
  id: number;
  name: string;
  message: string;
};

export default function Home() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);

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

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white shadow-xl rounded-2xl p-6">
        <h1 className="text-3xl font-bold mb-4 text-center">Guestbook</h1>

        {/* Inputs */}
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <textarea
            placeholder="Your message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={4}
          />

          <button
            onClick={addEntry}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-xl transition"
          >
            Submit Message
          </button>
        </div>

        {/* Entries */}
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-3">Messages</h2>

          {entries.length === 0 && (
            <p className="text-gray-500 text-sm">No messages yet.</p>
          )}

          <div className="space-y-3">
            {entries.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-gray-50 rounded-xl shadow-sm border"
              >
                <p className="font-semibold text-gray-800">{entry.name}</p>
                <p className="text-gray-600 text-sm mt-1">
                  {entry.message}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
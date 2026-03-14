'use client';

import { useState } from "react";

export default function TopicInput({ onExplain }: { onExplain: (topic: string) => void }) {
  const [topic, setTopic] = useState("");

  return (
    <div className="flex flex-col gap-3">
      <input
        className="border p-2 rounded"
        placeholder="Enter a topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={() => onExplain(topic)}
      >
        Explain Topic
      </button>
    </div>
  );
}
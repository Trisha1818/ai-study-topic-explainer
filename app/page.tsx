'use client';

import { useState } from "react";
import TopicInput from "../component/TopicInput";
import ExplanationCard from "../component/ExplanationCard";
import { getExplanation } from "../lib/aiClient";

export default function Home() {
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);

  const handleExplain = async (topic: string) => {
    setLoading(true);

    const result = await getExplanation(topic);

    setExplanation(result);
    setLoading(false);
  };

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-4">
        AI Study Topic Explainer
      </h1>

      <TopicInput onExplain={handleExplain} />

      {loading && <p>Generating explanation...</p>}

      {explanation && (
        <ExplanationCard explanation={explanation} />
      )}
    </main>
  );
}
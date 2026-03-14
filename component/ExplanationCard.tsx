export default function ExplanationCard({ explanation }: { explanation: string }) {
  return (
    <div className="border p-4 rounded mt-4">
      <h2 className="font-bold mb-2">Explanation</h2>
      <p>{explanation}</p>
    </div>
  );
}
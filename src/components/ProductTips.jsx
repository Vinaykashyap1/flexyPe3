export default function ProductTips({ category }) {
  const tips = {
    laptop: [
      "Keep battery between 20–80%",
      "Avoid heat exposure",
      "Complete first-time setup checklist",
    ],
    shoes: [
      "Clean after every 3–4 uses",
      "Store in dry place",
      "Use shoe trees for shape",
    ],
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow">
      <h3 className="text-lg font-semibold mb-3">
        Get the Most Out of Your Purchase
      </h3>

      <ul className="list-disc ml-5 space-y-1 text-gray-700">
        {tips[category]?.map((tip, index) => (
          <li key={index}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}

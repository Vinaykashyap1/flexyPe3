export default function UpsellCard({ category }) {
  if (category !== "laptop") return null;

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
      <h3 className="text-lg font-semibold mb-1">
        Protect Your Laptop
      </h3>
      <p className="text-gray-600 mb-3">
        Extend warranty by 1 year for ₹299  
        <span className="block text-sm text-gray-500">
          Added by 64% buyers
        </span>
      </p>

      <div className="flex gap-3">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">
          Add Protection
        </button>
        <button className="px-4 py-2 text-gray-600">
          No thanks
        </button>
      </div>
    </div>
  );
}

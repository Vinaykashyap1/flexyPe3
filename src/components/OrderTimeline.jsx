export default function OrderTimeline({ order }) {
  const steps = ["Order Confirmed", "Packed", "Shipped", "Out for Delivery"];

  return (
    <div className="bg-white rounded-xl p-6 shadow">
      <h2 className="text-xl font-semibold mb-2">Order #{order.id}</h2>
      <p className="text-gray-600 mb-4">
        Arriving by <span className="font-medium">{order.eta}</span>
      </p>

      <div className="flex justify-between">
        {steps.map((step) => (
          <div key={step} className="text-center">
            <div className="w-8 h-8 rounded-full bg-green-500 mx-auto mb-1"></div>
            <p className="text-sm">{step}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useNavigate } from "react-router-dom";

export default function DeliveryControls({ orderId }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl p-6 shadow">
      <h3 className="text-lg font-semibold mb-2">Manage Your Delivery</h3>
      <p className="text-gray-600 mb-4">
        Plans change. You can reschedule anytime.
      </p>

      <div className="flex gap-4">
        <button
          onClick={() => navigate(`/order/${orderId}/reschedule`)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Reschedule Delivery
        </button>

        <button className="px-4 py-2 border rounded-lg">
          Update Instructions
        </button>
      </div>
    </div>
  );
}

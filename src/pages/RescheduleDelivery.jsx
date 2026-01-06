import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./RescheduleDelivery.css";

export default function RescheduleDelivery() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [plan, setPlan] = useState("oneTime");

  // 🔹 Ads data
  const adsPrimary = [
    "Priority Delivery – ₹79",
    "Packaging Protection – ₹49",
    "Same-Day Delivery – ₹129",
  ];

  const adsSecondary = [
    "Delivery Flex Pass – ₹99/month",
    "Unlimited reschedules",
    "Cancel anytime",
  ];

  const handleConfirm = () => {
    if (!date || !slot) {
      alert("Please select date and time slot");
      return;
    }

    alert(
      plan === "oneTime"
        ? "Delivery rescheduled successfully (₹49 charged)"
        : "Delivery Flex Pass activated (₹99/month)"
    );

    navigate(`/order/${id}/dashboard`);
  };

  return (
    <div className="reschedule-container">
      {/* 🔹 70–30 LAYOUT WRAPPER */}
      <div className="reschedule-layout">

        {/* ================= LEFT: 70% MAIN CONTENT ================= */}
        <div className="reschedule-content">

          <h1 className="page-title">Reschedule Delivery</h1>
          <p className="page-subtitle">
            Change your delivery date or time at your convenience
          </p>

          {/* DATE */}
          <div className="section">
            <label>Select New Delivery Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* SLOT */}
          <div className="section">
            <label>Select Time Slot</label>
            <select value={slot} onChange={(e) => setSlot(e.target.value)}>
              <option value="">Choose a slot</option>
              <option>9 AM – 12 PM</option>
              <option>12 PM – 3 PM</option>
              <option>3 PM – 6 PM</option>
              <option>6 PM – 9 PM</option>
            </select>
          </div>

          {/* PRICING */}
          <div className="pricing-section">
            <h3>Choose a Plan</h3>

            <div
              className={`plan-card ${plan === "oneTime" ? "active" : ""}`}
              onClick={() => setPlan("oneTime")}
            >
              <div className="abcd">
                <h4>One-Time Reschedule</h4>
                <p>₹49 per change</p>
                <span>Best if you rarely reschedule</span>
              </div>
            </div>

            <div
              className={`plan-card ${plan === "subscription" ? "active" : ""}`}
              onClick={() => setPlan("subscription")}
            >
              <h4>Delivery Flex Pass</h4>
              <p>₹99 / month</p>
              <span>Unlimited reschedules + priority support</span>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="action-buttons">
            <button className="cancel-btn" onClick={() => navigate(-1)}>
              Cancel
            </button>

            <button className="confirm-btn" onClick={handleConfirm}>
              Confirm Changes
            </button>
          </div>

        </div>

        {/* ================= RIGHT: 30% ADS COLUMN ================= */}
        <div className="reschedule-ads">

          {/* ADS SECTION 1 */}
          <div className="ads-card">
            <h4>Helpful Add-ons</h4>

            {adsPrimary.map((ad, index) => (
              <div key={index} className="ads-item">
                {ad}
              </div>
            ))}
          </div>

          {/* ADS SECTION 2 */}
          <div className="ads-card highlight">
            <h4>Save More with Subscription</h4>

            {adsSecondary.map((ad, index) => (
              <div key={index} className="ads-item">
                {ad}
              </div>
            ))}

            <button className="ads-btn">
              Activate Flex Pass
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

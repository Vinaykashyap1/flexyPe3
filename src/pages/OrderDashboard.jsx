import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./OrderDashboard.css";

export default function OrderDashboard() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const category = location.state?.category || "laptop";
  const [showUpsell, setShowUpsell] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 300) setShowUpsell(true);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const productData = {
    laptop: {
      name: "Laptop Pro 14",
      emoji: "💻",
      tips: [
        "Keep battery level between 20–80%",
        "Avoid placing laptop on soft surfaces",
        "Complete system updates during first setup",
      ],
      upsell: {
        title: "Extend Laptop Warranty",
        desc: "1-year extended warranty for ₹299",
      },
      ads: [
        "Laptop Sleeve – ₹799",
        "Wireless Mouse – ₹599",
      ],
      mapQuery: "electronics store near me",
    },
    shoes: {
      name: "Running Shoes",
      emoji: "👟",
      tips: [
        "Clean shoes after every 3–4 uses",
        "Store in a dry, ventilated place",
        "Avoid machine wash",
      ],
      upsell: {
        title: "Anti-Odor Protection",
        desc: "Shoe care spray for ₹199",
      },
      ads: [
        "Extra Laces – ₹149",
        "Shoe Cleaning Kit – ₹299",
      ],
      mapQuery: "sports shoe store near me",
    },
    bike: {
      name: "Mountain Bike X1",
      emoji: "🚲",
      tips: [
        "Check tyre pressure before riding",
        "Lubricate chain every 100 km",
        "Avoid water wash for 48 hours",
      ],
      upsell: {
        title: "Bike Protection Plan",
        desc: "Frame damage + free servicing for ₹499",
      },
      ads: [
        "Bike Helmet – ₹1,299",
        "LED Safety Lights – ₹499",
      ],
      mapQuery: "bike service center near me",
    },
  };

  const product = productData[category];

  return (
    <div className="dashboard-container">
      <div className="dashboard-content layout-grid">

        {/* LEFT: MAIN CONTENT */}
        <div className="main-column">

          {/* ORDER SUMMARY */}
          <div className="card">
            <h2 className="card-title">
              {product.emoji} Order #{id}
            </h2>
            <p className="muted-text">
              Product: <b>{product.name}</b>
            </p>

            <div className="timeline">
              <span className="active">Order Confirmed</span>
              <span className="active">Packed</span>
              <span className="active">Shipped</span>
              <span>Out for Delivery</span>
            </div>

            <p className="eta">
              Estimated Delivery: <b>Jan 10, 2026</b>
            </p>
          </div>

          {/* DELIVERY CONTROLS */}
          <div className="card">
            <h3 className="card-subtitle">Manage Your Delivery</h3>
            <p className="muted-text">
              Plans change — reschedule delivery anytime.
            </p>

            <button
              className="primary-btn"
              onClick={() => navigate(`/order/${id}/reschedule`)}
            >
              Reschedule Delivery
            </button>
          </div>

          {/* PRODUCT TIPS */}
          <div className="card">
            <h3 className="card-subtitle">
              Clean, covered, and cared for — just how it should be
            </h3>

            <ul className="tips-list">
              {product.tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>

          {/* CONTEXTUAL UPSELL */}
          {showUpsell && (
            <div className="card upsell-card">
              <h3>{product.upsell.title}</h3>
              <p>{product.upsell.desc}</p>

              <div className="btn-group">
                <button className="primary-btn">Add</button>
                <button className="secondary-btn">No thanks</button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: ADVERTISEMENT + MAP COLUMN */}
        <div className="ad-column">

          {/* Advertisement Section */}
          <div className="ad-card">
            <h4>Recommended for you</h4>

            {product.ads.map((item, index) => (
              <div key={index} className="ad-item">
                {item}
              </div>
            ))}

            <button className="ad-btn">View More</button>
          </div>

          {/* NEW: GOOGLE MAP SECTION */}
          <div className="map-card">
            <h4>Nearby Partner Shops</h4>

            <div className="map-container">
              <iframe
                title="Nearby Shops"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  product.mapQuery
                )}&output=embed`}
                loading="lazy"
                allowFullScreen
              ></iframe>
            </div>

            <p className="map-text">
              Find nearby authorised stores for accessories, service, and support.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

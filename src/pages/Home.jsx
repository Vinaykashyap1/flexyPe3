import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  const products = [
    {
      id: "101",
      name: "Laptop",
      description: "Warranty, delivery control & care tips",
      emoji: "💻",
      category: "laptop",
    },
    {
      id: "102",
      name: "Shoes",
      description: "Delivery reschedule & shoe care",
      emoji: "👟",
      category: "shoes",
    },
    {
      id: "103",
      name: "Bike",
      description: "Heavy delivery, service & protection",
      emoji: "🚲",
      category: "bike",
    },
  ];

  const openDashboard = (product) => {
    navigate(`/order/${product.id}/dashboard`, {
      state: { category: product.category },
    });
  };

  return (
    <div className="home-container">
      <h1 className="home-title">Smart Order Companion</h1>
      <p className="home-subtitle">
        Choose a product to view its post-purchase experience
      </p>

      <div className="product-grid">
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => openDashboard(product)}
          >
            <div className="product-icon">{product.emoji}</div>
            <h2 className="product-name">{product.name}</h2>
            <p className="product-desc">{product.description}</p>
            <button className="product-btn">
              View Order Dashboard
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

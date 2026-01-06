import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import OrderDashboard from "./pages/OrderDashboard";
import RescheduleDelivery from "./pages/RescheduleDelivery";

// Temporary placeholder


export default function App() {
  return (
    <Router>
      <Routes>

        {/* Home page */}
        <Route path="/" element={<Home />} />

        {/* Post-purchase dashboard */}
        <Route path="/order/:id/dashboard" element={<OrderDashboard />} />

        {/* Delivery reschedule */}
        <Route path="/order/:id/reschedule" element={<RescheduleDelivery />} />

        {/* 404 */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center">
              <h1 className="text-xl">404 – Page Not Found</h1>
            </div>
          }
        />

      </Routes>
    </Router>
    
  );
}

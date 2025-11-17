import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const BACKEND_URL = "http://localhost:5000/api";

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      if (!user) return;

      try {
        const token = await user.getIdToken();

        const res = await axios.get(`${BACKEND_URL}/order/history`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setOrders(res.data || []);
      } catch (err) {
        console.error("Order page load error:", err);
      }

      setLoading(false);
    };

    loadOrders();
  }, [user]);

  if (loading) return <p style={{ padding: 20 }}>Loading your orders...</p>;

  return (
    <div className="qb-page">
      <h2 className="page-title">My Orders</h2>

      {orders.length === 0 ? (
        <p style={{ marginTop: 20 }}>You have no orders yet.</p>
      ) : (
        <div style={{ marginTop: 20 }}>
          {orders.map((order) => (
            <div
              key={order.id}
              style={{
                background: "#fff",
                borderRadius: 14,
                padding: "18px 22px",
                marginBottom: 18,
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                border: "1px solid #f1d0d0"
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 10,
                  fontWeight: 700,
                  fontSize: 16
                }}
              >
                <span>Order ID: {order.id}</span>
                <span style={{ color: "#e63946" }}>₹{order.amount}</span>
              </div>

              {/* Items */}
              <div style={{ marginTop: 10 }}>
                <strong>Items:</strong>
                <ul style={{ marginTop: 8, paddingLeft: 18 }}>
                  {order.items.map((item, i) => (
                    <li
                      key={i}
                      style={{
                        fontSize: 14,
                        marginBottom: 4,
                        lineHeight: 1.4
                      }}
                    >
                      {item.name} × {item.qty} — ₹{item.price}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Date */}
              <div
                style={{
                  marginTop: 12,
                  fontSize: 13,
                  opacity: 0.7
                }}
              >
                {new Date(order.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;

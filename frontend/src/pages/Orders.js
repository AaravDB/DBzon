import { useEffect, useState } from "react";
import API from "../services/api";

export default function Orders() {
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    API.get("/orders/my").then(res => setOrders(res.data));
  }, []);

  if (!orders) return <h3>Loading orders...</h3>;
  if (orders.length === 0) return <h3>No orders yet</h3>;

  return (
    <div style={{ maxWidth: 700, margin: "30px auto" }}>
      <h2>My Orders</h2>

      {orders.map(order => (
        <div
          key={order._id}
          style={{
            background: "#fff",
            padding: 15,
            marginBottom: 15,
            borderRadius: 6
          }}
        >
          <div style={{ fontSize: 12, color: "#666" }}>
            {new Date(order.createdAt).toLocaleString()}
          </div>

          <ul>
            {order.products.map(p => (
              <li key={p._id}>
                {p.name} — ₹{p.price}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

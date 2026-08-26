import { useEffect, useState } from "react";
import API from "../services/api";
import { getRole } from "../services/auth";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState([]);

  const role = getRole();

  const fetchCart = async () => {
    const res = await API.get("/cart");
    setCart(res.data);
  };

  // fetch cart
  useEffect(() => {
    if (role === "USER") {
      fetchCart();
    }
  }, [role]);

  // fetch cart-based recommendations
  useEffect(() => {
    if (cart && cart.items.length > 0) {
      const productIds = cart.items
        .filter(item => item.productId)
        .map(item => item.productId._id);

      API.post("/recommendations/cart", { productIds })
        .then(res => setRecommendations(res.data))
        .catch(() => setRecommendations([]));
    }
  }, [cart]);

  if (role === "SELLER") {
    return <h3>Sellers cannot access the cart</h3>;
  }

  if (!cart) return <h3>Loading cart...</h3>;
  if (cart.items.length === 0) return <h3>Cart is empty</h3>;

  const updateQty = async (productId, qty) => {
    setLoading(true);
    try {
      if (qty <= 0) {
        await API.post("/cart/remove", { productId });
      } else {
        await API.post("/cart/update", { productId, qty });
      }
      fetchCart();
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (productId) => {
    setLoading(true);
    try {
      await API.post("/cart/remove", { productId });
      fetchCart();
    } finally {
      setLoading(false);
    }
  };

  const checkout = async () => {
    setLoading(true);
    try {
      await API.post("/orders/checkout");
      alert("Order placed successfully");
      fetchCart();
    } catch (err) {
      alert(err.response?.data?.msg || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  const total = cart.items
    .filter(item => item.productId)
    .reduce(
      (sum, item) => sum + item.productId.price * item.qty,
      0
    );

  return (
    <div style={{ maxWidth: 700, margin: "30px auto" }}>
      <h2>Your Cart</h2>

      {cart.items
        .filter(item => item.productId)
        .map(item => (
          <div key={item._id} style={row}>
            <span style={{ flex: 2 }}>{item.productId.name}</span>

            <input
              type="number"
              min="0"
              value={item.qty}
              onChange={e =>
                updateQty(item.productId._id, Number(e.target.value))
              }
              style={{ width: 60 }}
              disabled={loading}
            />

            <span>₹{item.productId.price * item.qty}</span>

            <button
              onClick={() => removeItem(item.productId._id)}
              disabled={loading}
            >
              Remove
            </button>
          </div>
        ))}

      <h3>Total: ₹{total}</h3>

      <button
        onClick={checkout}
        disabled={loading}
        style={{
          marginTop: 15,
          padding: "10px 16px",
          background: "#2e7d32",
          color: "#fff",
          border: "none",
          borderRadius: 4
        }}
      >
        {loading ? "Placing order..." : "Checkout"}
      </button>

      {recommendations.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <h3>You may also like</h3>

          <div style={{ display: "flex", gap: 15 }}>
            {recommendations.map(p => (
              <div
                key={p._id}
                style={{
                  background: "#fff",
                  padding: 10,
                  borderRadius: 6,
                  width: 150
                }}
              >
                <strong>{p.name}</strong>
                <div>₹{p.price}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      {cart.items.length > 0 && recommendations.length === 0 && (
  <p style={{ marginTop: 40, color: "#777" }}>
    No recommendations yet — keep shopping!
  </p>
)}
    </div>
  );
}

const row = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  background: "#fff",
  padding: 10,
  marginBottom: 8,
  borderRadius: 6
};
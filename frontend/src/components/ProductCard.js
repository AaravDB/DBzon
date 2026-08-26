import { useState } from "react";
import API from "../services/api";
import { isLoggedIn, getRole } from "../services/auth";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const addToCart = async () => {
    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }

    if (getRole() === "SELLER") {
      alert("Sellers cannot purchase products.");
      return;
    }

    if (qty <= 0) return;

    setLoading(true);
    try {
      await API.post("/cart/add", {
        productId: product._id,
        qty
      });
      alert("Added to cart");
    } catch {
      alert("Failed to add to cart");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <h4>{product.name}</h4>
      <p>₹{product.price}</p>

      <input
        type="number"
        min="1"
        value={qty}
        onChange={e => setQty(Number(e.target.value))}
        style={{ width: 60 }}
      />

      <br /><br />

      <button onClick={addToCart} disabled={loading}>
        {loading ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    padding: 16,
    borderRadius: 8
  }
};

import { useEffect, useState } from "react";
import API from "../services/api";

export default function SellerDashboard() {
  const [products, setProducts] = useState(null);
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    inventory: ""
  });
const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    const res = await API.get("/seller/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const createProduct = async () => {
    if (!form.name || !form.price || !form.inventory) {
      alert("Name, price and inventory are required");
      return;
    }

    await API.post("/seller/products", {
      ...form,
      price: Number(form.price),
      inventory: Number(form.inventory)
    });

    setForm({ name: "", category: "", price: "", inventory: "" });
    fetchProducts();
  };

  const updateProduct = async (id, price, inventory) => {
    await API.put(`/seller/products/${id}`, {
      price: Number(price),
      inventory: Number(inventory)
    });
    fetchProducts();
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product permanently?")) return;
    await API.delete(`/seller/products/${id}`);
    fetchProducts();
  };

  if (!products) return <h3>Loading products...</h3>;

  return (
    <div style={{ maxWidth: 900, margin: "30px auto" }}>
      <h2>Seller Dashboard</h2>

      {/* Create product */}
      <div style={box}>
        <h4>Add Product</h4>

        <input
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Category"
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
        />
        <input
          type="number"
          placeholder="Inventory"
          value={form.inventory}
          onChange={e => setForm({ ...form, inventory: e.target.value })}
        />

        <br /><br />
        <button onClick={createProduct}>Create Product</button>
      </div>

      {/* Product list */}
      <h4>My Products</h4>

      {products.length === 0 && <p>No products yet</p>}

      {products.map(p => (
        <div key={p._id} style={row}>
          <div style={{ flex: 2 }}>
            <strong>{p.name}</strong>
            <div style={{ fontSize: 12, color: "#666" }}>{p.category}</div>
          </div>

          <input
            type="number"
            defaultValue={p.price}
            onBlur={e => updateProduct(p._id, e.target.value, p.inventory)}
          />

          <input
            type="number"
            defaultValue={p.inventory}
            onBlur={e => updateProduct(p._id, p.price, e.target.value)}
          />

          <button  onClick={() => deleteProduct(p._id)} disabled={loading}> {loading ? "deleting" : "delete"}</button>
        </div>
      ))}
    </div>
  );
}

const box = {
  background: "#fff",
  padding: 15,
  marginBottom: 20,
  borderRadius: 6
};

const row = {
  display: "flex",
  gap: 10,
  alignItems: "center",
  background: "#fff",
  padding: 10,
  marginBottom: 8,
  borderRadius: 6
};

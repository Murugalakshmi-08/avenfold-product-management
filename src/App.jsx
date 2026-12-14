import { useEffect, useState } from "react";
import "./App.css";

const emptyForm = {
  productName: "",
  productCode: "",
  category: "",
  brand: "",
  purchasePrice: "",
  sellingPrice: "",
  quantity: "",
  unit: "",
  description: "",
  status: "Active",
};

function App() {
  const [products, setProducts] = useState(() => {
    return JSON.parse(localStorage.getItem("products")) || [];
  });

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.productName.trim() ||
      !form.productCode.trim() ||
      !form.category ||
      form.purchasePrice === "" ||
      form.sellingPrice === "" ||
      form.quantity === "" ||
      !form.unit ||
      !form.status
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (
      Number(form.purchasePrice) <= 0 ||
      Number(form.sellingPrice) <= 0
    ) {
      setError("Prices must be greater than zero.");
      return;
    }

    if (Number(form.quantity) < 0) {
      setError("Quantity cannot be negative.");
      return;
    }

    const duplicate = products.some(
      (p) =>
        p.productCode.toLowerCase() === form.productCode.trim().toLowerCase() &&
        p.id !== editingId
    );

    if (duplicate) {
      setError("Product code already exists.");
      return;
    }

    if (editingId) {
      setProducts(
        products.map((p) =>
          p.id === editingId
            ? { ...form, id: editingId }
            : p
        )
      );
      setEditingId(null);
    } else {
      const newProduct = {
        ...form,
        id: Date.now(),
      };
      setProducts([...products, newProduct]);
    }

    setForm(emptyForm);
  };

  const handleEdit = (product) => {
    setForm({
      ...product,
      purchasePrice: String(product.purchasePrice),
      sellingPrice: String(product.sellingPrice),
      quantity: String(product.quantity),
    });
    setEditingId(product.id);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.productName.toLowerCase().includes(search.toLowerCase()) ||
      p.productCode.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "" || p.category === categoryFilter;

    const matchesStatus =
      statusFilter === "" || p.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const activeCount = products.filter(
    (p) => p.status === "Active"
  ).length;

  const lowStock = products.filter(
    (p) => Number(p.quantity) <= 5
  ).length;

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Product Management System</h1>
          <p>Manage your products and inventory</p>
        </div>
        <span className="brand">AVENFOLD</span>
      </header>

      <main className="container">
        <section className="stats">
          <div className="stat-card">
            <h3>Total Products</h3>
            <h2>{products.length}</h2>
          </div>
          <div className="stat-card">
            <h3>Active Products</h3>
            <h2>{activeCount}</h2>
          </div>
          <div className="stat-card">
            <h3>Low Stock</h3>
            <h2>{lowStock}</h2>
          </div>
        </section>

        <section className="panel">
          <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label>Product ID</label>
                <input
                  value={editingId || "Auto Generated"}
                  disabled
                />
              </div>

              <div className="field">
                <label>Product Name *</label>
                <input
                  name="productName"
                  value={form.productName}
                  onChange={handleChange}
                  placeholder="Enter product name"
                />
              </div>

              <div className="field">
                <label>Product Code *</label>
                <input
                  name="productCode"
                  value={form.productCode}
                  onChange={handleChange}
                  placeholder="Enter product code"
                />
              </div>

              <div className="field">
                <label>Category *</label>
                <select name="category" value={form.category} onChange={handleChange}>
                  <option value="">Select category</option>
                  <option>Electronics</option>
                  <option>Clothing</option>
                  <option>Grocery</option>
                  <option>Others</option>
                </select>
              </div>

              <div className="field">
                <label>Brand</label>
                <input
                  name="brand"
                  value={form.brand}
                  onChange={handleChange}
                  placeholder="Enter brand"
                />
              </div>

              <div className="field">
                <label>Purchase Price *</label>
                <input
                  type="number"
                  min="0.01"
                  step="any"
                  name="purchasePrice"
                  value={form.purchasePrice}
                  onChange={handleChange}
                  placeholder="Enter purchase price"
                />
              </div>

              <div className="field">
                <label>Selling Price *</label>
                <input
                  type="number"
                  min="0.01"
                  step="any"
                  name="sellingPrice"
                  value={form.sellingPrice}
                  onChange={handleChange}
                  placeholder="Enter selling price"
                />
              </div>

              <div className="field">
                <label>Quantity *</label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  placeholder="Enter quantity"
                />
              </div>

              <div className="field">
                <label>Unit *</label>
                <select name="unit" value={form.unit} onChange={handleChange}>
                  <option value="">Select unit</option>
                  <option>Pieces</option>
                  <option>Kg</option>
                  <option>Litre</option>
                </select>
              </div>

              <div className="field">
                <label>Status *</label>
                <select name="status" value={form.status} onChange={handleChange}>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="field full">
                <label>Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Enter product description"
                  rows="3"
                />
              </div>
            </div>

            {error && <p className="error">{error}</p>}

            <div className="form-actions">
              <button type="submit" className="primary-btn">
                {editingId ? "Update Product" : "Add Product"}
              </button>
              <button type="button" className="secondary-btn" onClick={handleCancel}>
                Clear
              </button>
            </div>
          </form>
        </section>

        <section className="panel">
          <h2>Product List</h2>

          <div className="filters">
            <input
              placeholder="Search by name or code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">All Categories</option>
              <option>Electronics</option>
              <option>Clothing</option>
              <option>Grocery</option>
              <option>Others</option>
            </select>

            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All Status</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Code</th>
                  <th>Category</th>
                  <th>Purchase Price</th>
                  <th>Selling Price</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.productName}</td>
                    <td>{p.productCode}</td>
                    <td>{p.category}</td>
                    <td>₹{p.purchasePrice}</td>
                    <td>₹{p.sellingPrice}</td>
                    <td>{p.quantity} {p.unit}</td>
                    <td>
                      <span className={p.status === "Active" ? "active" : "inactive"}>
                        {p.status}
                      </span>
                    </td>
                    <td className="actions">
                      <button className="edit-btn" onClick={() => handleEdit(p)}>
                        Edit
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(p.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan="9" className="empty">
                      No products found. Add your first product!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AdminNewProductPage({ onAddProduct, onAdminLogout }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [brand, setBrand] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Nyheter");

  function handleSubmit(event) {
    event.preventDefault();
    onAddProduct({
      name,
      description,
      image,
      brand,
      sku,
      price: Number(price),
      category,
    });
    navigate("/admin/products");
  }

  return (
    <main className="admin-shell">
      <header className="admin-header-bar">Administration</header>
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <p className="admin-sidebar-title">Produkter</p>
        </aside>

        <section className="admin-content">
          <div className="admin-top">
            <h1>Ny produkt</h1>
            <button type="button" onClick={onAdminLogout}>
              Logga ut
            </button>
          </div>

          <div className="admin-links-row">
            <Link to="/admin/products" className="back-link">
              Till produkter
            </Link>
          </div>

          <form className="account-form admin-form" onSubmit={handleSubmit}>
            <label>
              Namn
              <input value={name} onChange={(event) => setName(event.target.value)} required />
            </label>
            <label>
              Beskrivning
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={5}
                required
              />
            </label>
            <label>
              Bild (URL)
              <input value={image} onChange={(event) => setImage(event.target.value)} required />
            </label>
            <label>
              Märke
              <input value={brand} onChange={(event) => setBrand(event.target.value)} required />
            </label>
            <label>
              SKU
              <input value={sku} onChange={(event) => setSku(event.target.value)} required />
            </label>
            <label>
              Pris
              <input
                type="number"
                min="1"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                required
              />
            </label>
            <label>
              Kategori
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                <option>Nyheter</option>
                <option>Topplistan</option>
                <option>Rea</option>
                <option>Kampanjer</option>
              </select>
            </label>
            <button type="submit">Lägg till</button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default AdminNewProductPage;

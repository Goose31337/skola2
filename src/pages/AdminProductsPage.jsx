import { Link } from "react-router-dom";

function AdminProductsPage({ products, onLoadDemoProducts, onAdminLogout }) {
  return (
    <main className="admin-shell">
      <header className="admin-header-bar">Administration</header>
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <p className="admin-sidebar-title">Produkter</p>
        </aside>

        <section className="admin-content">
          <div className="admin-top">
            <h1>Produkter</h1>
            <button type="button" onClick={onAdminLogout}>
              Logga ut
            </button>
          </div>

          <div className="admin-actions">
            <button type="button" onClick={onLoadDemoProducts}>
              Ladda produkter
            </button>
            <Link to="/admin/products/new" className="back-link admin-new-btn">
              Ny produkt
            </Link>
          </div>

          <table className="admin-table">
            <thead>
              <tr>
                <th>Namn</th>
                <th>SKU</th>
                <th>Pris</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.sku || "-"}</td>
                  <td>{product.price} SEK</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </main>
  );
}

export default AdminProductsPage;

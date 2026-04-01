import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLoginPage({ onAdminLogin }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const ok = onAdminLogin(username, password);
    if (!ok) {
      setError("Fel användarnamn eller lösenord.");
      return;
    }
    navigate("/admin/products");
  }

  return (
    <main className="container policy-page">
      <h1>Admin login</h1>
      <p>Logga in som admin för att hantera produkter.</p>
      <form className="account-form" onSubmit={handleSubmit}>
        <label>
          Användarnamn
          <input
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
        </label>
        <label>
          Lösenord
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button type="submit">Logga in</button>
      </form>
      <p className="admin-hint">Demo-inloggning: admin / admin123</p>
    </main>
  );
}

export default AdminLoginPage;

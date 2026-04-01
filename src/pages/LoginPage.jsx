import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function LoginPage({ language, onLogin }) {
  const isSv = language === "sv";
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const ok = onLogin(email, password);
    if (ok) {
      navigate("/mina-ordrar");
      return;
    }
    setError(isSv ? "Fel e-post eller lösenord." : "Wrong email or password.");
  }

  return (
    <main className="container policy-page">
      <h1>{isSv ? "Logga in" : "Login"}</h1>
      <p>
        {isSv
          ? "Logga in för att se dina ordrar och hantera ditt konto."
          : "Log in to see your orders and manage your account."}
      </p>

      <form className="account-form" onSubmit={handleSubmit}>
        <label>
          E-post
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <label>
          {isSv ? "Lösenord" : "Password"}
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>

        {error && <p className="form-error">{error}</p>}
        <button type="submit">{isSv ? "Logga in" : "Login"}</button>
      </form>

      <p>
        {isSv ? "Har du inget konto?" : "Don't have an account?"}{" "}
        <Link to="/konto">{isSv ? "Skapa konto" : "Create account"}</Link>
      </p>
    </main>
  );
}

export default LoginPage;

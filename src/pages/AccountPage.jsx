import { useState } from "react";
import { Link } from "react-router-dom";

function AccountPage({ language, onCreateAccount }) {
  const isSv = language === "sv";
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const ok = onCreateAccount(formData);
    if (!ok) {
      setError(
        isSv
          ? "E-postadressen används redan. Testa en annan."
          : "Email already exists. Try another one."
      );
      return;
    }
    setError("");
    setIsSubmitted(true);
  }

  return (
    <main className="container policy-page">
      <h1>{isSv ? "Skapa konto" : "Create account"}</h1>
      <p>
        {isSv
          ? "Fyll i formuläret nedan för att skapa ett konto hos GooseNest."
          : "Fill in the form below to create an account at GooseNest."}
      </p>

      {!isSubmitted ? (
        <form className="account-form" onSubmit={handleSubmit}>
          <label>
            {isSv ? "Förnamn" : "First name"}
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            {isSv ? "Efternamn" : "Last name"}
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            E-post
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            {isSv ? "Lösenord" : "Password"}
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit">
            {isSv ? "Skapa konto" : "Create account"}
          </button>
          {error && <p className="form-error">{error}</p>}
        </form>
      ) : (
        <p>
          {isSv
            ? "Tack! Ditt konto är skapat (demo-läge)."
            : "Thanks! Your account is created (demo mode)."}
        </p>
      )}

      <Link to="/" className="back-link">
        {isSv ? "Tillbaka till startsidan" : "Back to homepage"}
      </Link>
    </main>
  );
}

export default AccountPage;

import { Link } from "react-router-dom";

function PrivacyPolicyPage({ language }) {
  const isSv = language === "sv";

  return (
    <main className="container policy-page">
      <h1>{isSv ? "Integritetspolicy" : "Privacy Policy"}</h1>
      <p>
        {isSv
          ? "Din integritet är viktig för oss på GooseNest."
          : "Your privacy is important to us at GooseNest."}
      </p>

      <h3>{isSv ? "Information vi samlar in" : "Information we collect"}</h3>
      <p>
        {isSv
          ? "Vi samlar in namn, e-post och leveransuppgifter för att kunna hantera din beställning."
          : "We collect your name, email, and delivery details to process your order."}
      </p>

      <h3>{isSv ? "Hur informationen används" : "How information is used"}</h3>
      <p>
        {isSv
          ? "Uppgifterna används för orderhantering, kundsupport och förbättring av vår butik."
          : "This information is used for order processing, customer support, and improving our store."}
      </p>

      <h3>{isSv ? "Delning av information" : "Sharing information"}</h3>
      <p>
        {isSv
          ? "Vi säljer inte dina personuppgifter. Endast betrodda leverans- och betalpartners kan få nödvändig information."
          : "We do not sell your personal data. Only trusted shipping and payment partners receive necessary information."}
      </p>

      <Link to="/" className="back-link">
        {isSv ? "Tillbaka till startsidan" : "Back to homepage"}
      </Link>
    </main>
  );
}

export default PrivacyPolicyPage;

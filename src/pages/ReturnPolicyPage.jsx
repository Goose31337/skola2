import { Link } from "react-router-dom";

function ReturnPolicyPage({ language }) {
  const isSv = language === "sv";

  return (
    <main className="container policy-page">
      <h1>{isSv ? "Returpolicy" : "Return Policy"}</h1>
      <p>
        {isSv
          ? "Vi vill att du ska känna dig trygg med ditt köp hos GooseNest."
          : "We want you to feel confident with your purchase at GooseNest."}
      </p>

      <h3>{isSv ? "Returtid" : "Return window"}</h3>
      <p>
        {isSv
          ? "Du kan returnera produkter inom 14 dagar från att du mottagit din beställning."
          : "You can return products within 14 days from the date you receive your order."}
      </p>

      <h3>{isSv ? "Produktens skick" : "Product condition"}</h3>
      <p>
        {isSv
          ? "Produkter måste vara oanvända och i originalskick med etiketter kvar."
          : "Products must be unused and in original condition with tags attached."}
      </p>

      <h3>{isSv ? "Återbetalning" : "Refunds"}</h3>
      <p>
        {isSv
          ? "När returen är godkänd återbetalas beloppet till samma betalmetod inom 5-10 arbetsdagar."
          : "Once your return is approved, the amount is refunded to your original payment method within 5-10 business days."}
      </p>

      <Link to="/" className="back-link">
        {isSv ? "Tillbaka till startsidan" : "Back to homepage"}
      </Link>
    </main>
  );
}

export default ReturnPolicyPage;

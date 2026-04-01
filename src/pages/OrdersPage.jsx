function OrdersPage({ language, currentUser, orders }) {
  const isSv = language === "sv";

  return (
    <main className="container policy-page">
      <h1>{isSv ? "Mina ordrar" : "My orders"}</h1>
      <p>
        {isSv
          ? `Inloggad som: ${currentUser?.email}`
          : `Logged in as: ${currentUser?.email}`}
      </p>

      {orders.length === 0 && (
        <p>{isSv ? "Du har inga ordrar ännu." : "You have no orders yet."}</p>
      )}

      {orders.map((order) => (
        <article key={order.id} className="order-card">
          <h3>
            {isSv ? "Order" : "Order"} #{order.id}
          </h3>
          <p>
            {isSv ? "Datum" : "Date"}: {order.date}
          </p>
          <p>
            {isSv ? "Totalt" : "Total"}: {order.total} SEK
          </p>
          <ul>
            {order.items.map((item) => (
              <li key={`${order.id}-${item.id}-${item.size}`}>
                {item.name} ({isSv ? "storlek" : "size"} {item.size}) x {item.quantity}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </main>
  );
}

export default OrdersPage;

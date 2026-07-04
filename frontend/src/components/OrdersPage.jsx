export default function OrdersPage({ orders }) {
  return (
    <section className="page-section">
      <header className="page-header">
        <div>
          <p className="eyebrow">Order history</p>
          <h1>Orders</h1>
          <p>Review completed transactions and track sales over time.</p>
        </div>
      </header>

      <div className="panel">
        {orders.length === 0 ? (
          <p className="empty-state">No orders have been created yet.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Subtotal</th>
                  <th>Discount</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customerName}</td>
                    <td>{new Date(order.date).toLocaleString()}</td>
                    <td>${order.subtotal.toFixed(2)}</td>
                    <td>${order.discount.toFixed(2)}</td>
                    <td>${order.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

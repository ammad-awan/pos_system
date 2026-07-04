export default function Dashboard({ products, customers, orders, categories }) {
  const totalSales = orders.reduce((sum, order) => sum + order.total, 0)
  const productsAvailable = products.length
  const customersCount = customers.length
  const ordersCount = orders.length
  const lowStock = products.filter((product) => product.stock <= 5).length

  const recentOrders = orders.slice(0, 5)

  return (
    <section className="page-section">
      <header className="page-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Welcome back</h1>
          <p>Manage inventory, customer profiles, sales, and checkout from one screen.</p>
        </div>
      </header>

      <div className="summary-grid large">
        <article className="card">
          <p className="card-label">Total sales</p>
          <strong>${totalSales.toFixed(2)}</strong>
        </article>
        <article className="card">
          <p className="card-label">Orders</p>
          <strong>{ordersCount}</strong>
        </article>
        <article className="card">
          <p className="card-label">Products</p>
          <strong>{productsAvailable}</strong>
        </article>
        <article className="card">
          <p className="card-label">Customers</p>
          <strong>{customersCount}</strong>
        </article>
        <article className="card">
          <p className="card-label">Low stock items</p>
          <strong>{lowStock}</strong>
        </article>
        <article className="card">
          <p className="card-label">Categories</p>
          <strong>{categories.length}</strong>
        </article>
      </div>

      <div className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Recent transactions</p>
            <h2>Latest orders</h2>
          </div>
        </div>
        {recentOrders.length === 0 ? (
          <p className="empty-state">No sales have been recorded yet. Start by creating an order from the cart page.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customerName}</td>
                    <td>{new Date(order.date).toLocaleDateString()}</td>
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

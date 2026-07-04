export default function Sidebar({ page, setPage, user, counts, onLogout }) {
  const items = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'products', label: 'Products' },
    { id: 'categories', label: 'Categories' },
    { id: 'customers', label: 'Customers' },
    { id: 'cart', label: 'Cart & Checkout' },
    { id: 'orders', label: 'Orders' },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div>
          <span className="brand-badge">A</span>
          <div>
            <h2>Axorvian POS</h2>
            <p>Retail management</p>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={page === item.id ? 'nav-item active' : 'nav-item'}
            onClick={() => setPage(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-summary">
        <h3>Quick overview</h3>
        <div className="summary-grid">
          <span>{counts.products} products</span>
          <span>{counts.customers} customers</span>
          <span>{counts.orders} orders</span>
          <span>{counts.categories} categories</span>
        </div>
      </div>

      <div className="sidebar-footer">
        <div>
          <strong>{user.name}</strong>
          <small>{user.email}</small>
        </div>
        <button type="button" className="button secondary" onClick={onLogout}>
          Logout
        </button>
      </div>
    </aside>
  )
}

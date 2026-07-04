import { useMemo, useState } from 'react'

const emptyForm = { customerId: '', discount: 0 }

export default function CartPage({ products, customers, cart, onAddToCart, onRemoveFromCart, onCreateOrder }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  const cartItems = useMemo(
    () =>
      cart.map((item) => {
        const product = products.find((product) => product.id === item.productId)
        return {
          ...item,
          product,
          total: product ? product.price * item.quantity : 0,
        }
      }),
    [cart, products],
  )

  const subtotal = cartItems.reduce((sum, item) => sum + item.total, 0)
  const discount = Number(form.discount || 0)
  const total = Math.max(0, subtotal - discount)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError('')
  }

  function handleAdd(productId) {
    onAddToCart(productId)
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.customerId) {
      setError('Select a customer before checking out.')
      return
    }
    if (cartItems.length === 0) {
      setError('Add products to the cart first.')
      return
    }
    onCreateOrder({ customerId: form.customerId, discount, subtotal, total })
    setForm(emptyForm)
  }

  return (
    <section className="page-section">
      <header className="page-header">
        <div>
          <p className="eyebrow">Cart and checkout</p>
          <h1>POS Checkout</h1>
          <p>Add items to the cart, assign a customer, and complete the sale.</p>
        </div>
      </header>

      <div className="panel flex-gap">
        <div className="panel-column">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Add products</p>
              <h2>Available items</h2>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>${product.price.toFixed(2)}</td>
                    <td>{product.stock}</td>
                    <td>
                      <button type="button" className="button small" onClick={() => handleAdd(product.id)} disabled={product.stock === 0}>
                        Add
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel-column card form-card">
          <h2>Current cart</h2>
          {cartItems.length === 0 ? (
            <p className="empty-state">Your cart is empty. Add products to begin checkout.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Qty</th>
                    <th>Line total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.productId}>
                      <td>{item.product?.name ?? 'Unknown'}</td>
                      <td>{item.quantity}</td>
                      <td>${item.total.toFixed(2)}</td>
                      <td>
                        <button type="button" className="button small secondary" onClick={() => onRemoveFromCart(item.productId)}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-stack">
            <label>
              Customer
              <select name="customerId" value={form.customerId} onChange={handleChange}>
                <option value="">Select customer</option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Discount
              <input name="discount" type="number" min="0" value={form.discount} onChange={handleChange} />
            </label>

            <div className="totals">
              <div>
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
              <div>
                <span>Discount</span>
                <strong>${discount.toFixed(2)}</strong>
              </div>
              <div>
                <span>Total</span>
                <strong>${total.toFixed(2)}</strong>
              </div>
            </div>

            {error && <div className="form-error">{error}</div>}
            <button type="submit" className="button primary" disabled={cartItems.length === 0}>
              Complete sale
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'

const emptyCustomer = { name: '', phone: '', email: '', notes: '' }

export default function CustomersPage({ customers, onAdd, onUpdate, onDelete }) {
  const [form, setForm] = useState(emptyCustomer)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError('')
  }

  function startEdit(customer) {
    setEditingId(customer.id)
    setForm({ name: customer.name, phone: customer.phone, email: customer.email, notes: customer.notes })
    setError('')
  }

  function resetForm() {
    setEditingId(null)
    setForm(emptyCustomer)
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.name || !form.phone) {
      setError('Customer name and phone are required.')
      return
    }

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      notes: form.notes.trim(),
    }

    if (editingId) {
      onUpdate({ id: editingId, ...payload })
    } else {
      onAdd(payload)
    }
    resetForm()
  }

  return (
    <section className="page-section">
      <header className="page-header">
        <div>
          <p className="eyebrow">Customer management</p>
          <h1>Customers</h1>
          <p>Store customer details for faster orders and better service.</p>
        </div>
      </header>

      <div className="panel flex-gap">
        <div className="panel-column">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Customer list</p>
              <h2>All accounts</h2>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer.id}>
                    <td>{customer.name}</td>
                    <td>{customer.phone}</td>
                    <td>{customer.email}</td>
                    <td>{customer.notes}</td>
                    <td>
                      <button type="button" className="button small" onClick={() => startEdit(customer)}>
                        Edit
                      </button>
                      <button type="button" className="button small secondary" onClick={() => onDelete(customer.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel-column card form-card">
          <h2>{editingId ? 'Edit customer' : 'Add customer'}</h2>
          <form onSubmit={handleSubmit} className="form-stack">
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} placeholder="Customer name" />
            </label>
            <label>
              Phone
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone number" />
            </label>
            <label>
              Email
              <input name="email" value={form.email} onChange={handleChange} placeholder="Email address" />
            </label>
            <label>
              Notes
              <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Optional notes" />
            </label>
            {error && <div className="form-error">{error}</div>}
            <div className="form-actions">
              <button type="submit" className="button primary">
                {editingId ? 'Save customer' : 'Create customer'}
              </button>
              {editingId && (
                <button type="button" className="button secondary" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

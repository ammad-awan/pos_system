import { useState } from 'react'

const emptyCategory = { name: '', description: '' }

export default function CategoriesPage({ categories, onAdd, onUpdate, onDelete }) {
  const [form, setForm] = useState(emptyCategory)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError('')
  }

  function startEdit(category) {
    setEditingId(category.id)
    setForm({ name: category.name, description: category.description })
    setError('')
  }

  function resetForm() {
    setEditingId(null)
    setForm(emptyCategory)
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.name) {
      setError('Category name is required.')
      return
    }

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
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
          <p className="eyebrow">Category management</p>
          <h1>Categories</h1>
          <p>Create and organize product categories for easier inventory filtering.</p>
        </div>
      </header>

      <div className="panel flex-gap">
        <div className="panel-column">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Category list</p>
              <h2>All categories</h2>

              <div className="categories">
                <span>Electronics</span>
                <span>Groceries</span>
                <span>Beverages</span>
                <span>Bakery</span>
                <span>Dairy</span>
                <span>Snacks</span>
                <span>Household</span>
                <span>Personal Care</span>
              </div>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td>{category.name}</td>
                    <td>{category.description}</td>
                    <td>
                      <button type="button" className="button small" onClick={() => startEdit(category)}>
                        Edit
                      </button>
                      <button type="button" className="button small secondary" onClick={() => onDelete(category.id)}>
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
          <h2>{editingId ? 'Update category' : 'Add category'}</h2>
          <form onSubmit={handleSubmit} className="form-stack">
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} placeholder="Category name" />
            </label>
            <label>
              Description
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Category description" />
            </label>
            {error && <div className="form-error">{error}</div>}
            <div className="form-actions">
              <button type="submit" className="button primary">
                {editingId ? 'Save category' : 'Create category'}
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

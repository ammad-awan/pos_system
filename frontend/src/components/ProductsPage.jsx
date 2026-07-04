import { useMemo, useState } from 'react'

const emptyProduct = {
  name: '',
  sku: '',
  categoryId: '',
  description: '',
  price: '',
  stock: '',
}

export default function ProductsPage({ products, categories, onAdd, onUpdate, onDelete }) {
  const [filter, setFilter] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyProduct)
  const [error, setError] = useState('')

  const categoryMap = useMemo(
    () => categories.reduce((map, category) => ({ ...map, [category.id]: category.name }), {}),
    [categories],
  )

  const visibleProducts = products.filter((product) => {
    const term = filter.toLowerCase()
    return (
      product.name.toLowerCase().includes(term) ||
      product.sku.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term)
    )
  })

  function startEdit(product) {
    setEditingId(product.id)
    setForm({
      name: product.name,
      sku: product.sku,
      categoryId: product.categoryId,
      description: product.description,
      price: product.price,
      stock: product.stock,
    })
    setError('')
  }

  function resetForm() {
    setEditingId(null)
    setForm(emptyProduct)
    setError('')
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.name || !form.sku || !form.categoryId || !form.price || !form.stock) {
      setError('Please complete all required fields.')
      return
    }

    const payload = {
      name: form.name.trim(),
      sku: form.sku.trim(),
      categoryId: form.categoryId,
      description: form.description.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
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
          <p className="eyebrow">Product management</p>
          <h1>Products</h1>
          <p>View, search, update, and organize the items you sell.</p>
        </div>
      </header>

      <div className="panel flex-gap">
        <div className="panel-column">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Products</p>
              <h2>Inventory list</h2>
            </div>
            <input
              type="search"
              placeholder="Search products..."
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            />
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleProducts.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.sku}</td>
                    <td>{categoryMap[product.categoryId]}</td>
                    <td>${product.price.toFixed(2)}</td>
                    <td>{product.stock}</td>
                    <td>
                      <button type="button" className="button small" onClick={() => startEdit(product)}>
                        Edit
                      </button>
                      <button type="button" className="button small secondary" onClick={() => onDelete(product.id)}>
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
          <h2>{editingId ? 'Edit product' : 'Add new product'}</h2>
          <form onSubmit={handleSubmit} className="form-stack">
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} placeholder="Product name" />
            </label>
            <label>
              SKU
              <input name="sku" value={form.sku} onChange={handleChange} placeholder="Product SKU" />
            </label>
            <label>
              Category
              <select name="categoryId" value={form.categoryId} onChange={handleChange}>
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Price
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                placeholder="Price"
              />
            </label>
            <label>
              Stock
              <input name="stock" type="number" value={form.stock} onChange={handleChange} min="0" placeholder="Stock quantity" />
            </label>
            <label>
              Description
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Short description" />
            </label>

            {error && <div className="form-error">{error}</div>}

            <div className="form-actions">
              <button type="submit" className="button primary">
                {editingId ? 'Save changes' : 'Create product'}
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

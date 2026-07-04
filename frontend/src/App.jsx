import { useEffect, useMemo, useState } from 'react'
import AuthPage from './components/AuthPage.jsx'
import Sidebar from './components/Sidebar.jsx'
import Dashboard from './components/Dashboard.jsx'
import ProductsPage from './components/ProductsPage.jsx'
import CategoriesPage from './components/CategoriesPage.jsx'
import CustomersPage from './components/CustomersPage.jsx'
import CartPage from './components/CartPage.jsx'
import OrdersPage from './components/OrdersPage.jsx'
import * as api from './api/api.js'
import { loadAuth, loadCart, removeAuth, saveAuth, saveCart } from './utils/storage.js'
import './App.css'

function App() {
  const [appState, setAppState] = useState({ products: [], categories: [], customers: [], orders: [] })
  const [cart, setCart] = useState(loadCart)
  const [session, setSession] = useState(loadAuth)
  const [page, setPage] = useState('dashboard')
  const [status, setStatus] = useState({ loading: false, message: '' })

  useEffect(() => {
    saveCart(cart)
  }, [cart])

  useEffect(() => {
    saveAuth(session)
  }, [session])

  useEffect(() => {
    if (session?.token) {
      fetchBackendData(session.token)
    }
  }, [session?.token])

  const counts = useMemo(
    () => ({
      products: appState.products.length,
      customers: appState.customers.length,
      categories: appState.categories.length,
      orders: appState.orders.length,
    }),
    [appState],
  )

  async function fetchBackendData(token) {
    setStatus({ loading: true, message: '' })
    try {
      const [categoriesData, productsData, customersData, ordersData] = await Promise.all([
        api.categories.list(token),
        api.products.list(token),
        api.customers.list(token),
        api.orders.list(token),
      ])
      setAppState((current) => ({
        ...current,
        categories: categoriesData,
        products: productsData,
        customers: customersData,
        orders: ordersData,
      }))
    } catch (error) {
      setStatus({ loading: false, message: error.message })
      if (error.message.toLowerCase().includes('authorization') || error.message.toLowerCase().includes('token')) {
        handleLogout()
      }
    } finally {
      setStatus((current) => ({ ...current, loading: false }))
    }
  }

  async function handleLogin(credentials) {
    setStatus({ loading: true, message: '' })
    try {
      const response = await api.auth.login(credentials)
      const sessionData = { token: response.token, ...response.user }
      setSession(sessionData)
      saveAuth(sessionData)
      setPage('dashboard')
      await fetchBackendData(response.token)
    } catch (error) {
      setStatus({ loading: false, message: error.message })
      throw error
    }
  }

  async function handleSignup(credentials) {
    setStatus({ loading: true, message: '' })
    try {
      const response = await api.auth.signup(credentials)
      const sessionData = { token: response.token, ...response.user }
      setSession(sessionData)
      saveAuth(sessionData)
      setPage('dashboard')
      await fetchBackendData(response.token)
    } catch (error) {
      setStatus({ loading: false, message: error.message })
      throw error
    }
  }

  function handleLogout() {
    setSession(null)
    removeAuth()
    setPage('dashboard')
  }

  async function addProduct(product) {
    if (!session?.token) return
    const newProduct = await api.products.create(session.token, product)
    setAppState((current) => ({
      ...current,
      products: [newProduct, ...current.products],
    }))
  }

  async function updateProduct(product) {
    if (!session?.token) return
    const updated = await api.products.update(session.token, product.id, product)
    setAppState((current) => ({
      ...current,
      products: current.products.map((item) => (item.id === updated.id ? updated : item)),
    }))
  }

  async function deleteProduct(id) {
    if (!session?.token) return
    await api.products.remove(session.token, id)
    setAppState((current) => ({
      ...current,
      products: current.products.filter((item) => item.id !== id),
    }))
  }

  async function addCategory(category) {
    if (!session?.token) return
    const created = await api.categories.create(session.token, category)
    setAppState((current) => ({
      ...current,
      categories: [created, ...current.categories],
    }))
  }

  async function updateCategory(category) {
    if (!session?.token) return
    const updated = await api.categories.update(session.token, category.id, category)
    setAppState((current) => ({
      ...current,
      categories: current.categories.map((item) => (item.id === updated.id ? updated : item)),
    }))
  }

  async function deleteCategory(id) {
    if (!session?.token) return
    await api.categories.remove(session.token, id)
    setAppState((current) => ({
      ...current,
      categories: current.categories.filter((item) => item.id !== id),
    }))
  }

  async function addCustomer(customer) {
    if (!session?.token) return
    const created = await api.customers.create(session.token, customer)
    setAppState((current) => ({
      ...current,
      customers: [created, ...current.customers],
    }))
  }

  async function updateCustomer(customer) {
    if (!session?.token) return
    const updated = await api.customers.update(session.token, customer.id, customer)
    setAppState((current) => ({
      ...current,
      customers: current.customers.map((item) => (item.id === updated.id ? updated : item)),
    }))
  }

  async function deleteCustomer(id) {
    if (!session?.token) return
    await api.customers.remove(session.token, id)
    setAppState((current) => ({
      ...current,
      customers: current.customers.filter((item) => item.id !== id),
    }))
  }

  function addToCart(productId) {
    const product = appState.products.find((item) => item.id === productId)
    if (!product || product.stock <= 0) {
      return
    }

    setCart((current) => {
      const existing = current.find((item) => item.productId === productId)
      if (existing) {
        return current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
            : item,
        )
      }
      return [...current, { productId, quantity: 1 }]
    })
    setPage('cart')
  }

  function removeFromCart(productId) {
    setCart((current) => current.filter((item) => item.productId !== productId))
  }

  async function createOrder({ customerId, discount, subtotal, total }) {
    if (!session?.token) return
    const customer = appState.customers.find((item) => item.id === customerId)
    const orderPayload = {
      customerId,
      customerName: customer?.name || 'Guest',
      items: cart.map((item) => {
        const product = appState.products.find((product) => product.id === item.productId)
        return {
          productId: item.productId,
          name: product?.name || 'Unknown product',
          quantity: item.quantity,
          price: product?.price || 0,
          total: Number((product?.price || 0) * item.quantity),
        }
      }),
      subtotal,
      discount,
      total,
    }

    const createdOrder = await api.orders.create(session.token, orderPayload)

    const updatedProducts = appState.products.map((product) => {
      const cartItem = cart.find((item) => item.productId === product.id)
      if (!cartItem) return product
      return {
        ...product,
        stock: Math.max(0, product.stock - cartItem.quantity),
      }
    })

    setAppState((current) => ({
      ...current,
      products: updatedProducts,
      orders: [createdOrder, ...current.orders],
    }))
    setCart([])
    setPage('orders')
  }

  if (!session) {
    return <AuthPage onLogin={handleLogin} onSignup={handleSignup} status={status} />
  }

  return (
    <div className="app-shell">
      <Sidebar user={session} page={page} setPage={setPage} counts={counts} onLogout={handleLogout} />
      <main className="content-area">
        {status.message && <div className="status-banner">{status.message}</div>}
        {page === 'dashboard' && (
          <Dashboard products={appState.products} customers={appState.customers} orders={appState.orders} categories={appState.categories} />
        )}
        {page === 'products' && (
          <ProductsPage categories={appState.categories} products={appState.products} onAdd={addProduct} onUpdate={updateProduct} onDelete={deleteProduct} />
        )}
        {page === 'categories' && (
          <CategoriesPage categories={appState.categories} onAdd={addCategory} onUpdate={updateCategory} onDelete={deleteCategory} />
        )}
        {page === 'customers' && (
          <CustomersPage customers={appState.customers} onAdd={addCustomer} onUpdate={updateCustomer} onDelete={deleteCustomer} />
        )}
        {page === 'cart' && (
          <CartPage products={appState.products} customers={appState.customers} cart={cart} onAddToCart={addToCart} onRemoveFromCart={removeFromCart} onCreateOrder={createOrder} />
        )}
        {page === 'orders' && <OrdersPage orders={appState.orders} />}
      </main>
    </div>
  )
}

export default App

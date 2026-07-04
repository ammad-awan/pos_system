const AUTH_KEY = 'axorvian-pos-auth'
const CART_KEY = 'axorvian-pos-cart'

export function loadAuth() {
  try {
    const stored = window.localStorage.getItem(AUTH_KEY)
    return stored ? JSON.parse(stored) : null
  } catch (error) {
    console.warn('Unable to load auth session', error)
    return null
  }
}

export function saveAuth(session) {
  try {
    window.localStorage.setItem(AUTH_KEY, JSON.stringify(session))
  } catch (error) {
    console.warn('Unable to save auth session', error)
  }
}

export function removeAuth() {
  try {
    window.localStorage.removeItem(AUTH_KEY)
  } catch (error) {
    console.warn('Unable to remove auth session', error)
  }
}

export function loadCart() {
  try {
    const stored = window.localStorage.getItem(CART_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.warn('Unable to load cart from localStorage', error)
    return []
  }
}

export function saveCart(cart) {
  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify(cart))
  } catch (error) {
    console.warn('Unable to save cart to localStorage', error)
  }
}

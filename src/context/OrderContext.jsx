import { createContext, useContext, useEffect, useState } from 'react'
import products from '../data/products.json'
import { notesLimit, quantity } from '../lib/shop.js'

const OrderContext = createContext(null)
const storageKey = 'ukir-pecah:cart:v1'
const productById = new Map(products.map((product) => [product.id, product]))

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey))
    if (!Array.isArray(stored)) return []
    return stored.flatMap((item) => {
      const product = productById.get(item?.productId)
      if (!product || typeof item.id !== 'string' || !quantity(item.quantity)) return []
      const options = Object.fromEntries(Object.entries(product.options ?? {}).flatMap(([label, choices]) => {
        const value = item.options?.[label]
        return choices.includes(value) ? [[label, value]] : []
      }))
      return [{ id: item.id, productId: product.id, quantity: Number(item.quantity), options, notes: typeof item.notes === 'string' ? item.notes.slice(0, notesLimit) : '' }]
    })
  } catch {
    return []
  }
}

export function OrderProvider({ children }) {
  const [cart, setCart] = useState(readCart)
  const [printItems, setPrintItems] = useState([])
  const [storageAvailable, setStorageAvailable] = useState(true)
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(cart))
    } catch {
      setStorageAvailable(false)
    }
  }, [cart])

  const items = cart.map((item) => ({ ...item, product: productById.get(item.productId) }))
  function addItem(product, details) {
    const item = { ...details, id: crypto.randomUUID(), productId: product.id }
    setCart((current) => [...current, item])
  }
  function updateItem(id, details) {
    setCart((current) => current.map((item) => item.id === id ? { ...item, ...details } : item))
  }
  function removeItem(id) {
    setCart((current) => current.filter((item) => item.id !== id))
  }

  return <OrderContext.Provider value={{ items, addItem, updateItem, removeItem, clearCart: () => setCart([]), storageAvailable, printItems, setPrintItems }}>{children}</OrderContext.Provider>
}

export function useOrders() {
  return useContext(OrderContext)
}

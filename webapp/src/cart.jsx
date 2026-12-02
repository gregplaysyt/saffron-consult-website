import { createContext, useCallback, useContext, useState } from 'react'

// Client-side booking "cart". Holds the retreat, date and party size chosen
// on the Book page, plus optional flights. Persisted to sessionStorage so a
// refresh keeps the selection while the user finishes checking out.
const CartContext = createContext(null)

const KEY = 'saffron_cart'

function load() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(load)

  const update = useCallback((next) => {
    setCart(next)
    try {
      sessionStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      // Storage may be unavailable (private mode); the in-memory value still works.
    }
  }, [])

  const setRetreat = useCallback(
    (retreat) => update({ ...load(), retreat }),
    [update],
  )

  const setFlights = useCallback(
    (flights) => update({ ...load(), flights }),
    [update],
  )

  const clear = useCallback(() => update({}), [update])

  return (
    <CartContext.Provider value={{ cart, setRetreat, setFlights, clear }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export type Plan = 'subscribe' | 'once'

export const PRICES: Record<Plan, number> = { subscribe: 39, once: 45 }

type CartLine = { plan: Plan; qty: number }

type CartState = {
  line: CartLine | null
  open: boolean
  count: number
  add: (plan: Plan, qty: number) => void
  setQty: (qty: number) => void
  remove: () => void
  setOpen: (open: boolean) => void
}

const CartContext = createContext<CartState | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [line, setLine] = useState<CartLine | null>(null)
  const [open, setOpen] = useState(false)

  const value = useMemo<CartState>(
    () => ({
      line,
      open,
      count: line?.qty ?? 0,
      add: (plan, qty) => {
        setLine((prev) => (prev && prev.plan === plan ? { plan, qty: prev.qty + qty } : { plan, qty }))
        setOpen(true)
      },
      setQty: (qty) => setLine((prev) => (prev ? { ...prev, qty: Math.max(1, qty) } : prev)),
      remove: () => setLine(null),
      setOpen,
    }),
    [line, open],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}

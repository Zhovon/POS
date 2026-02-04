import React, { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }){
  const [items, setItems] = useState(() => {
    try{
      const raw = localStorage.getItem('pos_cart')
      return raw ? JSON.parse(raw) : []
    }catch(e){ return [] }
  })

  useEffect(()=>{
    localStorage.setItem('pos_cart', JSON.stringify(items))
  }, [items])

  const add = (product, qty = 1) => {
    setItems(prev => {
      const found = prev.find(p=>p.id===product.id)
      if(found){
        return prev.map(p => p.id===product.id ? {...p, quantity: p.quantity + qty} : p)
      }
      return [...prev, {...product, quantity: qty}]
    })
  }

  const remove = (id) => setItems(prev => prev.filter(p=>p.id!==id))
  const updateQty = (id, qty) => setItems(prev => prev.map(p=>p.id===id?{...p, quantity: qty}:p))
  const clear = () => setItems([])
  const total = items.reduce((s,p)=> s + (p.price || 0) * p.quantity, 0)

  return (
    <CartContext.Provider value={{ items, add, remove, updateQty, clear, total }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(){
  return useContext(CartContext)
}

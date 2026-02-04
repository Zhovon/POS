import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function CartPage(){
  const { items, updateQty, remove, total } = useCart()
  const nav = useNavigate()

  if(items.length === 0) return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Cart</h2>
      <div>Your cart is empty. <Link to="/">Browse products</Link></div>
    </div>
  )

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Cart</h2>
      <div className="space-y-4">
        {items.map(it=> (
          <div key={it.id} className="bg-white p-4 rounded shadow flex items-center justify-between">
            <div>
              <div className="font-semibold">{it.name}</div>
              <div className="text-sm text-gray-500">₹{it.price}</div>
            </div>
            <div className="flex items-center gap-2">
              <input type="number" min="1" value={it.quantity} onChange={e=>updateQty(it.id, Number(e.target.value)||1)} className="w-20 p-1 border rounded" />
              <div className="font-bold">₹{(it.price*it.quantity).toFixed(2)}</div>
              <button onClick={()=>remove(it.id)} className="text-red-600">Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="text-lg font-bold">Total: ₹{total.toFixed(2)}</div>
        <button onClick={()=>nav('/checkout')} className="px-4 py-2 bg-green-600 text-white rounded">Checkout</button>
      </div>
    </div>
  )
}

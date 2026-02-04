import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import { createOrder } from '../api/woocommerce'

export default function Checkout(){
  const { items, clear, total } = useCart()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const handlePlaceOrder = async ()=>{
    if(items.length===0) return setMessage('Cart is empty')
    setLoading(true)
    const line_items = items.map(i=>({ product_id: i.id, quantity: i.quantity }))
    const order = {
      payment_method: 'bacs',
      payment_method_title: 'Offline',
      set_paid: false,
      billing: {
        first_name: 'Walkin',
        last_name: 'Customer',
        address_1: 'Local',
        city: '',
        country: ''
      },
      line_items
    }

    try{
      const data = await createOrder(order)
      setMessage(`Order created (id: ${data.id}). Create payment/mark paid in WP admin.`)
      clear()
    }catch(err){
      console.error(err)
      setMessage('Failed to create order. See console for details.')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <div className="bg-white p-4 rounded shadow">
        <div className="mb-4">Items: {items.length}</div>
        <div className="mb-4">Total: ₹{total.toFixed(2)}</div>
        <button disabled={loading} onClick={handlePlaceOrder} className="px-4 py-2 bg-blue-600 text-white rounded">{loading? 'Placing…' : 'Place Order'}</button>
      </div>

      {message && <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400">{message}</div>}
    </div>
  )
}

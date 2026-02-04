import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../api/woocommerce'
import { useCart } from '../context/CartContext'

function ProductCard({ p, onAdd }){
  const img = p.images && p.images[0] ? p.images[0].src : ''
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <img src={img} alt={p.name} className="w-full h-44 object-cover rounded-md mb-3" />
      <h3 className="font-semibold">{p.name}</h3>
      <div className="mt-2 flex items-center justify-between">
        <div className="text-lg font-bold">₹{p.price || '0'}</div>
        <div className="space-x-2">
          <Link to={`/product/${p.id}`} className="text-sm text-blue-600">Details</Link>
          <button onClick={()=>onAdd(p)} className="ml-2 px-3 py-1 bg-brand text-white rounded">Add</button>
        </div>
      </div>
    </div>
  )
}

export default function ProductList(){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const { add } = useCart()

  useEffect(()=>{
    setLoading(true)
    getProducts().then(data=> setProducts(data)).catch(console.error).finally(()=>setLoading(false))
  }, [])

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Products</h2>
      {loading && <div>Loading…</div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map(p => (
          <ProductCard key={p.id} p={p} onAdd={(prod)=>add({ id: prod.id, name: prod.name, price: parseFloat(prod.price || 0) })} />
        ))}
      </div>
    </section>
  )
}

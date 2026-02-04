import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProduct } from '../api/woocommerce'
import { useCart } from '../context/CartContext'

export default function ProductDetail(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { add } = useCart()
  const nav = useNavigate()

  useEffect(()=>{
    setLoading(true)
    getProduct(id).then(data=> setProduct(data)).catch(console.error).finally(()=>setLoading(false))
  }, [id])

  if(loading) return <div>Loading product…</div>
  if(!product) return <div>Product not found</div>

  const img = product.images && product.images[0] ? product.images[0].src : ''

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <button className="text-sm text-gray-600 mb-4" onClick={()=>nav(-1)}>← Back</button>
      <div className="flex flex-col md:flex-row gap-6">
        <img src={img} alt={product.name} className="w-full md:w-1/3 object-cover rounded" />
        <div>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="text-lg mt-2 font-semibold">₹{product.price}</p>
          <div className="mt-4" dangerouslySetInnerHTML={{__html: product.description}} />
          <div className="mt-6">
            <button onClick={()=>add({ id: product.id, name: product.name, price: parseFloat(product.price || 0) })} className="px-4 py-2 bg-brand text-white rounded">Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}

require('dotenv').config()
const express = require('express')
const axios = require('axios')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 4000
const WC_BASE = (process.env.WC_BASE_URL || '').replace(/\/$/, '')
const CK = process.env.WC_CONSUMER_KEY || ''
const CS = process.env.WC_CONSUMER_SECRET || ''

if(!WC_BASE || !CK || !CS){
  console.warn('Warning: WC_BASE_URL, WC_CONSUMER_KEY or WC_CONSUMER_SECRET not set in environment. Proxy will fail until configured.')
}

function wcUrl(path){
  return `${WC_BASE}/wp-json/wc/v3${path}`
}

// GET /api/products
app.get('/api/products', async (req, res) => {
  try{
    const params = { ...req.query, consumer_key: CK, consumer_secret: CS }
    const url = wcUrl('/products')
    const r = await axios.get(url, { params })
    res.json(r.data)
  }catch(err){
    console.error(err?.response?.data || err.message)
    res.status(err.response?.status || 500).json({ error: 'Failed to fetch products', details: err.response?.data || err.message })
  }
})

// GET /api/products/:id
app.get('/api/products/:id', async (req, res) => {
  try{
    const url = wcUrl(`/products/${req.params.id}`)
    const r = await axios.get(url, { params: { consumer_key: CK, consumer_secret: CS } })
    res.json(r.data)
  }catch(err){
    console.error(err?.response?.data || err.message)
    res.status(err.response?.status || 500).json({ error: 'Failed to fetch product', details: err.response?.data || err.message })
  }
})

// POST /api/orders
app.post('/api/orders', async (req, res) => {
  try{
    const url = wcUrl('/orders')
    const r = await axios.post(url, req.body, { params: { consumer_key: CK, consumer_secret: CS } })
    res.json(r.data)
  }catch(err){
    console.error(err?.response?.data || err.message)
    res.status(err.response?.status || 500).json({ error: 'Failed to create order', details: err.response?.data || err.message })
  }
})

app.listen(PORT, () => {
  console.log(`POS proxy server listening on http://localhost:${PORT}`)
})

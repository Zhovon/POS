import axios from 'axios'

// If VITE_USE_PROXY=true, frontend will call the local proxy at /api/*
const useProxy = (import.meta.env.VITE_USE_PROXY || 'true') === 'true'

function proxyGet(path, params = {}){
  return axios.get(`/api${path}`, { params }).then(r => r.data)
}

function proxyPost(path, body){
  return axios.post(`/api${path}`, body).then(r => r.data)
}

// Legacy direct mode (not recommended for production)
const baseURL = import.meta.env.VITE_WC_BASE_URL || ''
const consumerKey = import.meta.env.VITE_WC_CONSUMER_KEY || ''
const consumerSecret = import.meta.env.VITE_WC_CONSUMER_SECRET || ''

function makeAuthConfig(params = {}){
  return { params: { consumer_key: consumerKey, consumer_secret: consumerSecret, ...params } }
}

export async function getProducts(page = 1, per_page = 20){
  if(useProxy) return proxyGet('/products', { per_page, page })
  const url = `${baseURL.replace(/\/$/, '')}/wp-json/wc/v3/products`
  const { data } = await axios.get(url, makeAuthConfig({ per_page, page }))
  return data
}

export async function getProduct(id){
  if(useProxy) return proxyGet(`/products/${id}`)
  const url = `${baseURL.replace(/\/$/, '')}/wp-json/wc/v3/products/${id}`
  const { data } = await axios.get(url, makeAuthConfig())
  return data
}

export async function createOrder(order){
  if(useProxy) return proxyPost('/orders', order)
  const url = `${baseURL.replace(/\/$/, '')}/wp-json/wc/v3/orders`
  const { data } = await axios.post(url, order, makeAuthConfig())
  return data
}

# POS React App (WooCommerce-compatible)

This small example app is a Vite + React point-of-sale / storefront that lists WooCommerce products, allows adding them to a local cart, and creates orders via the WooCommerce REST API.

Quick start

1. Copy `.env.example` to `.env` (or set environment variables) and fill values:

```
VITE_WC_BASE_URL=https://your-store.com
VITE_WC_CONSUMER_KEY=ck_xxx
VITE_WC_CONSUMER_SECRET=cs_xxx
```

2. Install and run:

```pwsh
cd pos-app
npm install
npm run dev
```

3. Open `http://localhost:5173` and browse products.

Notes and security
- This example sends consumer key/secret as query params. For production you should proxy requests through a server to keep secrets private or use a restricted key with limited permissions.
- The app uses WooCommerce REST v3 endpoints: `/wp-json/wc/v3/products` and `/wp-json/wc/v3/orders`.

Server-side proxy (recommended)

1. The repository includes a lightweight Express proxy at `pos-app/server` that keeps your WooCommerce consumer key/secret on the server.
2. To use it, create `pos-app/server/.env` from `pos-app/server/.env.example` and fill in `WC_BASE_URL`, `WC_CONSUMER_KEY`, `WC_CONSUMER_SECRET`.
3. Install and run the proxy in a separate terminal:

```pwsh
cd pos-app/server
npm install
npm run dev   # or npm start
```

4. Start the frontend (in another terminal):

```pwsh
cd pos-app
npm install
VITE_USE_PROXY=true npm run dev
```

With `VITE_USE_PROXY=true` (default in this example) the frontend will call `/api/*` endpoints on your proxy which then forwards requests to the WooCommerce REST API using the server-side keys.

Files of interest
- `src/api/woocommerce.js` - helper functions to call the WooCommerce REST API.
- `src/context/CartContext.jsx` - a small cart using localStorage.
- `src/components` - product list, detail, cart and checkout components.

If you want, I can:
- Add product search and filters
- Implement server-side proxy example for securing keys
- Add unit tests and CI config

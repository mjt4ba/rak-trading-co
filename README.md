# RAK Trading Co. – website

Full-stack store: Node.js + Express backend, vanilla HTML/CSS/JS frontend (served by the same server, so they are already connected).

Pages: Home, Products (filter + search), Product detail, Checkout (cart, delivery/pickup, COD/pay-at-store), Order history (by mobile number), Contact (map, call, WhatsApp, enquiry form, all Google reviews).

## Run
    npm install
    npm start            # http://localhost:3000

## Where things live
- `catalog.js` – products, prices, categories, shop details, reviews. **Edit prices here.**
- `server.js` – API: /api/info, /api/products, /api/products/:id, /api/orders (POST, GET ?phone=), /api/contact
- `data/db.json` – orders and enquiries (created automatically)
- `public/` – frontend; `public/images/` – cropped shop photos

## Owner endpoints
Set `ADMIN_KEY` env var, then send header `x-admin-key`:
- GET /api/admin/orders, GET /api/admin/messages
- PATCH /api/admin/orders/:id  body `{"status":"Confirmed"}` (Placed, Confirmed, Out for delivery, Ready for pickup, Delivered, Cancelled)

## Deploy
Any Node host with a persistent disk (Render, Railway, a VPS). Set `PORT` and `ADMIN_KEY`.

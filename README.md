# 📦 Warehouse Management System

A web application for managing warehouse inventory: product catalog, stock movements (incoming / outgoing) and a dashboard with key statistics.

🔗 **Live demo:** https://anbar-sistemi-three.vercel.app

> ⏳ The backend runs on a free server. If the data does not appear right away, please wait ~50 seconds and refresh.

## ✨ Features

### Products
- Product catalog: add, edit, delete
- Search products by name
- A product with stock history cannot be deleted (keeps the history consistent)

### Operations
- Incoming (MD) and outgoing (MX) stock documents
- Automatic document numbers: `MD-0001`, `MX-0001`...
- Stock is updated automatically with every operation
- Validation: outgoing quantity cannot exceed the stock
- Deleting a document rolls back its effect on stock (with confirmation)

### Dashboard
- Total products, total stock value, low-stock count, today's operations
- Last 5 operations
- Low-stock products list (less than 5 items)

### Other
- Responsive design (mobile-friendly)

## 🛠 Technologies

- **React** (Vite)
- **React Router**
- **Custom hook**: `useFetch`
- **json-server** (REST API)
- **CSS** (Flexbox, Grid, media queries)
- **Deploy:** Vercel (frontend), Render (backend)

## 🚀 Run locally

```bash
git clone https://github.com/Ulyabdullayeva/anbar-sistemi.git
cd anbar-sistemi
npm install
npx json-server db.json --port 3000
npm run dev
```

## 👩‍💻 Author

**Ulya Abdullayeva**
GitHub: [@Ulyabdullayeva](https://github.com/Ulyabdullayeva)
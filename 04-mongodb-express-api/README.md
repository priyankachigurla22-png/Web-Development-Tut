# MongoDB Express API Learning Project

This project shows how to connect Express to MongoDB with Mongoose.

## What you will learn

- How to define a Mongoose schema
- How to validate documents at the model layer
- How to connect an Express app to MongoDB
- How to perform CRUD operations against a real database
- How to search, filter, sort, and paginate MongoDB queries
- How to use aggregation pipelines for summary data
- How to structure a backend for reuse and testing

## Endpoints

- `GET /health` - service check
- `GET /api/products` - list products
- `GET /api/products/search?q=...&category=...&minPrice=...&maxPrice=...&inStock=...&sort=...&page=...&limit=...` - filter and paginate products
- `GET /api/products/stats` - get collection summary data
- `GET /api/products/:productId` - get one product
- `POST /api/products` - create a product
- `PUT /api/products/:productId` - update a product
- `DELETE /api/products/:productId` - delete a product

## Setup

```bash
cd 04-mongodb-express-api
cp .env.example .env
npm install
npm run dev
```

## What to read first

1. [src/server.js](src/server.js) - startup, environment config, and database connection.
2. [src/config/db.js](src/config/db.js) - the MongoDB connection function.
3. [src/models/Product.js](src/models/Product.js) - the data shape, indexes, and virtuals.
4. [src/controllers/productController.js](src/controllers/productController.js) - request handlers, query filters, and database operations.

## Notes

This project assumes a local MongoDB server is available. If you want to use MongoDB Atlas later, replace `MONGODB_URI` in `.env` with your Atlas connection string.

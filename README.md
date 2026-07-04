# Axorvian POS System

A modern POS application built with React and Vite for the frontend, and Express + MongoDB for the backend.

## ✅ Core features

- Secure user authentication with JWT-backed login/signup
- Product management (view, add, edit, delete)
- Category management
- Customer management
- Shopping cart and checkout
- Order processing with sales records
- Dashboard overview for sales, products, customers, and low stock
- Responsive layout for desktop and mobile
- API validation and error handling

## 🧱 Tech stack

- Frontend: React, Vite, modern CSS
- Backend: Node.js, Express
- Database: MongoDB / Mongoose
- Auth: JSON Web Tokens (JWT)
- Security: bcrypt password hashing

## Project structure

- `frontend/` — React app, Vite config, frontend source
- `backend/` — Express API, database models, routes, and middleware
- `.env` — environment variables

## Installation

1. Open terminal in `POS_System/POS_System`
2. Run `npm install`
3. Change into the frontend folder and install frontend dependencies:
   - `cd frontend`
   - `npm install`
4. Ensure `.env` exists in `POS_System/POS_System` and contains your environment variables. For local development, `MONGO_URI` can be left empty and the backend will use an in-memory database.
   - `MONGO_URI=`
   - `JWT_SECRET=your_jwt_secret_here`
   - `PORT=5000`
   - `VITE_API_BASE_URL=http://localhost:5000`
   - `CORS_ORIGIN=http://localhost:5173`
   - `NODE_ENV=development`
5. Start both services together from `POS_System/POS_System`:
   - `npm run start:all`

## Environment variables

Example `.env`:

```env
# Optional: set this to your MongoDB Atlas or local MongoDB connection string.
# If unset or invalid, the backend will attempt local MongoDB at 127.0.0.1:27017.
MONGO_URI=mongodb://127.0.0.1:27017/pos_system
JWT_SECRET=your_jwt_secret_here
PORT=5000
VITE_API_BASE_URL=http://localhost:5000
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

## API documentation

### Authentication
- `POST /api/auth/signup`
  - body: `{ name, email, password }`
  - response: `{ token, user }`
- `POST /api/auth/login`
  - body: `{ email, password }`
  - response: `{ token, user }`

### Categories
- `GET /api/categories`
- `POST /api/categories`
- `PUT /api/categories/:id`
- `DELETE /api/categories/:id`

### Products
- `GET /api/products`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

### Customers
- `GET /api/customers`
- `POST /api/customers`
- `PUT /api/customers/:id`
- `DELETE /api/customers/:id`

### Orders
- `GET /api/orders`
- `POST /api/orders`

## Database models

- `User` — authenticated users
- `Category` — product categories
- `Product` — inventory items
- `Customer` — customer profiles
- `Order` — sales transactions

## Notes

- Frontend state is initially seeded from sample data, then synced with API data after login.
- The backend uses bcrypt for password hashing and JWT tokens for session security.
- `npm run build` has been verified successfully.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

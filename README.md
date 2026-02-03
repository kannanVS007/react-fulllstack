# KidsJoy E-commerce 🧸🎨

A production-ready, full-stack Kids E-commerce web application featuring a cinematic UI, secure authentication, and Razorpay payment integration.

## 🚀 Tech Stack

- **Frontend**: React.js, Tailwind CSS, Framer Motion, Redux Toolkit
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT (Access + Refresh Tokens)
- **Payments**: Razorpay (India)
- **Icons**: Lucide React

## 📦 Features

- **Cinematic UI**: Modern design with smooth animations using Framer Motion.
- **Responsive**: Fully mobile-first design.
- **Auth System**: Login/Register with secure password hashing and JWT.
- **Cart & Checkout**: Multi-step checkout flow with guest/user cart persistence.
- **Payments**: Integrated Razorpay for secure Indian transactions.
- **Admin Panel**: Manage products and orders (Dashboard).
- **Profile**: User order history and profile management.

## 🛠️ Setup Instructions

### Backend
1. `cd backend`
2. `npm install`
3. Create `.env` from `.env.example` and add your MongoDB and Razorpay credentials.
4. `npm run seed` (Optional: Seeds sample kids' products)
5. `npm start` (Runs on port 5000)

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev` (Runs on port 5173)

## 🔑 Environment Variables

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_jwt_refresh_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

## 📜 API Documentation

- `POST /api/users` - Register user
- `POST /api/users/login` - Login & get tokens
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/orders` - Create new order (Razorpay order)
- `POST /api/orders/verify` - Verify Razorpay payment signature
- `GET /api/orders/mine` - Get user order history

## 🎨 Design System

- **Primary**: #FF6F91 (Rose Pink)
- **Secondary**: #4DD0E1 (Cyan)
- **Accent**: #FFD54F (Amber Yellow)
- **Typography**: Bubblegum Sans (Headings), Comfortaa (Body)

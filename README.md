# Codec E-Commerce Platform

Full-stack MERN e-commerce application with authentication, product management, cart, checkout flow, and admin dashboard scaffolding.

## Project structure

- `/backend` - Express API server with MongoDB, Mongoose, authentication, and role-based routes.
- `/frontend` - React application using functional components, React Router, Redux Toolkit, and Tailwind CSS.

## Setup

### Backend

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file using `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Start backend development server:
   ```bash
   npm run dev
   ```

### Frontend

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start React development server:
   ```bash
   npm start
   ```

## Notes

- The frontend proxy can forward `/api` calls to the backend during development.
- Add your MongoDB URI, JWT secrets, Cloudinary credentials, and email SMTP settings to the backend `.env`.
- Payment integration is scaffolded in checkout flow; connect Stripe or Razorpay in the backend and frontend to complete payment processing.

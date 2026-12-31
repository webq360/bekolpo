# Bekolpo - Multi-Vendor E-Commerce Platform

Backend API for Bekolpo, a comprehensive multi-vendor e-commerce platform built with Express.js and Node.js.

## Features

- User Authentication (JWT + Google OAuth)
- Multi-vendor Shop Management
- Product Catalog with Categories
- Shopping Cart & Orders
- Payment Gateway Integration (SSL Commerz)
- Image Upload (Cloudinary)
- Email Notifications (SMTP)
- Admin Dashboard API
- Fraud Detection Integration

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB + Mongoose
- **Authentication:** JWT, Passport.js
- **Image Storage:** Cloudinary
- **Payment:** SSL Commerz
- **Email:** Nodemailer
- **Language:** TypeScript

## Setup

1. Clone repository
2. Copy `.env.example` to `.env`
3. Configure environment variables (see ENV_SETUP_GUIDE.md)
4. Run `npm install`
5. Run `npm run dev`

Server will start on port specified in `.env` (default: 5000)

## API Documentation

Base URL: `http://localhost:5000/api/v1`

### Main Endpoints

- **Auth:** `/auth/login`, `/auth/register`, `/auth/google`
- **Users:** `/users/profile`, `/users/shops`
- **Products:** `/products`, `/categories`, `/brands`
- **Orders:** `/orders`, `/orders/:id`
- **Payments:** `/payment/initiate`, `/payment/success`
- **Admin:** `/admin/users`, `/admin/shops`, `/admin/products`

## Project Structure

```
src/
├── app/
│   ├── app.ts              # Express app setup
│   ├── server.ts           # Server entry point
│   ├── config/             # Configuration files
│   ├── modules/            # Feature modules
│   ├── utils/              # Utility functions
│   └── middleware/         # Custom middleware
├── dist/                   # Compiled JavaScript
└── package.json            # Dependencies
```

## Environment Variables

See `ENV_SETUP_GUIDE.md` for complete setup instructions.

## License

ISC

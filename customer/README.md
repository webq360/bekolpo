# Bekolpo - Customer Portal

Customer-facing e-commerce application for Bekolpo built with Next.js and React.

## Features

- Product browsing and search
- Shopping cart management
- User authentication (Email/Google)
- Order placement and tracking
- Wishlist functionality
- Shop browsing
- Responsive design

## Tech Stack

- **Framework:** Next.js 16
- **UI Library:** React 19
- **Styling:** Tailwind CSS
- **State Management:** Redux
- **API:** RTK Query
- **Authentication:** NextAuth.js

## Setup

1. Clone repository
2. Copy `.env.example` to `.env.local`
3. Configure environment variables
4. Run `npm install`
5. Run `npm run dev`

Development server: `http://localhost:3000`

## Key Pages

- `/` - Home page
- `/products` - Product listing
- `/shops` - Shop directory
- `/cart` - Shopping cart
- `/orders` - Order history
- `/profile` - User profile
- `/auth/login` - Login page

## Environment Variables

- `NEXT_PUBLIC_BASE_API` - Backend API URL
- `NEXTAUTH_SECRET` - NextAuth session secret
- `GOOGLE_CLIENT_ID` - Google OAuth ID
- `GOOGLE_CLIENT_SECRET` - Google OAuth secret
- `NEXT_PUBLIC_CLOUDINARY_*` - Cloudinary image service

See `ENV_SETUP_GUIDE.md` for complete setup.

## License

ISC

# E-Commerce Project

Modern e-commerce web application built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

### 🔐 User Authentication
- User registration and login
- JWT-based authentication
- Password reset functionality
- Role-based access control (Admin/Customer)

### 🛍️ Product Management
- Product catalog with categories
- Product search and filtering
- Product details with image gallery
- Stock management
- Product reviews and ratings

### 🛒 Shopping Cart
- Add/remove items
- Quantity management
- Real-time price calculations
- Persistent cart (localStorage/database)

### 💳 Checkout Process
- Secure checkout flow
- Multiple payment methods
- Address management
- Order confirmation

### 👤 User Dashboard
- Order history
- Profile management
- Address book
- Wishlist
- Order tracking

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Database**: MySQL (schema provided)
- **Authentication**: JWT tokens
- **Payment**: Stripe/PayPal integration ready

## Database Schema

The project includes a complete MySQL database schema with the following tables:

- `users` - User accounts and authentication
- `categories` - Product categories
- `products` - Product catalog
- `product_images` - Product image gallery
- `cart` - Shopping cart items
- `addresses` - User addresses
- `orders` - Order management
- `order_items` - Order line items
- `payment_transactions` - Payment processing
- `reviews` - Product reviews
- `wishlist` - User wishlists

## Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout process
│   ├── dashboard/         # User dashboard
│   ├── products/          # Product pages
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
│   ├── Navbar.tsx         # Navigation component
│   └── ProductCard.tsx    # Product card component
└── types/                 # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js 18+
- MySQL 8.0+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the database**
   ```bash
   # Create MySQL database
   mysql -u root -p
   CREATE DATABASE ecommerce_db;
   
   # Import schema
   mysql -u root -p ecommerce_db < database/schema.sql
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local`:
   ```
   DATABASE_URL="mysql://user:password@localhost:3306/ecommerce_db"
   JWT_SECRET="your-jwt-secret"
   STRIPE_SECRET_KEY="your-stripe-secret"
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="your-stripe-public-key"
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

### Products
- `GET /api/products` - Get products (with filtering)
- `GET /api/products/[id]` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/[id]` - Update product (admin)
- `DELETE /api/products/[id]` - Delete product (admin)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/[id]` - Update cart item
- `DELETE /api/cart/[id]` - Remove cart item

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order
- `GET /api/orders/[id]` - Get order details

## Development

### Adding New Features

1. **Create database migrations** (if needed)
2. **Add TypeScript types** in `src/types/`
3. **Create API routes** in `src/app/api/`
4. **Build UI components** in `src/components/`
5. **Add pages** in `src/app/`

### Database Operations

The project uses raw SQL queries. For production, consider using:
- Prisma ORM
- Drizzle ORM
- TypeORM

### Payment Integration

To integrate payment processing:

1. **Stripe**
   ```bash
   npm install stripe @stripe/stripe-js
   ```

2. **PayPal**
   ```bash
   npm install @paypal/react-paypal-js
   ```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect to Vercel
3. Set environment variables
4. Deploy

### Manual Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## Security Considerations

- ✅ SQL injection prevention
- ✅ XSS protection
- ✅ CSRF protection
- ✅ Input validation
- ✅ Secure password hashing
- ✅ JWT token management
- ✅ Environment variable protection

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email [support@example.com](mailto:support@example.com) or create an issue in the repository.

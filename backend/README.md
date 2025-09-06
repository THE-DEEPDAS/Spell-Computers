# Spell Computers Bilimora - Backend API

This is the backend API for the Spell Computers Bilimora website, providing product management, order processing, and user authentication services.

## Features

- **Product Management**: CRUD operations for laptops, printers, accessories, and more
- **Order Processing**: Handle customer orders and payments
- **User Authentication**: Secure user registration and login
- **Search & Filtering**: Advanced product search and category filtering
- **File Uploads**: Product image management
- **RESTful API**: Clean, documented API endpoints

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **multer** - File uploads

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

## Installation

1. Clone the repository
2. Navigate to the backend directory:
   ```bash
   cd backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create environment file:
   ```bash
   copy env.example .env
   ```

5. Update `.env` with your configuration:
   - Database URI
   - JWT secret
   - Port settings
   - Email configuration (if needed)

## Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id` - Update order status

### Users
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile

### Contact
- `POST /api/contact` - Submit contact form

## Database Schema

### Product
- Basic info (name, brand, price, category)
- Specifications (dynamic object)
- Images and features
- Stock and rating information

### Order
- Customer details
- Product items
- Payment information
- Status tracking

### User
- Authentication details
- Profile information
- Order history

## Deployment

### Environment Variables
- `NODE_ENV` - Set to 'production' for production
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens

### Production Considerations
- Use environment variables for sensitive data
- Set up proper CORS configuration
- Implement rate limiting
- Use HTTPS in production
- Set up monitoring and logging
- Configure proper error handling

## Support

For technical support or questions, contact:
- **Spell Computers Bilimora**
- **Address**: Bilimora, Gujarat, India
- **Phone**: [Your Phone Number]
- **Email**: [Your Email]

## License

This project is proprietary to Spell Computers Bilimora.

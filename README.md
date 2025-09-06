# Spell Computers Bilimora - Complete Website

A modern, production-ready website for Spell Computers Bilimora, featuring a React frontend and Node.js backend API.

## 🏢 About

**Spell Computers Bilimora** is a leading computer shop in Bilimora, Gujarat, India, providing premium laptops, printers, accessories, and expert technical support since 2010.

## 🚀 Features

- **Modern E-commerce**: Complete online shopping experience
- **Product Catalog**: 30+ products in each category
- **User Authentication**: Secure login and registration
- **Order Management**: Complete checkout process
- **Responsive Design**: Works on all devices
- **Admin Panel**: Product and order management
- **Technical Support**: Contact and support system

## 🛠️ Tech Stack

### Frontend
- React 18 + Vite
- Tailwind CSS
- React Router
- Axios for API calls

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- RESTful API

## 📁 Project Structure

```
spell-computers/
├── frontend/           # React frontend application
├── backend/            # Node.js backend API
└── README.md          # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   copy env.example .env
   ```

4. Update `.env` with your configuration

5. Start development server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   copy env.example .env
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

## 🌐 Access

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health

## 📱 Product Categories

- **Laptops**: 30+ premium laptops from top brands
- **Printers**: 30+ printing solutions for home and office
- **Accessories**: 30+ computer accessories and peripherals
- **Desktops**: Custom desktop solutions
- **Gaming**: Gaming laptops and accessories
- **Networking**: Routers, switches, and networking gear

## 🔧 API Endpoints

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

## 🚀 Deployment

### Backend Deployment
1. Set `NODE_ENV=production` in environment
2. Configure MongoDB connection string
3. Set JWT secret
4. Deploy to your preferred hosting service

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Configure environment variables for production

## 📞 Contact & Support

**Spell Computers Bilimora**
- **Address**: Bilimora, Gujarat, India
- **Phone**: [Your Phone Number]
- **Email**: [Your Email]
- **Experience**: 13+ Years
- **Happy Clients**: 5000+

## 📄 License

This project is proprietary to Spell Computers Bilimora.

## 🤝 Contributing

For development and technical support, contact the development team.

---

**Built with ❤️ for Spell Computers Bilimora**

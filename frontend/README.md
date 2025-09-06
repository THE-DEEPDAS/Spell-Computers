# Spell Computers Bilimora - Frontend

This is the frontend application for the Spell Computers Bilimora website, built with React and Vite.

## Features

- **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS
- **Product Catalog**: Browse laptops, printers, accessories, and more
- **Shopping Cart**: Add products and manage cart
- **User Authentication**: Secure login and registration
- **Order Management**: Complete checkout process
- **Responsive Design**: Works on all devices
- **Search & Filtering**: Find products quickly

## Tech Stack

- **React 18** - Frontend framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Lucide React** - Icon library

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Navigate to the frontend directory:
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

4. Update `.env` with your configuration:
   - API base URL
   - Feature flags
   - External service keys

## Running the Application

### Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── context/            # React context providers
├── data/               # Static data and mock data
├── services/           # API services
└── index.css           # Global styles
```

## Environment Variables

- `VITE_API_BASE_URL` - Backend API URL
- `VITE_APP_NAME` - Application name
- `VITE_ENABLE_ANALYTICS` - Enable analytics
- `VITE_GOOGLE_MAPS_API_KEY` - Google Maps API key

## Deployment

### Build
```bash
npm run build
```

### Production Considerations
- Set proper environment variables
- Configure API endpoints for production
- Enable HTTPS
- Set up CDN for static assets
- Configure proper caching headers

## API Integration

The frontend communicates with the backend API for:
- Product data
- User authentication
- Order processing
- Contact form submission

## Support

For technical support or questions, contact:
- **Spell Computers Bilimora**
- **Address**: Bilimora, Gujarat, India
- **Phone**: [Your Phone Number]
- **Email**: [Your Email]

## License

This project is proprietary to Spell Computers Bilimora.

# Be Bold - Beauty Store 💄

**Be Bold** is a modern e-commerce platform specializing in beauty products, delivering a seamless online shopping experience. Built with cutting-edge web technologies, this full-stack application combines elegant design with powerful functionality for both customers and administrators.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Firebase](https://img.shields.io/badge/Firebase-12.6.0-orange)
![Vite](https://img.shields.io/badge/Vite-5.0.0-purple)
![React Router](https://img.shields.io/badge/React_Router-6.20.0-red)

## ✨ Features

### 🛍️ Customer Features
- **Product Browsing** - Explore a curated collection of beauty products with advanced filtering and search capabilities
- **Detailed Product Pages** - View comprehensive product information, images, pricing, and availability
- **Shopping Cart** - Real-time cart management with a convenient floating cart widget for quick access
- **Secure Checkout** - Streamlined checkout process with order confirmation and tracking
- **User Accounts** - Secure authentication system with login and signup functionality

### 🔐 Admin Dashboard
The platform includes a robust admin panel with role-based access control, featuring:
- **Product Management** - Complete CRUD operations (Create, Read, Update, Delete) for inventory control
- **Order Management** - Track and manage customer orders in real-time
- **Real-time Synchronization** - Instant updates across the platform when products are added, edited, or removed
- **Data Migration Tools** - Easy migration of existing product catalogs to Firebase

## 🚀 Tech Stack

- **Frontend Framework**: React 18
- **Routing**: React Router v6
- **Backend & Database**: Firebase (Authentication + Firestore)
- **Styling**: Custom CSS with responsive design
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Development**: ESLint for code quality

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Firebase Account** (for backend services)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Be-Bold Ecommerce Website"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   
   Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   
   Update your Firebase configuration in `src/config/firebase.config.js`:
   ```javascript
   export const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_AUTH_DOMAIN",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_STORAGE_BUCKET",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```

4. **Set up Firebase Services**
   - Enable **Authentication** (Email/Password provider)
   - Create a **Firestore Database**
   - Set up the following collections:
     - `products`
     - `orders`
     - `users` (with role field for admin access)

## 🎯 Usage

### Development Mode
```bash
npm run dev
```
The application will run on `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Linting
```bash
npm run lint
```

## 📁 Project Structure

```
Be-Bold-Ecommerce-Website/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── FloatingCart.jsx
│   │   ├── Toast.jsx
│   │   └── ...
│   ├── pages/           # Page components
│   │   ├── Home.jsx
│   │   ├── ProductList.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   └── admin/       # Admin pages
│   │       ├── AdminDashboard.jsx
│   │       ├── AdminProducts.jsx
│   │       ├── AdminProductForm.jsx
│   │       └── AdminOrders.jsx
│   ├── context/         # React Context providers
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   └── ToastContext.jsx
│   ├── services/        # Firebase services
│   ├── config/          # Configuration files
│   ├── firebase/        # Firebase initialization
│   ├── data/            # Static data
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## 🔑 Admin Access

To grant admin access to a user:

1. Go to Firebase Console → Firestore Database
2. Navigate to the `users` collection
3. Find the user document (by UID)
4. Add/Update the `role` field to `"admin"`

Example user document:
```json
{
  "email": "admin@bebold.com",
  "role": "admin",
  "createdAt": "timestamp"
}
```

## 🎨 Features in Detail

### Real-time Cart Management
- Persistent cart using React Context
- Instant updates across all components
- Floating cart widget for easy access

### Product Management
- Image upload and storage
- Category-based organization
- Inventory tracking
- Price management

### Order Processing
- Secure checkout flow
- Order confirmation
- Order history for users
- Admin order management dashboard

### Authentication & Authorization
- Email/Password authentication
- Role-based access control
- Protected routes for admin
- User profile management

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory (if needed):
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
```

## 🐛 Troubleshooting

### React Router Warning
If you see a warning about `v7_relativeSplatPath`, add the future flag to your router configuration in `main.jsx`:
```javascript
<BrowserRouter future={{ v7_relativeSplatPath: true }}>
  {/* your routes */}
</BrowserRouter>
```

### Firebase Connection Issues
- Verify your Firebase configuration
- Check Firebase project settings
- Ensure Firestore rules allow read/write access

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Authors

Your Name - [Your GitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- React community for excellent documentation
- Firebase for robust backend services
- Lucide React for beautiful icons
- All contributors and supporters

---

**Made with ❤️ for beauty enthusiasts everywhere**

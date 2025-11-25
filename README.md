# Artivio Handmade

Fullstack e-commerce platform for handmade & décor products with custom order requests and artisan communication.

## Tech Stack
- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Spring Boot 3 (Java 17), Maven
- **Database**: MySQL 8.x
- **Auth**: JWT + BCrypt
- **Features**: Advanced filtering, order management, custom requests, chat system

## 🚀 Quick Start

See [QUICK_START.md](QUICK_START.md) for a 5-minute setup guide.

### Prerequisites
- Java 17+
- Maven
- Node.js 18+
- MySQL 8.x

### Setup Steps

#### 1. Database
```sql
CREATE DATABASE artivio_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### 2. Backend
```bash
cd backend
# Configure database credentials in application.properties
mvn spring-boot:run
```
Backend runs on `http://localhost:8080`

#### 3. Load Sample Data
```bash
mysql -u root -p artivio_db < backend/src/main/resources/seed_data.sql
```

#### 4. Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:3000`

## 📚 Documentation

- [QUICK_START.md](QUICK_START.md) - Fast setup guide
- [FRONTEND_BACKEND_LINKING_GUIDE.md](FRONTEND_BACKEND_LINKING_GUIDE.md) - Detailed integration guide
- [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) - Feature implementation details
- [UI_UPGRADES.md](UI_UPGRADES.md) - Modern UI design improvements
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Fix common issues
- [FILTER_FIX.md](FILTER_FIX.md) - Filter functionality guide

## ✨ Features

### Customer Features
- ✅ View products by category with advanced filtering
- ✅ Filter by price, material, stock availability
- ✅ Sort by price, date, name
- ✅ Product details with material and inventory
- ✅ Account registration and login
- ✅ Order placement with shipping and payment info
- ✅ Custom order requests
- ✅ Track custom order progress
- ✅ Chat with artisans

### Admin Features
- ✅ Product management (CRUD)
- ✅ Order management and tracking
- ✅ Assign artisans to custom requests
- ✅ Update custom order progress
- ✅ User management

## 📁 Pages

### Customer Pages
- `/` - Home with featured products
- `/products` - Product catalog with filters
- `/product/[id]` - Product details
- `/cart` - Shopping cart
- `/checkout` - Order placement
- `/auth/login` - Login
- `/auth/register` - Registration
- `/custom-request` - Custom order request

### Admin Pages
- `/admin/dashboard` - Admin dashboard
- `/admin/products` - Product management
- `/admin/orders` - Order management
- `/admin/users` - User management
- `/admin/categories` - Category management

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - List products
- `GET /api/products/filter` - Advanced filtering & sorting
- `GET /api/products/materials` - List all materials
- `GET /api/products/{id}` - Product details
- `POST /api/products` - Create product (ADMIN)
- `PUT /api/products/{id}` - Update product (ADMIN)
- `DELETE /api/products/{id}` - Delete product (ADMIN)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/me` - My orders
- `GET /api/orders` - List all orders (ADMIN)
- `PATCH /api/orders/{id}/status` - Update status (ADMIN)

### Custom Requests
- `POST /api/custom-requests` - Create custom request
- `GET /api/custom-requests/me` - My custom requests
- `GET /api/custom-requests` - List all (ADMIN)
- `PATCH /api/custom-requests/{id}/assign-artisan` - Assign artisan (ADMIN)
- `PATCH /api/custom-requests/{id}/progress` - Update progress (ADMIN)

### Chats
- `POST /api/chats` - Send message
- `GET /api/chats/with/{userId}` - Get conversation
- `GET /api/chats/custom-request/{requestId}` - Get messages for custom request

### Categories
- `GET /api/categories` - List categories

## 🔑 Test Accounts

```
Admin:
Username: admin
Password: Password1!

Regular Users:
Username: alice / bob
Password: Password1!
```

## 🛠️ Configuration

### Backend (`application.properties`)
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/artivio_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

jwt.secret=YOUR_SECRET_KEY
jwt.expiration=86400000

app.cors.allowed-origins=http://localhost:3000
```

### Frontend (`services/api.ts`)
```typescript
baseURL: 'http://localhost:8080/api'
```

## 🎯 Key Enhancements

- **Advanced Product Filtering**: By category, price range, material, stock availability
- **Smart Sorting**: Price, date, name in ascending/descending order
- **Material Tracking**: Products have material information
- **Inventory Management**: Stock tracking and out-of-stock indicators
- **Enhanced Orders**: Complete shipping and payment information
- **Custom Request System**: Artisan assignment and progress tracking
- **Linked Chat**: Messages linked to custom requests
- **Responsive UI**: Modern design with Tailwind CSS

## 🐛 Troubleshooting

See [FRONTEND_BACKEND_LINKING_GUIDE.md](FRONTEND_BACKEND_LINKING_GUIDE.md) for common issues and solutions.

## 📄 License

This project is a demonstration application.




# 🚀 Quick Start - Artivio Handmade

## Fast Setup (5 Minutes)

### Prerequisites Check
- [ ] MySQL installed and running
- [ ] Java 17+ installed
- [ ] Node.js 18+ installed
- [ ] Maven installed

### Step 1: Database Setup (1 minute)
```sql
-- In MySQL console
CREATE DATABASE artivio_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE artivio_db;
```

### Step 2: Start Backend (2 minutes)
```bash
# Terminal 1
cd backend
mvn spring-boot:run
```
Wait for: `Started ArtivioHandmadeApplication`

### Step 3: Load Sample Data
```bash
# In MySQL console or MySQL client
SOURCE backend/src/main/resources/seed_data.sql;
```

Or run MySQL command:
```bash
mysql -u root -p artivio_db < backend/src/main/resources/seed_data.sql
```

### Step 4: Start Frontend (2 minutes)
```bash
# Terminal 2
cd frontend
npm install  # First time only
npm run dev
```

### Step 5: Test Connection
Open browser: http://localhost:3000

You should see:
- ✅ Featured products on homepage
- ✅ Filtering working on /products
- ✅ Product details with material and stock
- ✅ Can register/login
- ✅ Can place orders

## Test Accounts

```
Username: admin
Password: Password1!
Role: ADMIN

Username: alice
Password: Password1!
Role: USER

Username: bob
Password: Password1!
Role: USER
```

## Quick Test Commands

### Test Backend
```bash
curl http://localhost:8080/api/products
curl http://localhost:8080/api/categories
```

### Test Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"usernameOrEmail":"admin","password":"Password1!"}'
```

### Test Frontend-Backend Connection
1. Open http://localhost:3000
2. Press F12 (DevTools)
3. Go to Network tab
4. Navigate around the site
5. You should see API calls to localhost:8080

## Troubleshooting

### Backend won't start
```bash
# Check if MySQL is running
mysql --version

# Check Java version
java -version

# Check port 8080 is free
netstat -an | grep 8080
```

### Frontend can't connect
```bash
# Check backend is running
curl http://localhost:8080/api/products

# Check frontend port
curl http://localhost:3000
```

### No products showing
```bash
# Load seed data
mysql -u root -p artivio_db < backend/src/main/resources/seed_data.sql
```

## Next Steps

Once everything is running:
1. Test product filtering and sorting
2. Register a new account
3. Browse products by category
4. Try creating a custom request
5. Test order placement

For detailed information, see `FRONTEND_BACKEND_LINKING_GUIDE.md`

## Summary

```
✅ Database created
✅ Backend running on :8080
✅ Frontend running on :3000
✅ Seed data loaded
✅ Can browse products
✅ Can register/login
```

**Your platform is ready!** 🎉


























# Travel Recommendation Backend

This is a **standalone Express.js backend** for the travel recommendation website with ML algorithms.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)

## Installation

1. Navigate to the BACKEND folder:
\`\`\`bash
cd BACKEND
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create `.env` file (already provided, but customize if needed):
\`\`\`env
MONGODB_URI=mongodb://localhost:27017/travel-recommendation
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
\`\`\`

## Running the Backend

### Development Mode (with auto-reload):
\`\`\`bash
npm run dev
\`\`\`

### Production Mode:
\`\`\`bash
npm start
\`\`\`

Expected output:
\`\`\`
🚀 Backend Server Running on http://localhost:5000
\`\`\`

## Seed Database with Sample Data

Once the backend is running, in another terminal:

\`\`\`bash
curl -X POST http://localhost:5000/api/seed
\`\`\`

Or using Postman:
- POST to: `http://localhost:5000/api/seed`

## API Endpoints

### Authentication
- \`POST /api/auth/register\` - Register new user
- \`POST /api/auth/login\` - Login user

### Places
- \`GET /api/places\` - Get all places
- \`GET /api/places/:id\` - Get single place

### Recommendations (ML Algorithms)
- \`POST /api/recommendations/cosine-similarity\` - Cosine Similarity recommendations
- \`POST /api/recommendations/kmeans\` - K-Means Clustering recommendations

### Favorites
- \`POST /api/favorites\` - Add to favorites
- \`GET /api/favorites/:userId\` - Get user favorites

### Bookings
- \`POST /api/bookings\` - Create booking
- \`GET /api/bookings/:userId\` - Get user bookings

## MongoDB Connection

### Option 1: Local MongoDB
Make sure MongoDB is running:
\`\`\`bash
mongosh
\`\`\`

### Option 2: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update \`MONGODB_URI\` in \`.env\`

## Troubleshooting

**Port already in use:**
\`\`\`bash
# Change PORT in .env to 5001
\`\`\`

**MongoDB connection failed:**
- Ensure MongoDB is running
- Check connection string in .env
- Verify credentials if using Atlas

**CORS errors:**
- Backend already has CORS enabled
- Ensure frontend URL is correct

---

The backend runs **completely independently** and can be accessed by any frontend that makes HTTP requests to \`http://localhost:5000\`.
\`\`\`

---

## FRONTEND (React)

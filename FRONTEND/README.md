# Travel Recommendation Frontend

This is a **standalone React frontend** for the travel recommendation website.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Navigate to the FRONTEND folder:
\`\`\`bash
cd FRONTEND
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create `.env` file (already provided):
\`\`\`env
REACT_APP_API_URL=http://localhost:5000
\`\`\`

## Running the Frontend

### Development Mode:
\`\`\`bash
npm start
\`\`\`

This opens the app at: **http://localhost:3000**

### Production Build:
\`\`\`bash
npm run build
\`\`\`

## Features

- User authentication (Login/Register)
- Browse destinations
- AI-powered recommendations (Cosine Similarity)
- Destination clustering (K-Means)
- Add to favorites
- Book trips
- View booking history
- Algorithm comparison dashboard

## Backend Connection

Ensure the backend is running on `http://localhost:5000` before starting the frontend.

---

**This frontend runs completely independently** and only needs HTTP requests to the backend API.

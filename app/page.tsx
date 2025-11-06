export default function Home() {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>✈️ Travel Recommendation Website</h1>

        <div style={styles.card}>
          <h2>Separate Frontend & Backend Projects</h2>
          <p style={styles.subtitle}>This project has been split into TWO completely independent applications.</p>

          <div style={styles.section}>
            <h3>🔧 Project Structure</h3>
            <pre style={styles.code}>
              travel-recommendation-website/ ├── BACKEND/ ← Express.js backend (port 5000) │ ├── server.js │ ├──
              package.json │ ├── .env │ └── README.md │ └── FRONTEND/ ← React frontend (port 3000) ├── src/ ├──
              package.json ├── .env └── README.md
            </pre>
          </div>

          <div style={styles.section}>
            <h3>🚀 Quick Start (3 Steps)</h3>

            <div style={styles.step}>
              <h4>Step 1: Start Backend</h4>
              <pre style={styles.code}>cd BACKEND npm install npm start</pre>
              <p>
                ✓ Backend runs on <code>http://localhost:5000</code>
              </p>
            </div>

            <div style={styles.step}>
              <h4>Step 2: Start Frontend</h4>
              <pre style={styles.code}>cd FRONTEND npm install npm start</pre>
              <p>
                ✓ Frontend runs on <code>http://localhost:3000</code>
              </p>
            </div>

            <div style={styles.step}>
              <h4>Step 3: Seed Database</h4>
              <pre style={styles.code}>curl -X POST http://localhost:5000/api/seed</pre>
              <p>✓ Database populated with sample destinations</p>
            </div>
          </div>

          <div style={styles.section}>
            <h3>📝 What's Included</h3>
            <ul style={styles.list}>
              <li>✅ Complete Express.js Backend with MongoDB</li>
              <li>✅ Complete React Frontend with all pages</li>
              <li>✅ User Authentication (Login/Register)</li>
              <li>✅ ML Algorithm 1: Cosine Similarity (Content-Based)</li>
              <li>✅ ML Algorithm 2: K-Means Clustering</li>
              <li>✅ Favorites Management</li>
              <li>✅ Booking System</li>
              <li>✅ Algorithm Comparison Dashboard</li>
            </ul>
          </div>

          <div style={styles.section}>
            <h3>🔗 API Endpoints (Backend on :5000)</h3>
            <ul style={styles.list}>
              <li>
                <code>POST /api/auth/register</code> - Create account
              </li>
              <li>
                <code>POST /api/auth/login</code> - Login user
              </li>
              <li>
                <code>GET /api/places</code> - Get all destinations
              </li>
              <li>
                <code>POST /api/recommendations/cosine-similarity</code> - Cosine recommendations
              </li>
              <li>
                <code>POST /api/recommendations/kmeans</code> - K-Means recommendations
              </li>
              <li>
                <code>POST /api/favorites</code> - Add to favorites
              </li>
              <li>
                <code>POST /api/bookings</code> - Create booking
              </li>
              <li>
                <code>POST /api/seed</code> - Seed database
              </li>
            </ul>
          </div>

          <div style={styles.section}>
            <h3>📱 Frontend Pages (React on :3000)</h3>
            <ul style={styles.list}>
              <li>
                <code>/</code> - Home page
              </li>
              <li>
                <code>/login</code> - User login
              </li>
              <li>
                <code>/register</code> - Create account
              </li>
              <li>
                <code>/recommendations</code> - Browse destinations
              </li>
              <li>
                <code>/place/:id</code> - Destination details & booking
              </li>
              <li>
                <code>/favorites</code> - Saved destinations
              </li>
              <li>
                <code>/bookings</code> - Trip history
              </li>
              <li>
                <code>/algorithms</code> - ML algorithm comparison
              </li>
            </ul>
          </div>

          <div style={styles.section}>
            <h3>🤖 ML Algorithms</h3>

            <div style={styles.algorithm}>
              <h4>1. Cosine Similarity (Primary)</h4>
              <p>Content-based filtering that recommends similar destinations</p>
              <ul style={styles.list}>
                <li>✓ Fast real-time recommendations</li>
                <li>✓ Handles sparse data</li>
                <li>✓ Works well with new items</li>
                <li>
                  Endpoint: <code>POST /api/recommendations/cosine-similarity</code>
                </li>
              </ul>
            </div>

            <div style={styles.algorithm}>
              <h4>2. K-Means Clustering (Secondary)</h4>
              <p>Groups destinations into clusters for discovery</p>
              <ul style={styles.list}>
                <li>✓ Discovers destination patterns</li>
                <li>✓ Handles multiple features</li>
                <li>✓ Provides alternative recommendations</li>
                <li>
                  Endpoint: <code>POST /api/recommendations/kmeans</code>
                </li>
              </ul>
            </div>
          </div>

          <div style={styles.section}>
            <h3>🔐 Environment Variables</h3>
            <p>Backend (.env):</p>
            <pre style={styles.code}>
              MONGODB_URI=mongodb://localhost:27017/travel-recommendation JWT_SECRET=your-secret-key PORT=5000
            </pre>
            <p>Frontend (.env):</p>
            <pre style={styles.code}>REACT_APP_API_URL=http://localhost:5000</pre>
          </div>

          <div style={styles.section}>
            <h3>📋 Requirements</h3>
            <ul style={styles.list}>
              <li>Node.js v14+</li>
              <li>MongoDB (local or Atlas)</li>
              <li>Two terminal windows (one for backend, one for frontend)</li>
            </ul>
          </div>

          <div style={styles.troubleshooting}>
            <h3>❌ Troubleshooting</h3>
            <p>
              <strong>Port already in use?</strong>
            </p>
            <p>Change PORT in .env files to 5001, 3001, etc.</p>

            <p>
              <strong>MongoDB connection failed?</strong>
            </p>
            <p>
              Ensure MongoDB is running: <code>mongosh</code>
            </p>

            <p>
              <strong>Frontend can't connect to backend?</strong>
            </p>
            <p>
              Check that backend is running on port 5000 and <code>REACT_APP_API_URL</code> is correct
            </p>
          </div>

          <div style={styles.footer}>
            <p>Read the README.md files in BACKEND and FRONTEND folders for detailed instructions.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif",
  },
  content: {
    maxWidth: "900px",
    margin: "0 auto",
  },
  title: {
    fontSize: "42px",
    color: "white",
    textAlign: "center" as const,
    marginBottom: "30px",
    textShadow: "0 2px 10px rgba(0,0,0,0.2)",
  },
  card: {
    background: "white",
    borderRadius: "12px",
    padding: "40px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
  },
  subtitle: {
    fontSize: "18px",
    color: "#666",
    marginBottom: "20px",
  },
  section: {
    marginTop: "40px",
    marginBottom: "30px",
    borderBottom: "1px solid #eee",
    paddingBottom: "30px",
  },
  step: {
    marginTop: "20px",
    marginBottom: "20px",
    paddingLeft: "20px",
    borderLeft: "4px solid #667eea",
  },
  code: {
    background: "#f5f5f5",
    padding: "15px",
    borderRadius: "8px",
    overflow: "auto" as const,
    fontSize: "14px",
    fontFamily: "monospace",
    marginTop: "10px",
    marginBottom: "10px",
  },
  list: {
    marginLeft: "20px",
    lineHeight: "1.8",
  },
  algorithm: {
    background: "#f9f9f9",
    padding: "20px",
    borderRadius: "8px",
    marginTop: "15px",
    borderLeft: "4px solid #10b981",
  },
  troubleshooting: {
    background: "#fff3cd",
    padding: "20px",
    borderRadius: "8px",
    borderLeft: "4px solid #ffc107",
  },
  footer: {
    marginTop: "30px",
    textAlign: "center" as const,
    color: "#999",
    fontSize: "14px",
  },
}

"use client"
import { Link, useNavigate } from "react-router-dom"
import "./Navbar.css"

function Navbar({ isAuthenticated, userName, onLogout }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate("/")
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          ✈️ Travel Recommender
        </Link>

        <ul className="nav-menu">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/algorithms">Algorithms</Link>
          </li>

          {isAuthenticated ? (
            <>
              <li>
                <Link to="/recommendations">Recommendations</Link>
              </li>
              <li>
                <Link to="/favorites">❤️ Favorites</Link>
              </li>
              <li>
                <Link to="/bookings">📅 Bookings</Link>
              </li>
              <li className="user-info">
                <span>Welcome, {userName}!</span>
                <button onClick={handleLogout} className="logout-btn">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="btn-login">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="btn-signup">
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar

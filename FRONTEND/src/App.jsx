"use client"

import { useState, useEffect } from "react"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Recommendations from "./pages/Recommendations"
import PlaceDetail from "./pages/PlaceDetail"
import Favorites from "./pages/Favorites"
import Bookings from "./pages/Bookings"
import AlgorithmDashboard from "./pages/AlgorithmDashboard"
import "./App.css"

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userId = localStorage.getItem("userId")
    const userName = localStorage.getItem("userName")

    if (token && userId) {
      setIsAuthenticated(true)
      setUser({ userId, userName })
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("userId")
    localStorage.removeItem("userName")
    setIsAuthenticated(false)
    setUser(null)
  }

  const handleLogin = (userId, userName) => {
    setIsAuthenticated(true)
    setUser({ userId, userName })
  }

  return (
    <Router>
      <Navbar isAuthenticated={isAuthenticated} userName={user?.userName} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} />
        <Route path="/register" element={isAuthenticated ? <Navigate to="/" /> : <Register />} />
        <Route path="/recommendations" element={isAuthenticated ? <Recommendations /> : <Navigate to="/login" />} />
        <Route path="/place/:id" element={isAuthenticated ? <PlaceDetail /> : <Navigate to="/login" />} />
        <Route path="/favorites" element={isAuthenticated ? <Favorites /> : <Navigate to="/login" />} />
        <Route path="/bookings" element={isAuthenticated ? <Bookings /> : <Navigate to="/login" />} />
        <Route path="/algorithms" element={<AlgorithmDashboard />} />
      </Routes>
    </Router>
  )
}

export default App

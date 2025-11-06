"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import "./Favorites.css"
import API_URL from "../config/api"

function Favorites() {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFavorites()
  }, [])

  const fetchFavorites = async () => {
    const userId = localStorage.getItem("userId")
    try {
      const response = await fetch(`${API_URL}/api/favorites/${userId}`)
      const data = await response.json()
      setFavorites(data)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="loading">Loading favorites...</div>

  return (
    <div className="favorites">
      <h1>My Favorite Destinations</h1>
      {favorites.length === 0 ? (
        <p className="empty">No favorites yet. Start exploring!</p>
      ) : (
        <div className="places-grid">
          {favorites.map((place) => (
            <div key={place._id} className="place-card">
              <img src={place.image || "/placeholder.svg"} alt={place.name} />
              <h3>{place.name}</h3>
              <p className="location">{place.location}</p>
              <p className="description">{place.description}</p>
              <div className="card-footer">
                <span className="price">${place.price}</span>
                <span className="rating">⭐ {place.rating}</span>
              </div>
              <Link to={`/place/${place._id}`} className="btn">
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites

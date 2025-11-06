"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import "./Recommendations.css"
import API_URL from "../config/api"

function Recommendations() {
  const [places, setPlaces] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPlaces()
  }, [])

  const fetchPlaces = async () => {
    try {
      const response = await fetch(`${API_URL}/api/places`)
      const data = await response.json()
      setPlaces(data)
      setLoading(false)
    } catch (error) {
      console.error("Error:", error)
      setLoading(false)
    }
  }

  if (loading) return <div className="loading">Loading recommendations...</div>

  return (
    <div className="recommendations">
      <h1>Recommended For You</h1>
      <div className="places-grid">
        {places.map((place) => (
          <div key={place._id} className="place-card">
            <img src={place.image || "/placeholder.svg"} alt={place.name} />
            <h3>{place.name}</h3>
            <p className="location">{place.location}</p>
            <p className="description">{place.description}</p>
            <div className="card-footer">
              <span className="price">${place.price}/night</span>
              <span className="rating">⭐ {place.rating}</span>
            </div>
            <Link to={`/place/${place._id}`} className="btn">
              View & Book
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Recommendations

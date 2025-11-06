"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import "./Home.css"
import API_URL from "../config/api"

function Home() {
  const [places, setPlaces] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPlaces()
  }, [])

  const fetchPlaces = async () => {
    try {
      const response = await fetch(`${API_URL}/api/places`)
      const data = await response.json()
      setPlaces(data.slice(0, 6))
      setLoading(false)
    } catch (error) {
      console.error("Error fetching places:", error)
      setLoading(false)
    }
  }

  if (loading) return <div className="loading">Loading destinations...</div>

  return (
    <div className="home">
      <section className="hero">
        <h1>Discover Your Next Adventure</h1>
        <p>AI-powered travel recommendations just for you</p>
        <Link to="/recommendations" className="btn btn-primary">
          Explore Now
        </Link>
      </section>

      <section className="featured">
        <h2>Popular Destinations</h2>
        <div className="places-grid">
          {places.map((place) => (
            <div key={place._id} className="place-card">
              <img src={place.image || "/placeholder.svg"} alt={place.name} />
              <h3>{place.name}</h3>
              <p className="location">{place.location}</p>
              <p className="description">{place.description}</p>
              <div className="card-footer">
                <span className="price">${place.price}</span>
                <span className="rating">⭐ {place.rating}</span>
              </div>
              <Link to={`/place/${place._id}`} className="btn btn-secondary">
                View Details
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="info">
        <h2>How It Works</h2>
        <div className="info-grid">
          <div className="info-card">
            <h3>1. Explore</h3>
            <p>Browse hundreds of amazing travel destinations</p>
          </div>
          <div className="info-card">
            <h3>2. Get Recommendations</h3>
            <p>AI algorithms suggest places based on your preferences</p>
          </div>
          <div className="info-card">
            <h3>3. Book & Travel</h3>
            <p>Make a booking and start your adventure</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

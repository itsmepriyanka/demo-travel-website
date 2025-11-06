"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import "./PlaceDetail.css"
import API_URL from "../config/api"

function PlaceDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [place, setPlace] = useState(null)
  const [similar, setSimilar] = useState([])
  const [kmeansSimilar, setKmeansSimilar] = useState([])
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPlace()
    fetchRecommendations()
  }, [id])

  const fetchPlace = async () => {
    try {
      const response = await fetch(`${API_URL}/api/places/${id}`)
      const data = await response.json()
      setPlace(data)
      setLoading(false)
    } catch (error) {
      console.error("Error:", error)
      setLoading(false)
    }
  }

  const fetchRecommendations = async () => {
    try {
      const [cosRes, kmeansRes] = await Promise.all([
        fetch(`${API_URL}/api/recommendations/cosine-similarity`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ placeId: id }),
        }),
        fetch(`${API_URL}/api/recommendations/kmeans`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ placeId: id }),
        }),
      ])

      const cosData = await cosRes.json()
      const kmeansData = await kmeansRes.json()

      setSimilar(cosData.recommendations)
      setKmeansSimilar(kmeansData.recommendations)
    } catch (error) {
      console.error("Error:", error)
    }
  }

  const handleBook = async () => {
    const token = localStorage.getItem("token")
    const userId = localStorage.getItem("userId")

    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId,
          placeId: id,
          checkInDate: checkIn,
          checkOutDate: checkOut,
          numberOfGuests: guests,
        }),
      })

      if (response.ok) {
        alert("Booking confirmed!")
        navigate("/bookings")
      }
    } catch (error) {
      console.error("Error:", error)
      alert("Booking failed")
    }
  }

  const handleFavorite = async () => {
    const userId = localStorage.getItem("userId")
    try {
      await fetch(`${API_URL}/api/favorites`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, placeId: id }),
      })
      alert("Added to favorites!")
    } catch (error) {
      console.error("Error:", error)
    }
  }

  if (loading) return <div className="loading">Loading...</div>
  if (!place) return <div className="error">Place not found</div>

  return (
    <div className="place-detail">
      <div className="hero-section">
        <img src={place.image || "/placeholder.svg"} alt={place.name} className="hero-image" />
      </div>

      <div className="content">
        <h1>{place.name}</h1>
        <p className="location">{place.location}</p>
        <p className="description">{place.description}</p>

        <div className="details-grid">
          <div className="detail-item">
            <span className="label">Rating</span>
            <span className="value">⭐ {place.rating}</span>
          </div>
          <div className="detail-item">
            <span className="label">Category</span>
            <span className="value">{place.category}</span>
          </div>
          <div className="detail-item">
            <span className="label">Price per night</span>
            <span className="value">${place.price}</span>
          </div>
        </div>

        <div className="features">
          <h3>Features</h3>
          <ul>
            {place.features?.map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="booking-section">
          <h3>Book Your Stay</h3>
          <div className="booking-form">
            <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
            <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
            <select value={guests} onChange={(e) => setGuests(e.target.value)}>
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num} guest{num > 1 ? "s" : ""}
                </option>
              ))}
            </select>
            <button onClick={handleBook} className="btn btn-primary">
              Book Now
            </button>
            <button onClick={handleFavorite} className="btn btn-secondary">
              ❤️ Add to Favorites
            </button>
          </div>
        </div>

        <div className="recommendations-section">
          <h3>Similar Places (Cosine Similarity)</h3>
          <div className="similar-places">
            {similar.map((p) => (
              <div key={p._id} className="similar-card">
                <img src={p.image || "/placeholder.svg"} alt={p.name} />
                <h4>{p.name}</h4>
                <p>${p.price}</p>
              </div>
            ))}
          </div>

          <h3>Clustered Recommendations (K-Means)</h3>
          <div className="similar-places">
            {kmeansSimilar.map((p) => (
              <div key={p._id} className="similar-card">
                <img src={p.image || "/placeholder.svg"} alt={p.name} />
                <h4>{p.name}</h4>
                <p>${p.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlaceDetail

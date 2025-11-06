"use client"

import { useState, useEffect } from "react"
import "./Bookings.css"
import API_URL from "../config/api"

function Bookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    const userId = localStorage.getItem("userId")
    try {
      const response = await fetch(`${API_URL}/api/bookings/${userId}`)
      const data = await response.json()
      setBookings(data)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="loading">Loading bookings...</div>

  return (
    <div className="bookings">
      <h1>My Trip History</h1>
      {bookings.length === 0 ? (
        <p className="empty">No bookings yet. Start exploring!</p>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div key={booking._id} className="booking-card">
              <img src={booking.placeId?.image || "/placeholder.svg"} alt={booking.placeId?.name} />
              <div className="booking-info">
                <h3>{booking.placeId?.name}</h3>
                <p className="location">{booking.placeId?.location}</p>
                <div className="booking-details">
                  <span>Check-in: {new Date(booking.checkInDate).toDateString()}</span>
                  <span>Check-out: {new Date(booking.checkOutDate).toDateString()}</span>
                  <span>Guests: {booking.numberOfGuests}</span>
                  <span>Total: ${booking.totalPrice}</span>
                  <span className="status">{booking.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Bookings

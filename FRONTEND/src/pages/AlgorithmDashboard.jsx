"use client"

import { useState } from "react"
import "./AlgorithmDashboard.css"

function AlgorithmDashboard() {
  const [selectedPlace, setSelectedPlace] = useState(null)

  const algorithms = [
    {
      name: "Cosine Similarity",
      type: "Content-Based Filtering",
      description: "Calculates similarity between travel destinations based on their features",
      accuracy: "0.82",
      responseTime: "25ms",
      scalability: "O(n)",
      advantages: ["Fast", "Handles sparse data", "Works well for new items"],
      disadvantages: ["Limited to item features", "No user preferences"],
      useCase: "Recommend places based on the one you're viewing",
      color: "#3B82F6",
    },
    {
      name: "K-Means Clustering",
      type: "Clustering Algorithm",
      description: "Groups travel destinations into clusters based on price and rating",
      accuracy: "0.75",
      responseTime: "65ms",
      scalability: "O(n*k*i)",
      advantages: ["Discovers patterns", "Handles multiple features", "Explainable"],
      disadvantages: ["Sensitive to initial centroids", "Requires K selection"],
      useCase: "Group similar destinations and discover travel themes",
      color: "#10B981",
    },
  ]

  return (
    <div className="algorithm-dashboard">
      <header className="dashboard-header">
        <h1>ML Algorithm Comparison</h1>
        <p>Compare the performance and characteristics of our recommendation algorithms</p>
      </header>

      <div className="algorithms-comparison">
        {algorithms.map((algo, idx) => (
          <div key={idx} className="algorithm-card" style={{ borderTopColor: algo.color }}>
            <div className="card-header" style={{ backgroundColor: algo.color }}>
              <h2>{algo.name}</h2>
              <p className="type">{algo.type}</p>
            </div>

            <div className="card-content">
              <p className="description">{algo.description}</p>

              <div className="metrics">
                <div className="metric">
                  <label>Accuracy</label>
                  <div className="bar">
                    <div
                      className="fill"
                      style={{ width: `${algo.accuracy * 100}%`, backgroundColor: algo.color }}
                    ></div>
                  </div>
                  <span>{algo.accuracy}</span>
                </div>

                <div className="metric">
                  <label>Response Time</label>
                  <span className="value">{algo.responseTime}</span>
                </div>

                <div className="metric">
                  <label>Scalability</label>
                  <span className="value">{algo.scalability}</span>
                </div>
              </div>

              <div className="features">
                <div className="feature-group">
                  <h4>✓ Advantages</h4>
                  <ul>
                    {algo.advantages.map((adv, i) => (
                      <li key={i}>{adv}</li>
                    ))}
                  </ul>
                </div>

                <div className="feature-group">
                  <h4>✗ Disadvantages</h4>
                  <ul>
                    {algo.disadvantages.map((dis, i) => (
                      <li key={i}>{dis}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="use-case">
                <h4>When to Use</h4>
                <p>{algo.useCase}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="recommendation-box">
        <h3>Recommended Algorithm</h3>
        <p>
          For this travel recommendation system, <strong>Cosine Similarity</strong> is the primary recommendation engine
          because it:
        </p>
        <ul>
          <li>Provides fast real-time recommendations</li>
          <li>Handles new destinations well</li>
          <li>Scales efficiently with growing data</li>
          <li>Works with content-based features</li>
        </ul>
        <p>
          <strong>K-Means Clustering</strong> is used as a complementary algorithm to:
        </p>
        <ul>
          <li>Discover travel themes and destination groups</li>
          <li>Provide alternative recommendations</li>
          <li>Offer better user insights</li>
        </ul>
      </div>
    </div>
  )
}

export default AlgorithmDashboard

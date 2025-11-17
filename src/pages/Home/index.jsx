import React from "react";
import { Link } from "react-router-dom";
import CUISINES from "../../constants/cuisines";

const Home = () => {
  return (
    <div className="qb-page home-page">

      {/* Hero Section */}
      <div className="home-hero">
        <h1 className="home-title">FoodiesOne</h1>
        <p className="home-tagline">Delicious meals delivered fast.</p>
      </div>

      {/* Cuisines Section */}
      <h2 className="home-section-title">Explore Cuisines</h2>

      <div className="qb-cuisine-list">
        {CUISINES.map((cuisine, index) => (
          <div
            key={cuisine}
            className="qb-cuisine-card"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            {cuisine}
          </div>
        ))}
      </div>

      {/* CTA */}
      <Link to="/explore" className="qb-explore-btn">
        Browse Restaurants →
      </Link>
    </div>
  );
};

export default Home;

import { useEffect, useState } from "react";
import { getAllCountries } from "../api/countriesApi";
import CountryCard from "../components/Explore/CountryCard";

import "../assets/styles/explore.css";

function ExplorePage() {
  const [countries, setCountries] =
    useState([]);

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    const data = await getAllCountries();
    setCountries(data);
  };

  return (
    <div className="explore-container">

      <div className="hero">
        <h1>🌍 Explore Countries</h1>

        <p>
          Discover amazing destinations
          and build your travel bucket
          list
        </p>
      </div>

      <div className="countries-grid">
        {countries.map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </div>
    </div>
  );
}

export default ExplorePage;
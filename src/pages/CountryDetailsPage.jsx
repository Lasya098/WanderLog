import { useEffect, useState } from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import { getCountryByCode } from "../api/countriesApi";

import "../assets/styles/country.css";

function CountryDetailsPage() {
  const { code } = useParams();

  const navigate = useNavigate();

  const [country, setCountry] =
    useState(null);

  useEffect(() => {
    loadCountry();
  }, []);

  const loadCountry = async () => {
    const data =
      await getCountryByCode(code);

    setCountry(data);
  };

  if (!country)
    return <h1>Loading...</h1>;

  return (
    <div className="details-page">

      <button
        className="back-btn"
        onClick={() =>
          navigate("/explore")
        }
      >
        ← Go Back
      </button>

      <div className="details-card">

        <img
          src={country.flags.png}
          alt={country.name.common}
        />

        <div className="details-content">

          <h1>
            {country.name.common}
          </h1>

          <div className="buttons">
            <button className="bucket-btn">
              + Add to Bucket List
            </button>

            <button className="visited-btn">
              ✓ Mark as Visited
            </button>
          </div>

          <div className="info-grid">

            <div>
              <h4>Official Name</h4>

              <p>
                {
                  country.name
                    .official
                }
              </p>
            </div>

            <div>
              <h4>Region</h4>

              <p>
                {country.region}
              </p>
            </div>

            <div>
              <h4>Subregion</h4>

              <p>
                {
                  country.subregion
                }
              </p>
            </div>

            <div>
              <h4>Capital</h4>

              <p>
                {
                  country.capital?.[0]
                }
              </p>
            </div>

            <div>
              <h4>Area</h4>

              <p>
                {country.area.toLocaleString()} km²
              </p>
            </div>

            <div>
              <h4>Population</h4>

              <p>
                {country.population.toLocaleString()}
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CountryDetailsPage;
import { useNavigate } from "react-router-dom";

function CountryCard({ country }) {
  const navigate = useNavigate();

  return (
    <div
      className="country-card"
      onClick={() =>
        navigate(
          `/country/${country.cca3}`
        )
      }
    >
      <img
        src={country.flags.png}
        alt={country.name.common}
      />

      <div className="card-body">

        <h2>
          {country.name.common}
        </h2>

        <p>
          <strong>Capital:</strong>{" "}
          {country.capital?.[0]}
        </p>

        <p>
          <strong>Population:</strong>{" "}
          {country.population.toLocaleString()}
        </p>

        <p>
          <strong>Region:</strong>{" "}
          {country.region}
        </p>

      </div>
    </div>
  );
}

export default CountryCard;
export default function CountryInfo({
  country,
}) {
  return (
    <div>
      <img
        src={country.flags.png}
        alt={country.name.common}
      />

      <h1>{country.name.common}</h1>

      <p>
        Capital: {country.capital?.[0]}
      </p>

      <p>
        Population:
        {country.population.toLocaleString()}
      </p>

      <p>Region: {country.region}</p>
    </div>
  );
}
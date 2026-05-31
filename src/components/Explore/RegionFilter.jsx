const regions = ["All", "Africa", "Americas", "Asia", "Europe", "Oceania"];

export default function RegionFilter({ region, setRegion }) {
  return (
    <div>
      {regions.map((r) => (
        <button
          key={r}
          onClick={() => setRegion(r)}
        >
          {r}
        </button>
      ))}
    </div>
  );
}
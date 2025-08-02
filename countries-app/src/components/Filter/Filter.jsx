import "./styles.css";

const Filter = ({ selectedRegion, setSelectedRegion }) => {
  const regions = ["Africa", "America", "Asia", "Europe", "Oceania"];

  return (
    <div className="filter-container">
      <select
        value={selectedRegion}
        onChange={(e) => setSelectedRegion(e.target.value)}
      >
        <option value="">Filter by Region</option>
        {regions.map((region) => (
          <option key={region} value={region}>
            {region}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;

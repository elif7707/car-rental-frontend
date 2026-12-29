import { useEffect, useState } from "react";
import "./App.css";
import CarCard from "./components/CarCard.jsx";

function App() {
  // 1. State: the list of cars and a possible error message
  const [cars, setCars] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // 2. Runs once, when the page first loads
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/cars");

        if (!response.ok) {
          setError(`Server returned ${response.status}`);
          return;
        }

        const data = await response.json();
        setCars(data);
      } catch (err) {
        setError(`Request failed: ${err.message}`);
      }
        finally {
        setLoading(false);
}
    };

    fetchCars();
  }, []);

  const filteredCars = cars.filter(car =>
    `${car.brand} ${car.model}`.toLowerCase().includes(search.toLowerCase())
  );

  // 3. What gets rendered on the screen
  return (
    <div>
      <h1>Car Rental</h1>

      <input
        className="search"
        type="text"
        placeholder="Search by brand or model"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {loading && <p>Loading cars...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <p>Showing {filteredCars.length} of {cars.length} cars</p>
      )}

      {!loading && !error && filteredCars.length === 0 && <p>No cars found.</p>}

      <div className="car-list">
        {filteredCars.map(car => (
          <CarCard
            key={car.id}
            brand={car.brand}
            model={car.model}
            dailyPrice={car.dailyPrice}
            available={car.available}
            year={car.year}
            segment={car.segment}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
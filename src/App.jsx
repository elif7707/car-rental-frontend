import { useEffect, useState } from "react";
import "./App.css";
import CarCard from "./components/CarCard.jsx";

function App() {
  // 1. State: the list of cars and a possible error message
  const [cars, setCars] = useState([]);
  const [error, setError] = useState(null);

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
    };

    fetchCars();
  }, []);

  // 3. What gets rendered on the screen
  return (
    <div>
      <h1>Car Rental</h1>

      {error && <p className="error">{error}</p>}

      <p>Total: {cars.length} cars</p>

      <div className="car-list">
        {cars.map(car => (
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
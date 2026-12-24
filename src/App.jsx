import CarCard from "./components/CarCard.jsx";
import "./App.css";

const cars = [
  { id: 1, brand: "Toyota", model: "Corolla", dailyPrice: 1200, available: true, year: 2016 },
  { id: 2, brand: "Fiat", model: "Egea", dailyPrice: 800, available: false, year: 2003 },
  { id: 3, brand: "Renault", model: "Clio", dailyPrice: 950, available: true, year: 2009 },
];

function App() {
  return (
    <div>
      <h1>Car Rental</h1>
      <p>Total {cars.length} cars</p>

<div className="car-list">
      {cars.map(car => (
        <CarCard
          key={car.id}
          brand={car.brand}
          model={car.model}
          dailyPrice={car.dailyPrice}
          available={car.available}
          year={car.year}
        />
      ))}
      </div>
    </div>
  );
}

export default App;
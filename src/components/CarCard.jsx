// Tek bir aracın kartı. Bilgileri "props" olarak dışarıdan alır.
import "./CarCard.css";
const segmentNames = {
  A: "Mini",
  B: "Economy",
  C: "Compact",
  D: "Premium",
};
function CarCard({ brand, model, dailyPrice, available, year, segment}) {
  return (
    <div className="car-card">
      <h2>{brand} {model}</h2>
      <p>{dailyPrice} TL / day</p>
      <p className={available ? "status-available" : "status-rented"}>
  {available ? "Available" : "Rented"}
</p>
      <p>Year:  {year}</p>
      <p>Segment: {segment}</p>
    </div>
  );
}

export default CarCard;
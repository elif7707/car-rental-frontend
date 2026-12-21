// Tek bir aracın kartı. Bilgileri "props" olarak dışarıdan alır.
function CarCard({ brand, model, dailyPrice, available, year}) {
  return (
    <div>
      <h2>{brand} {model}</h2>
      <p>{dailyPrice} TL / day</p>
      <p>{available ? "Available" : "Rented"}</p>
      <p>Year:  {year}</p>
      <p>{dailyPrice > 1000 ? "Premium" : "Economy"}</p>
    </div>
  );
}

export default CarCard;
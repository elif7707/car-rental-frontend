// Tek bir aracın kartı. Bilgileri "props" olarak dışarıdan alır.
function CarCard({ brand, model, dailyPrice, available, year}) {
  return (
    <div>
      <h2>{brand} {model}</h2>
      <p>{dailyPrice} TL/gün</p>
      <p>{available ? "Available" : "Rented"}</p>
      <p>Yıl:  {year}</p>
      <p>{dailyPrice > 1000 ? "Premium" : "Economic"}</p>
    </div>
  );
}

export default CarCard;
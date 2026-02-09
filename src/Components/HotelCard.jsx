import { Link } from "react-router-dom";

const HotelCard = ({ hotel }) => {
  return (
    <div className="hotel-card">
      <img src={hotel.image} alt={hotel.name} />
      <h3>{hotel.name}</h3>
      <p>{hotel.city}</p>
      <p>₹ {hotel.price} / night</p>
      <Link to={`/book/${hotel.id}`}>
        <button>Book Now</button>
      </Link>
    </div>
  );
};

export default HotelCard;

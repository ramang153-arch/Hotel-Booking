import hotels from "../Data/hotels";
import HotelCard from "./HotelCard";

const HotelList = () => {
  return (
    <div className="hotel-grid">
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  );
};

export default HotelList;

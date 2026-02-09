import { useParams } from "react-router-dom";
import hotels from "../Data/hotels";
import BookingForm from "../Components/BookingForm";

const Book = () => {
  const { id } = useParams();
  const hotel = hotels.find((h) => h.id === parseInt(id));

  return (
    <div className="container">
      <h2>Booking: {hotel.name}</h2>
      <BookingForm hotel={hotel} />
    </div>
  );
};

export default Book;

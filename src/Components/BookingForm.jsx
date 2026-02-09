import React, { useState } from "react";

const BookingForm = ({ hotel }) => {
  const [name, setName] = useState("");
  const [days, setDays] = useState(1);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(`✅ Booking confirmed for ${name}`);
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your Name"
        required
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        min="1"
        value={days}
        onChange={(e) => setDays(e.target.value)}
      />

      <p>Total Price: ₹ {hotel.price * days}</p>

      <button type="submit">Confirm Booking</button>

      {message && <p className="success">{message}</p>}
    </form>
  );
};

export default BookingForm;

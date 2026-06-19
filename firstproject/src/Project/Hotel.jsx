import "./Hotel.css";

function Hotel() {
  const rooms = [
    {
      id: 1,
      name: "Deluxe Room",
      price: "$120/Night",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    },
    {
      id: 2,
      name: "Luxury Suite",
      price: "$250/Night",
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
    },
    {
      id: 3,
      name: "Family Room",
      price: "$180/Night",
      image:
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800",
    },
    {
      id: 4,
      name: "Presidential Suite",
      price: "$450/Night",
      image:
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
    },
  ];

  return (
    <div className="hotel">
      <header className="header">
        <div className="logo">
          Royal<span>Stay</span>
        </div>

        <nav>
          <ul>
            <li>Home</li>
            <li>Rooms</li>
            <li>Services</li>
            <li>Gallery</li>
            <li>Contact</li>
          </ul>
        </nav>
      </header>

      <section className="hero">
        <div className="overlay">
          <h1>Luxury Stay Awaits You</h1>
          <p>Experience Comfort, Elegance & Hospitality</p>
          <button>Book Now</button>
        </div>
      </section>

      <section className="booking">
        <input type="date" />
        <input type="date" />

        <select>
          <option>1 Guest</option>
          <option>2 Guests</option>
          <option>3 Guests</option>
        </select>

        <button>Check Availability</button>
      </section>

      <section className="rooms">
        <h2>Popular Rooms</h2>

        <div className="room-grid">
          {rooms.map((room) => (
            <div className="room-card" key={room.id}>
              <img src={room.image} alt={room.name} />

              <div className="room-info">
                <h3>{room.name}</h3>
                <p>{room.price}</p>

                <button>Book Room</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="services">
        <h2>Our Services</h2>

        <div className="service-grid">
          <div className="service">🏊 Swimming Pool</div>
          <div className="service">🍽 Fine Dining</div>
          <div className="service">🚗 Free Parking</div>
          <div className="service">📶 Free WiFi</div>
          <div className="service">🏋 Gym</div>
          <div className="service">🧺 Laundry</div>
        </div>
      </section>

      <section className="reviews">
        <h2>Guest Reviews</h2>

        <div className="review-box">
          <p>
            Amazing experience! The rooms were spotless and the service
            was exceptional.
          </p>
          <h4>- John Smith</h4>
        </div>

        <div className="review-box">
          <p>
            Best hotel stay I've had in years. Highly recommended!
          </p>
          <h4>- Sarah Wilson</h4>
        </div>
      </section>

      <footer className="footer">
        <h3>RoyalStay Hotel</h3>

        <p>Luxury • Comfort • Hospitality</p>

        <p>© 2026 All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default Hotel;

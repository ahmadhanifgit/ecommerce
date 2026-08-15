import "./Hero.css";
import heroBanner from "../../../../assets/images/hero/hero-banner.jpg";
import { Link } from "react-router-dom";
import {
  FaUserCircle,
  FaGift,
  FaClipboardList,
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-menu">
        <ul>
          <li>Automobiles</li>
          <li>Clothes & Wear</li>
          <li>Home Interiors</li>
          <li>Computer & Tech</li>
          <li>Tools & Equipment</li>
          <li>Sports & Outdoor</li>
          <li>Animal & Pets</li>
          <li>Machinery Tools</li>
          <li>More Categories</li>
        </ul>
      </div>

      <div className="hero-banner">
        <img
          src={heroBanner}
          alt="Hero Banner"
        />
      </div>

      <div className="hero-right">
        <div className="user-card">
          <FaUserCircle size={40}/>
          <h4>Hi, User</h4>
          <Link to="/signup" className="hero-button join-btn">
            Join Now
          </Link>
          <Link to="/login" className="hero-button login-btn">
            Log In
          </Link>
        </div>

        <div className="offer-card orange">
          <FaGift/>
          <p>Get US $10 off with a new supplier</p>
        </div>

        <div className="offer-card blue">
          <FaClipboardList/>
          <p>Send quotes with supplier preferences</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;

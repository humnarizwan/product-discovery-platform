
import { ArrowRight, ShoppingCart, Sparkles } from 'lucide-react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">

        <div className="hero-badge">
          <Sparkles size={16} />
          <span>SMARTER WAY TO SHOP</span>
        </div>

        <h1>
          Discover Products
          <span> You Will Love.</span>
        </h1>

        <p>
          Explore our exclusive collection of electronics,
          fashion and accessories. Find your favourites
          at amazing prices.
        </p>

        <a href="#products" className="hero-button">
          Explore Products
          <ArrowRight size={19} />
        </a>

        <div className="hero-features">
          <div>
            <ShoppingCart size={18} />
            <span>Easy Shopping</span>
          </div>

          <div>
            <Sparkles size={18} />
            <span>Quality Products</span>
          </div>
        </div>

      </div>

      <div className="hero-decoration">
        <div className="hero-icon-circle">
          <ShoppingCart size={75} strokeWidth={1.3} />
        </div>

        <div className="floating-icon icon-one">
          <Sparkles size={25} />
        </div>

        <div className="floating-icon icon-two">
          <ShoppingCart size={25} />
        </div>
      </div>
    </section>
  );
}

export default Hero;

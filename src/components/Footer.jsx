import {
  ShoppingBag,
  Heart,
  Mail,
  ArrowUp
} from 'lucide-react';

import './Footer.css';

function Footer() {
  return (
    <footer className="store-footer">

      <div className="footer-container">

        <div className="footer-about">
          <div className="footer-logo">
            <ShoppingBag size={23} />
            <h2>ShopEase<span>.</span></h2>
          </div>

          <p>
            Your everyday shopping destination.
            Discover quality products at amazing prices.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#products">Explore Collection</a>
        </div>

        <div className="footer-contact">
          <h3>Stay Connected</h3>
          <p>
            <Mail size={17} />
            hello@shopease.com
          </p>
          <p>
            Made with <Heart size={15} className="footer-heart" /> for shoppers
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ShopEase. All rights reserved.</p>

        <a href="#home" className="back-to-top">
          Back to Top
          <ArrowUp size={16} />
        </a>
      </div>

    </footer>
  );
}

export default Footer;
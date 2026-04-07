import React from "react";
import { Link } from "react-router-dom";
import { HiChatAlt2 } from "react-icons/hi";
import { FaFacebook, FaInstagram, FaPinterest, FaWhatsapp } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1 - Brand */}
          <div className="footer-col">
            <h4 className="footer-heading">Fashion House</h4>
            <p className="footer-desc">
              Your premium destination for exquisite bridal lehngas. Handcrafted with love, designed for your most special day.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook"><FaFacebook /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="Pinterest"><FaPinterest /></a>
              <a href="https://wa.me/923152850971" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
            </div>
          </div>

          {/* Column 2 - Categories */}
          <div className="footer-col">
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              <li><Link to="/category/ready-made/fabrics">Ready-Made Collection</Link></li>
              <li><Link to="/category/customized/fabrics">Customized Designs</Link></li>
              <li><Link to="/design-from-picture">Design from Picture</Link></li>
            </ul>
          </div>

          {/* Column 3 - Help */}
          <div className="footer-col">
            <h4 className="footer-heading">Help</h4>
            <ul className="footer-links">
              <li><Link to="/my-orders">Track Order</Link></li>
              <li><a href="https://wa.me/923152850971" target="_blank" rel="noreferrer">Contact Us</a></li>
              <li><Link to="/">FAQs</Link></li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div className="footer-col">
            <h4 className="footer-heading">Get in Touch</h4>
            <p className="footer-contact-text">
              Have a question? Reach us on WhatsApp for instant support.
            </p>
            <a
              href="https://wa.me/923152850971"
              target="_blank"
              rel="noreferrer"
              className="footer-whatsapp-btn"
            >
              <FaWhatsapp /> Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            Copyright &copy; {new Date().getFullYear()} Fashion House. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

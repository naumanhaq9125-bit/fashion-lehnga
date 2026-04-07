import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { GiDress, GiSewingMachine, GiPhotoCamera } from "react-icons/gi";
import { HiSparkles, HiShieldCheck, HiChatAlt2, HiArrowRight } from "react-icons/hi";
import "./WelcomePage.css";

const SLIDES = [
  {
    subtitle: "Bridal Collection 2025",
    title: "NEW SEASON",
    cta: "Shop Now",
    link: "/category/ready-made/fabrics",
  },
  {
    subtitle: "Customized Designs",
    title: "YOUR VISION, OUR CRAFT",
    cta: "Explore",
    link: "/category/customized/fabrics",
  },
  {
    subtitle: "Design From Picture",
    title: "BRING YOUR DREAM TO LIFE",
    cta: "Upload Now",
    link: "/design-from-picture",
  },
];

const WelcomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="welcome-page">
      {/* Hero Slider */}
      <section className="hero-slider">
        {SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`hero-slide ${idx === currentSlide ? "active" : ""}`}
          >
            <div className="container hero-slide-content">
              <div className="hero-text">
                <span className="hero-subtitle animate-slideUp">{slide.subtitle}</span>
                <h1 className="hero-title">{slide.title}</h1>
                <Link to={slide.link} className="btn btn-primary btn-lg hero-cta">
                  {slide.cta}
                </Link>
              </div>
            </div>
          </div>
        ))}
        <div className="hero-dots">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              className={`hero-dot ${idx === currentSlide ? "active" : ""}`}
              onClick={() => setCurrentSlide(idx)}
            />
          ))}
        </div>
      </section>

      {/* Category Banners */}
      <section className="category-banners">
        <div className="container">
          <div className="banner-grid">
            <Link to="/category/ready-made/fabrics" className="banner-card">
              <div className="banner-card-img banner-ready-made">
                <GiDress className="banner-icon" />
              </div>
              <div className="banner-card-overlay">
                <div className="banner-card-text">
                  <span className="banner-card-name">Ready-Made</span>
                  <span className="banner-card-info">Bridal Collection</span>
                </div>
                <div className="banner-card-link">
                  Shop Now <HiArrowRight />
                </div>
              </div>
            </Link>

            <Link to="/category/customized/fabrics" className="banner-card">
              <div className="banner-card-img banner-customized">
                <GiSewingMachine className="banner-icon" />
              </div>
              <div className="banner-card-overlay">
                <div className="banner-card-text">
                  <span className="banner-card-name">Customized</span>
                  <span className="banner-card-info">Tailored for You</span>
                </div>
                <div className="banner-card-link">
                  Explore <HiArrowRight />
                </div>
              </div>
            </Link>

            <Link to="/design-from-picture" className="banner-card">
              <div className="banner-card-img banner-upload">
                <GiPhotoCamera className="banner-icon" />
              </div>
              <div className="banner-card-overlay">
                <div className="banner-card-text">
                  <span className="banner-card-name">Upload Design</span>
                  <span className="banner-card-info">From Your Picture</span>
                </div>
                <div className="banner-card-link">
                  Start Now <HiArrowRight />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon"><HiSparkles /></div>
              <h4>Premium Quality</h4>
              <p>Finest fabrics & craftsmanship</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><GiSewingMachine /></div>
              <h4>Custom Tailoring</h4>
              <p>Perfect fit guaranteed</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><HiChatAlt2 /></div>
              <h4>WhatsApp Support</h4>
              <p>Direct communication</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><HiShieldCheck /></div>
              <h4>Trusted Quality</h4>
              <p>100% satisfaction</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WelcomePage;

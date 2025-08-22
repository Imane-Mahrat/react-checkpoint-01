import React, { useState, useEffect } from "react";

// ==================== PRODUCT.JS (JSON Object - Exported) ====================
const product = {
  name: "Vanilla Rose Glow Collection",
  price: 89.99,
  description:
    "A luxurious skincare trio featuring vanilla bean extract and damask rose oil. Perfect for achieving that effortless clean girl glow with hydrating serum, tinted moisturizer, and lip oil.",
  image:
    "https://images.unsplash.com/photo-1573461160327-b450ce3d8e7f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHNraW4lMjBjYXJlfGVufDB8fDB8fHww",
};

// ==================== NAME.JS COMPONENT ====================
const Name = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <h3
      className={`product-name ${isHovered ? "hovered" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {product.name}
    </h3>
  );
};

// ==================== PRICE.JS COMPONENT ====================
const Price = () => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = (e) => {
    e.stopPropagation();
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 300);
  };

  return (
    <div
      className={`product-price ${isClicked ? "clicked" : ""}`}
      onClick={handleClick}
    >
      ${product.price}
      <span className="currency-animation">✨</span>
    </div>
  );
};

// ==================== DESCRIPTION.JS COMPONENT ====================
const Description = () => {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (isTyping && currentIndex < product.description.length) {
      const timer = setTimeout(() => {
        setDisplayText(product.description.substring(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 50);
      return () => clearTimeout(timer);
    } else if (currentIndex >= product.description.length) {
      setIsTyping(false);
    }
  }, [currentIndex, isTyping]);

  return (
    <p className="product-description">
      {displayText}
      {isTyping && <span className="typing-cursor">|</span>}
    </p>
  );
};

// ==================== IMAGE.JS COMPONENT ====================
const Image = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="product-image-container">
      <div
        className={`product-image ${isLoaded ? "loaded" : ""} ${
          isHovered ? "hovered" : ""
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={product.image}
          alt={product.name}
          onLoad={() => setIsLoaded(true)}
        />
        <div className="image-overlay">
          <span className="overlay-text">✨ Click to flip ✨</span>
        </div>
      </div>
    </div>
  );
};

// User's first name variable above the root component (as requested in instructions)
const firstName = "Imane";

// ==================== APP.JS - ROOT COMPONENT ====================
function App() {
  const [cartItems, setCartItems] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    setCartItems(cartItems + 1);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000);
  };

  const flipCard = () => {
    setIsCardFlipped(!isCardFlipped);
  };

  return (
    <>
      {/* ==================== CSS STYLES ==================== */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', sans-serif;
          overflow-x: hidden;
        }

        .app-container {
          min-height: 100vh;
          background: 
            radial-gradient(circle at 20% 30%, rgba(139, 145, 116, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(184, 167, 148, 0.06) 0%, transparent 50%),
            linear-gradient(135deg, #f8f7f4 0%, #f4f2ed 30%, #f0ede6 70%, #ebe8df 100%);
          padding: 2rem;
          position: relative;
        }

        /* Subtle floating elements */
        .app-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            radial-gradient(circle at 30% 40%, rgba(139, 145, 116, 0.03) 3px, transparent 3px),
            radial-gradient(circle at 70% 60%, rgba(184, 167, 148, 0.03) 2px, transparent 2px);
          background-size: 120px 120px, 80px 80px;
          animation: float 30s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(5px, -8px) rotate(120deg); }
          66% { transform: translate(-8px, 5px) rotate(240deg); }
        }

        /* Header Styles - Clean girl aesthetic */
        .header {
          text-align: center;
          margin-bottom: 2rem;
          position: relative;
          z-index: 10;
        }

        .header h1 {
          font-family: 'Libre Baskerville', serif;
          font-size: 3.2rem;
          font-weight: 400;
          background: linear-gradient(135deg, #6B5B47 0%, #8B9174 30%, #A67C52 60%, #B8A794 100%);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 0.5rem;
          letter-spacing: 1px;
          position: relative;
        }

        .header-divider {
          width: 100px;
          height: 2px;
          background: linear-gradient(90deg, transparent, #8B9174, #A67C52, transparent);
          margin: 0 auto 1rem auto;
          border-radius: 1px;
          opacity: 0.6;
        }

        .header-subtitle {
          color: #8B9174;
          font-size: 1.1rem;
          font-weight: 400;
          letter-spacing: 0.5px;
          opacity: 0.8;
        }

        /* Cart Counter - Fixed positioning */
        .cart-counter {
          position: fixed;
          top: 1.5rem;
          right: 1.5rem;
          background: linear-gradient(135deg, #8B9174, #A67C52);
          color: white;
          padding: 0.7rem 1.2rem;
          border-radius: 25px;
          font-weight: 500;
          font-size: 0.9rem;
          box-shadow: 0 4px 15px rgba(139, 145, 116, 0.2);
          z-index: 1000;
          animation: ${cartItems > 0 ? "bounceCart" : "none"} 0.5s ease;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .cart-counter:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(139, 145, 116, 0.25);
        }

        @keyframes bounceCart {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-3px) scale(1.05); }
        }

        /* Profile Section - Properly positioned */
        .profile-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 3rem;
          position: relative;
          z-index: 5;
        }

        .profile-image-container {
          position: relative;
          margin-bottom: 1rem;
        }

        .profile-image {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid rgba(255, 255, 255, 0.9);
          box-shadow: 0 8px 25px rgba(139, 145, 116, 0.15);
          transition: all 0.4s ease;
          position: relative;
          background: white;
        }

        .profile-image::before {
          content: '';
          position: absolute;
          top: -5px;
          left: -5px;
          right: -5px;
          bottom: -5px;
          border-radius: 50%;
          background: linear-gradient(45deg, #8B9174, #A67C52, #B8A794);
          z-index: -1;
          animation: rotate 8s linear infinite;
          opacity: 0.3;
        }

        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .profile-image:hover {
          transform: scale(1.05);
          box-shadow: 0 12px 30px rgba(139, 145, 116, 0.2);
        }

        .profile-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(1.02) saturate(0.9);
          transition: all 0.3s ease;
        }

        .profile-image:hover img {
          filter: brightness(1.08) saturate(1);
        }

        .greeting-text {
          font-size: 1.4rem;
          background: linear-gradient(135deg, #6B5B47, #8B9174);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-family: 'Libre Baskerville', serif;
          font-weight: 400;
          letter-spacing: 0.5px;
          margin-bottom: 0.5rem;
        }

        /* Product Card - Better spacing */
        .product-card {
          max-width: 450px;
          margin: 0 auto 3rem auto;
          perspective: 1200px;
          position: relative;
          cursor: pointer;
          z-index: 1;
        }

        .card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.8s cubic-bezier(0.4, 0.0, 0.2, 1);
          transform: ${isCardFlipped ? "rotateY(180deg)" : "rotateY(0)"};
        }

        .card-front, .card-back {
          position: absolute;
          width: 100%;
          background: rgba(255, 255, 255, 0.95);
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 
            0 20px 50px rgba(139, 145, 116, 0.08),
            0 8px 25px rgba(184, 167, 148, 0.05);
          backdrop-filter: blur(20px);
          backface-visibility: hidden;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .card-back {
          transform: rotateY(180deg);
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 600px;
          background: linear-gradient(135deg, rgba(248, 247, 244, 0.95), rgba(244, 242, 237, 0.95));
        }

        .card-back-content {
          text-align: center;
          padding: 2.5rem;
        }

        .card-back h3 {
          font-family: 'Libre Baskerville', serif;
          color: #6B5B47;
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          font-weight: 400;
        }

        .benefits-list {
          list-style: none;
          padding: 0;
          margin-bottom: 2rem;
        }

        .benefits-list li {
          margin: 0.8rem 0;
          font-size: 1rem;
          color: #8B9174;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          animation: ${
            isCardFlipped ? "slideInBenefit" : "none"
          } 0.5s ease forwards;
        }

        .benefits-list li:nth-child(1) { animation-delay: 0.1s; }
        .benefits-list li:nth-child(2) { animation-delay: 0.2s; }
        .benefits-list li:nth-child(3) { animation-delay: 0.3s; }
        .benefits-list li:nth-child(4) { animation-delay: 0.4s; }

        @keyframes slideInBenefit {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .flip-back-btn {
          background: linear-gradient(135deg, #8B9174, #A67C52);
          color: white;
          border: none;
          padding: 0.8rem 2rem;
          border-radius: 20px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .flip-back-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(139, 145, 116, 0.2);
        }

        /* Product Image */
        .product-image-container {
          position: relative;
          overflow: hidden;
        }

        .product-image {
          width: 100%;
          height: 280px;
          position: relative;
          overflow: hidden;
          opacity: 0;
          transform: scale(0.95);
          transition: all 1s ease;
        }

        .product-image.loaded {
          opacity: 1;
          transform: scale(1);
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(1.05) saturate(0.9);
          transition: all 0.5s ease;
        }

        .product-image.hovered img {
          transform: scale(1.05);
          filter: brightness(1.1) saturate(1);
        }

        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, rgba(139, 145, 116, 0.8), rgba(166, 124, 82, 0.8));
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transform: translateY(100%);
          transition: all 0.4s ease;
        }

        .product-image.hovered .image-overlay {
          opacity: 1;
          transform: translateY(0);
        }

        .overlay-text {
          color: white;
          font-size: 1.2rem;
          font-weight: 500;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
          font-family: 'Inter', sans-serif;
        }

        /* Flip button positioned better */
        .flip-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(255, 255, 255, 0.9);
          border: none;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          cursor: pointer;
          font-size: 1rem;
          z-index: 10;
          transition: all 0.3s ease;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
        }

        .flip-btn:hover {
          transform: scale(1.1) rotate(180deg);
          background: rgba(139, 145, 116, 0.9);
          color: white;
        }

        /* Product Content */
        .product-content {
          padding: 2rem;
        }

        .product-name {
          font-family: 'Libre Baskerville', serif;
          color: #6B5B47;
          font-size: 1.6rem;
          font-weight: 400;
          margin-bottom: 0.8rem;
          letter-spacing: 0.3px;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .product-name.hovered {
          transform: translateX(5px);
          color: #8B9174;
        }

        .product-price {
          font-size: 1.4rem;
          color: #A67C52;
          font-weight: 600;
          margin-bottom: 1.5rem;
          position: relative;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-block;
        }

        .product-price.clicked {
          transform: scale(1.1);
          color: #B8A794;
        }

        .currency-animation {
          position: absolute;
          top: -8px;
          right: -20px;
          opacity: 0;
          transform: translateY(0);
          transition: all 0.3s ease;
        }

        .product-price.clicked .currency-animation {
          opacity: 1;
          transform: translateY(-15px);
        }

        .product-description {
          color: #6B5B47;
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 2rem;
          min-height: 100px;
          opacity: 0.9;
        }

        .typing-cursor {
          animation: blink 1s infinite;
          font-weight: bold;
          color: #8B9174;
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }

        /* Add to Cart Button */
        .add-to-cart-btn {
          width: 100%;
          padding: 16px;
          background: linear-gradient(135deg, #8B9174, #A67C52);
          border: none;
          border-radius: 20px;
          color: white;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 6px 20px rgba(139, 145, 116, 0.2);
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          overflow: hidden;
        }

        .add-to-cart-btn::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          transition: all 0.5s ease;
        }

        .add-to-cart-btn:hover {
          background: linear-gradient(135deg, #A67C52, #B8A794);
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(139, 145, 116, 0.3);
        }

        .add-to-cart-btn:hover::before {
          width: 300px;
          height: 300px;
        }

        .add-to-cart-btn:active {
          transform: translateY(0) scale(0.98);
        }

        /* Tagline - Better positioned */
        .tagline-section {
          text-align: center;
          margin-top: 2rem;
          opacity: 0;
          animation: fadeIn 1.5s ease-out 1s forwards;
        }

        .tagline {
          font-size: 1rem;
          color: #8B9174;
          font-style: italic;
          font-weight: 400;
          letter-spacing: 0.3px;
          opacity: 0.7;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 0.7; transform: translateY(0); }
        }

        /* Confetti - Matcha colors */
        .confetti {
          position: fixed;
          width: 8px;
          height: 8px;
          background: #8B9174;
          animation: confetti-fall 3s linear infinite;
          z-index: 1000;
          border-radius: 2px;
        }

        .confetti:nth-child(odd) {
          background: #A67C52;
          animation-duration: 2.5s;
        }

        .confetti:nth-child(3n) {
          background: #B8A794;
          animation-duration: 3.5s;
        }

        @keyframes confetti-fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .app-container {
            padding: 1rem;
          }
          
          .header h1 {
            font-size: 2.5rem;
          }
          
          .product-content {
            padding: 1.5rem;
          }
          
          .cart-counter {
            top: 1rem;
            right: 1rem;
            padding: 0.6rem 1rem;
            font-size: 0.85rem;
          }
          
          .profile-image {
            width: 80px;
            height: 80px;
          }

          .greeting-text {
            font-size: 1.2rem;
          }
        }
      `}</style>

      <div className="app-container">
        {/* Cart Counter */}
        <div className="cart-counter">
          🛍️ {cartItems} item{cartItems !== 1 ? "s" : ""}
        </div>

        {/* Confetti Effect */}
        {showConfetti &&
          [...Array(40)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}

        {/* Header */}
        <div className="header">
          <h1>Soft Luxe Beauty</h1>
          <div className="header-divider"></div>
          <p className="header-subtitle">Clean Girl Essentials Collection</p>
        </div>

        {/* Profile Section - Properly positioned */}
        <div className="profile-section">
          {firstName && (
            <>
              <p className="greeting-text">Hello, {firstName}! ✨</p>
              <div className="profile-image-container">
                <div className="profile-image">
                  <img
                    src="https://images.unsplash.com/photo-1619895862022-09114b41f16f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    alt="Profile"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Product Card */}
        <div className="product-card" onClick={flipCard}>
          <div className="card-inner">
            {/* Front of card */}
            <div className="card-front">
              <Image />
              <div className="product-content">
                <Name />
                <Price />
                <Description />
                <button className="add-to-cart-btn" onClick={handleAddToCart}>
                  Add to Cart ✨
                </button>
              </div>
            </div>

            {/* Back of card */}
            <div className="card-back">
              <div className="card-back-content">
                <h3>Why Choose Our Products?</h3>
                <ul className="benefits-list">
                  <li>✨ Clean, natural ingredients</li>
                  <li>🌱 Cruelty-free & sustainable</li>
                  <li>💚 Perfect for sensitive skin</li>
                  <li>🤍 Achieve that effortless glow</li>
                </ul>
                <button
                  className="flip-back-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    flipCard();
                  }}
                >
                  Back to Product
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="tagline-section">
          <p className="tagline">"Embrace your natural radiance every day"</p>
        </div>
      </div>
    </>
  );
}

export default App;

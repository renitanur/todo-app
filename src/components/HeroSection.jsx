import '../styles/HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <h2>Freshly Brewed <span>Coffee</span> Delivered to You</h2>
          <p>Your favorite coffee, made with love and delivered hot to your door</p>
          <button className="btn-primary">Order Now</button>
        </div>
      </div>
    </section>
  );
}

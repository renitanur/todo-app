import '../styles/Services.css';

export default function Services() {
  const menuItems = [
    {
      name: "Espresso",
      price: "Rp 25.000",
      description: "Strong and bold shot of pure coffee energy.",
      img: "https://images.unsplash.com/photo-1521401292936-0a2129a30b1c"
    },
    {
      name: "Cappuccino",
      price: "Rp 30.000",
      description: "Smooth espresso with steamed milk and frothy foam.",
      img: "https://images.unsplash.com/photo-1511920170033-f8396924c348"
    },
    {
      name: "Latte",
      price: "Rp 32.000",
      description: "Mild espresso with silky milk, perfect for relaxing.",
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
    }
  ];

  return (
    <section className="services">
      <h2 className="section-title">Our Coffee Menu</h2>
      <div className="services-grid">
        {menuItems.map((item, index) => (
          <div className="service-card" key={index}>
            <img src={item.img} alt={item.name} className="service-img" />
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <span className="price">{item.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

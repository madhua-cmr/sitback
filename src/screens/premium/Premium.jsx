import './premium.css';

const Premium = () => {
  return (
    <div className="premium-page">
      <div className="premium-page__hero">
        <img
          src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&h=600&fit=crop&q=85"
          alt="The Belgian Premium Couch - Coming Soon"
          className="premium-page__hero-image"
        />
        <div className="premium-page__hero-overlay">
          <div className="premium-page__hero-content">
            <h1 className="premium-page__hero-title">The Belgian Premium Couch</h1>
            <p className="premium-page__hero-subtitle">Coming Soon</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;

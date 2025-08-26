import "./HeroSection.css";
import heroBg from "../images/28.jpg";

const HeroSection = () => {
  // Function to scroll to contact section
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact-section");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>
            Professional Fillers <br /> Clinic in Dubai
          </h1>
          <p>
            Experience the Best Fillers Services in Dubai with Our Expert
            Therapists
          </p>
          <div className="hero-buttons">
            <button onClick={scrollToContact} className="btn btn-outline">
              Book
            </button>
            <a
              href="https://wa.me/971566597878"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              Whatsapp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

import { Helmet } from 'react-helmet-async'
import './Homepage.css'

const Homepage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "East End Couriers Ltd",
    "description": "Trusted courier service based in Ilford, East End of London. We provide secure, reliable and affordable deliveries nationwide.",
    "foundingDate": "2023",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Ilford",
      "addressRegion": "London",
      "addressCountry": "GB"
    },
    "areaServed": {
      "@type": "Country",
      "name": "United Kingdom"
    },
    "serviceType": [
      "Same Day Delivery",
      "Next Day Delivery",
      "Business Delivery",
      "Artwork Transport",
      "Home Moves",
      "Student Moves"
    ]
  }

  return (
    <>
      <Helmet>
        <title>East End Couriers Ltd - Trusted Courier Service in Ilford, London</title>
        <meta name="description" content="Welcome to East End Couriers Ltd. Founded in 2023, your trusted courier service based in Ilford, East End of London. Secure, reliable and affordable deliveries nationwide." />
        <meta name="keywords" content="courier service Ilford, same day delivery London, next day delivery, courier East End, artwork transport, student moves, home moves" />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="homepage">
        <section className="hero">
          <div className="hero-background">
            <img 
              src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
              alt="East End Couriers delivery van on London street" 
              className="hero-image"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/2000x800/1e40af/fbbf24?text=East+End+Couriers+Delivery+Van';
              }}
            />
            <div className="hero-overlay"></div>
            <div className="hero-pattern"></div>
          </div>
          <div className="container">
            <div className="hero-content">
              <h1 className="hero-title">Welcome to East End Couriers Ltd</h1>
              <p className="hero-subtitle">
                Founded in 2023, your trusted courier service based in Ilford, East End of London. 
                We provide secure, reliable and affordable deliveries nationwide, from urgent same day 
                to personalised home moves.
              </p>
              <p className="hero-description">
                Known for reliability, professionalism and a personal touch.
              </p>
            </div>
          </div>
        </section>

        <section className="services-overview">
          <div className="container">
            <h2 className="section-title">Our Services</h2>
            <p className="section-description">
              At East End Couriers Ltd we provide fast, reliable and professional delivery solutions 
              for both individuals and businesses. Whether you need urgent same day deliveries, 
              regular business shipments or careful handling of delicate and fragile items, our 
              experienced team is here to ensure your delivery arrives safely and efficiently.
            </p>
            <p className="section-description">
              We pride ourselves on secure handling, flexible scheduling and transparent pricing 
              giving you peace of mind for every delivery no matter the size whether it's a personal 
              parcel or a full flat move. We have a tailored solution to meet your needs.
            </p>
            
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon">
                  <img 
                    src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
                    alt="Same day delivery van service"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/1e40af/fbbf24?text=Same+Day+Delivery';
                    }}
                  />
                </div>
                <h3>Same Day Delivery</h3>
                <p>Urgent deliveries when you need them most</p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <img 
                    src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
                    alt="Next day delivery van service"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/1e40af/fbbf24?text=Next+Day+Delivery';
                    }}
                  />
                </div>
                <h3>Next Day Delivery</h3>
                <p>Fast and reliable next day service</p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <img 
                    src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
                    alt="Business delivery van solutions"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/1e40af/fbbf24?text=Business+Delivery';
                    }}
                  />
                </div>
                <h3>Business Delivery</h3>
                <p>Professional solutions for your business</p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <img 
                    src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
                    alt="One off delivery van service"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/1e40af/fbbf24?text=One+Off+Delivery';
                    }}
                  />
                </div>
                <h3>One Off Delivery</h3>
                <p>Single delivery service for your needs</p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <img 
                    src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
                    alt="Secure document delivery van"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/1e40af/fbbf24?text=Document+Delivery';
                    }}
                  />
                </div>
                <h3>Sealed Documents/Archives</h3>
                <p>Secure handling of important documents</p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <img 
                    src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
                    alt="Pallet delivery van service"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/1e40af/fbbf24?text=Pallet+Delivery';
                    }}
                  />
                </div>
                <h3>Palletised Delivery</h3>
                <p>Efficient pallet transport services</p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <img 
                    src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
                    alt="Artwork transport delivery van"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/1e40af/fbbf24?text=Artwork+Transport';
                    }}
                  />
                </div>
                <h3>Artwork Transport</h3>
                <p>Specialist handling for valuable artwork</p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <img 
                    src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
                    alt="Auction collection delivery van"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/1e40af/fbbf24?text=Auction+Collection';
                    }}
                  />
                </div>
                <h3>Auction Collection</h3>
                <p>Professional auction item collection</p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <img 
                    src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
                    alt="Student moving delivery van"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/1e40af/fbbf24?text=Student+Moves';
                    }}
                  />
                </div>
                <h3>Student Moves</h3>
                <p>Tailored solutions for student relocations</p>
              </div>
              <div className="service-card">
                <div className="service-icon">
                  <img 
                    src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
                    alt="Home moving delivery van"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/1e40af/fbbf24?text=Home+Moves';
                    }}
                  />
                </div>
                <h3>Home Moves</h3>
                <p>Complete home moving services</p>
              </div>
            </div>

            <div className="cta-section">
              <a href="/services" className="cta-button">View All Services</a>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container">
            <h2 className="section-title">Get In Touch</h2>
            <div className="contact-content">
              <div className="contact-image">
                <img 
                  src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
                  alt="East End Couriers delivery van in Ilford, London"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800x600/1e40af/fbbf24?text=East+End+Couriers+Ilford';
                  }}
                />
              </div>
              <div className="contact-info">
                <h3>Contact Details</h3>
                <p><strong>Location:</strong> Ilford, East End of London</p>
                <p><strong>Founded:</strong> 2023</p>
                <p className="contact-note">
                  For quotes, bookings, or inquiries, please contact us directly. 
                  We're here to help with all your delivery needs.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Homepage


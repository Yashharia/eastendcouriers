import { Helmet } from 'react-helmet-async'
import './Services.css'

const Services = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Courier Service",
    "provider": {
      "@type": "LocalBusiness",
      "name": "East End Couriers Ltd"
    },
    "areaServed": {
      "@type": "Country",
      "name": "United Kingdom"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Courier Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Same Day Delivery"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Next Day Delivery"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Artwork Transport"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Home Moves"
          }
        }
      ]
    }
  }

  return (
    <>
      <Helmet>
        <title>Our Services - East End Couriers Ltd | Same Day, Next Day & Specialist Transport</title>
        <meta name="description" content="Comprehensive courier services including same day delivery, next day delivery, artwork transport, home moves, student moves, and business delivery solutions." />
        <meta name="keywords" content="same day delivery, next day delivery, artwork transport, home moves, student moves, business courier, pallet delivery, auction collection" />
        <link rel="canonical" href="https://www.eastendcouriers.co.uk/services" />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="services-page">
        <section className="services-hero">
          <div className="services-hero-background">
            <img 
              src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/2000x800/1e40af/fbbf24?text=Our+Services';
              }} 
              alt="East End Couriers delivery van services" 
              className="services-hero-image"
            />
            <div className="services-hero-overlay"></div>
            <div className="services-hero-pattern"></div>
          </div>
          <div className="container">
            <div className="services-hero-content">
              <h1 className="page-title">Our Services</h1>
              <p className="page-subtitle">
                Fast, reliable and professional delivery solutions for both individuals and businesses
              </p>
            </div>
          </div>
        </section>

        <section className="all-services">
          <div className="container">
            <div className="services-intro">
              <p>
                At East End Couriers Ltd we provide fast, reliable and professional delivery solutions 
                for both individuals and businesses. Whether you need urgent same day deliveries, 
                regular business shipments or careful handling of delicate and fragile items, our 
                experienced team is here to ensure your delivery arrives safely and efficiently.
              </p>
              <p>
                We pride ourselves on secure handling, flexible scheduling and transparent pricing 
                giving you peace of mind for every delivery no matter the size whether it's a personal 
                parcel or a full flat move. We have a tailored solution to meet your needs.
              </p>
            </div>

            <div className="services-list">
              <div className="service-item">
                <h2>Same Day Delivery</h2>
                <p>Urgent deliveries when time is critical. We provide fast and reliable same day delivery services across the UK.</p>
              </div>
              
              <div className="service-item">
                <h2>Next Day Delivery</h2>
                <p>Efficient next day delivery service ensuring your packages arrive on time, every time.</p>
              </div>
              
              <div className="service-item">
                <h2>Business Delivery</h2>
                <p>Professional courier solutions tailored for businesses. Regular shipments, scheduled deliveries, and dedicated account management.</p>
              </div>
              
              <div className="service-item">
                <h2>One Off Delivery</h2>
                <p>Single delivery service for your one-time shipping needs. No contracts, just reliable service when you need it.</p>
              </div>
              
              <div className="service-item">
                <h2>Sealed Documents/Archives</h2>
                <p>Secure handling and transport of confidential documents and archives. We ensure complete confidentiality and safe delivery.</p>
              </div>
              
              <div className="service-item">
                <h2>Palletised Delivery</h2>
                <p>Efficient pallet transport services for larger shipments. Professional handling and delivery of palletised goods.</p>
              </div>
              
              <div className="service-item">
                <h2>Artwork Transport</h2>
                <p>Specialist handling for valuable and delicate artwork. Custom packing and secure transport for paintings, sculptures, and collectibles.</p>
              </div>
              
              <div className="service-item">
                <h2>Auction Collection</h2>
                <p>Professional collection and delivery of auction items. We handle valuable purchases with care and professionalism.</p>
              </div>
              
              <div className="service-item">
                <h2>Student Moves</h2>
                <p>Tailored solutions for student relocations. Making university moves simple and stress-free.</p>
              </div>
              
              <div className="service-item">
                <h2>Home Moves</h2>
                <p>Complete home moving services. From small flat moves to full house relocations, we handle it all with care.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="specialist-services">
          <div className="container">
            <h2 className="section-title">Specialist Services</h2>
            
            <div className="specialist-section">
              <div className="specialist-content-wrapper">
                <div className="specialist-image">
                  <img 
                    src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
                    alt="Student and flat moving delivery van service"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/800x600/1e40af/fbbf24?text=Student+Flat+Moves';
                    }}
                  />
                </div>
                <div className="specialist-content">
                  <h3>Small Flat Moves and Student Moves</h3>
                  <p>
                    Moving home or relocating for university can be stressful but at East End Couriers 
                    we make it simple and easy. We provide tailored solutions for flat, storage and 
                    student moves, ensuring your belongings are carefully packed, transported and 
                    delivered on time. Whether it's a single room, small flat, or student accommodation, 
                    our team handles each item with care giving you a smooth, hassle-free moving experience.
                  </p>
                  <ul className="service-features">
                    <li>Flat moves</li>
                    <li>Student moves</li>
                    <li>Room moves</li>
                    <li>Storage transport</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="specialist-section">
              <div className="specialist-content-wrapper reverse">
                <div className="specialist-image">
                  <img 
                    src="https://images.unsplash.com/photo-1601581875036-9e891da5e0c8" 
                    alt="Artwork transport delivery van specialist service"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/800x600/1e40af/fbbf24?text=Artwork+Transport';
                    }}
                  />
                </div>
                <div className="specialist-content">
                  <h3>Artwork Transport</h3>
                  <p>
                    Transporting valuable or delicate artwork requires specialist handling, and at East 
                    End Couriers we have the experience to do it safely and efficiently. Whether it be 
                    paintings, sculptures or antique collectibles, we provide custom packing for secure 
                    transport. Our team takes extra care with handling, loading and delivery, giving 
                    artists, galleries and collectors peace of mind.
                  </p>
                  <ul className="service-features">
                    <li>Paintings and framed artwork</li>
                    <li>Sculptures and 3D art pieces</li>
                    <li>Antique collectibles</li>
                    <li>Gallery and exhibition transport</li>
                    <li>Custom packing solutions</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-cta">
          <div className="container">
            <h2>Ready to Get Started?</h2>
            <p>Contact us today for a quote or to discuss your delivery needs</p>
            <a href="/#contact" className="cta-button">Contact Us</a>
          </div>
        </section>
      </div>
    </>
  )
}

export default Services


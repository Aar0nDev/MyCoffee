'use client'

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="hero">
        <div>
          <h2>About EON Coffee Shop</h2>
          <p>Discover our story, our passion, and our commitment to exceptional coffee.</p>
        </div>
      </div>

      {/* Story Section */}
      <div className="section">
        <h2 className="section-title">Our Story</h2>
        <p style={{fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '30px'}}>
          EON Coffee Shop was born from a simple dream: to create a space where coffee lovers 
          could gather, relax, and enjoy the perfect cup of coffee. Founded in 2020, we have 
          been dedicated to sourcing the finest coffee beans from around the world and crafting 
          each cup with love and precision.
        </p>
        
        <h3 style={{color: '#ffb84d', marginBottom: '15px'}}>Our Mission</h3>
        <p style={{fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '30px'}}>
          We believe that great coffee brings people together. Our mission is to provide 
          an exceptional coffee experience that creates lasting memories and builds community 
          connections. Every cup we serve is a testament to our commitment to quality, 
          sustainability, and customer satisfaction.
        </p>

        <h3 style={{color: '#ffb84d', marginBottom: '15px'}}>Our Values</h3>
        <div className="features">
          <div className="feature">
            <i className="fas fa-leaf fa-3x text-accent mb-3"></i>
            <h4>Sustainability</h4>
            <p>We source our beans from sustainable farms and use eco-friendly practices in our operations.</p>
          </div>
          <div className="feature">
            <i className="fas fa-heart fa-3x text-accent mb-3"></i>
            <h4>Community</h4>
            <p>We're more than just a coffee shop - we're a gathering place for our local community.</p>
          </div>
          <div className="feature">
            <i className="fas fa-star fa-3x text-accent mb-3"></i>
            <h4>Quality</h4>
            <p>Every cup is crafted with the highest standards and attention to detail.</p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="section">
        <h2 className="section-title">Meet Our Team</h2>
        <div className="features">
          <div className="feature">
            <i className="fas fa-user-tie fa-3x text-accent mb-3"></i>
            <h4>Expert Baristas</h4>
            <p>Our skilled baristas have years of experience and a passion for perfect coffee.</p>
          </div>
          <div className="feature">
            <i className="fas fa-users fa-3x text-accent mb-3"></i>
            <h4>Friendly Staff</h4>
            <p>Our team is dedicated to making your visit memorable and enjoyable.</p>
          </div>
          <div className="feature">
            <i className="fas fa-graduation-cap fa-3x text-accent mb-3"></i>
            <h4>Continuous Learning</h4>
            <p>We stay updated with the latest coffee trends and brewing techniques.</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 EON Coffee Shop | All Rights Reserved</p>
      </footer>
    </div>
  )
}

export default About

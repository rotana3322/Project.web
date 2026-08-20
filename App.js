import React from 'react'

export default function App() {
  return (
    <>
  {/*header section */}
  <header>
    {/* Navbar (اختياري) */}
    <nav className="navbar main-nav fixed-top py-3 navbar-expand-lg">
      <div className="container d-flex justify-content-between align-items-center">
        {/* Logo */}
        <div className="d-flex align-items-center gap-2 brand-logo">
          <i className="fa-solid fa-tooth" />
          <h4 className="fw-bold m-0 Logo">Prime Dental</h4>
        </div>
        {/* Desktop Menu (visible on large screens only) */}
        <ul className="nav d-none d-lg-flex">
          <li className="nav-item">
            <a className="nav-link " href="index.html">
              Home
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link " href="Whyus.html">
              Why Us
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link " href="service.html">
              Services
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link " href="team.html">
              Team
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="Pricing.html">
              Pricing
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="DentalSolutions.html">
              Solutions
            </a>
          </li>
        </ul>
        <a href="#" className="btn px-4 d-none d-lg-block">
          Book Now
        </a>
        {/* Burger Button (Mobile Only) */}
        <button
          className="navbar-toggler d-lg-none"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#mobileMenu"
        >
          <i className="bi bi-list fs-1" />
        </button>
      </div>
    </nav>
    {/* Offcanvas Mobile Menu */}
    <div
      className="offcanvas offcanvas-end"
      id="mobileMenu"
      style={{ backgroundColor: "#8a7aff" }}
    >
      <div className="offcanvas-header">
        <div className="d-flex align-items-center gap-2 brand-logo">
          <i className="fa-solid fa-tooth" />
          <h4 className="fw-bold m-0">Prime Dental</h4>
        </div>
        <button className="btn-close" data-bs-dismiss="offcanvas" />
      </div>
      <div className="offcanvas-body">
        <ul className="navbar-nav gap-2">
          <li>
            <a className="nav-link" href="index.html">
              Home
            </a>
          </li>
          <li>
            <a className="nav-link" href="Whyus.html">
              Why Us
            </a>
          </li>
          <li>
            <a className="nav-link" href="service.html">
              Services
            </a>
          </li>
          <li>
            <a className="nav-link" href="team.html">
              Team
            </a>
          </li>
          <li>
            <a className="nav-link" href="Pricing.html">
              Pricing
            </a>
          </li>
          <li>
            <a className="nav-link" href="DentalSolutions.html">
              Solutions
            </a>
          </li>
        </ul>
        <a className="btn w-100 mt-3">Book Now</a>
      </div>
    </div>
  </header>
  {/* Hero Section */}
  <section className="hero-modern">
    <div className="container">
      <div className="row align-items-center">
        {/* LEFT TEXT */}
        <div className="col-md-6">
          <h1 className="hero-title">Professional &amp; Modern Dental Care</h1>
          <p className="hero-desc">
            High-quality dental treatments, advanced technology, and a caring
            medical team — helping you achieve a healthy, confident smile.
          </p>
          <div className="d-flex gap-3 mt-3">
            <a className="btn hero-btn px-4">View Services</a>
          </div>
          {/* Rating Box */}
          <div className="hero-rating mt-4">
            <span className="rating-value">4.9★</span>
            <span className="rating-text">Patient Satisfaction Rating</span>
          </div>
        </div>
        {/* RIGHT IMAGE */}
        <div className="col-md-6 position-relative">
          {/* Doctor or Smile Image */}
          <img src="img/heroimg.png" className="hero-img" />
        </div>
      </div>
    </div>
  </section>
  {/* Appointment Bar Section */}
  <section className="container appointment-bar">
    <div className="row g-4 align-items-end">
      <div className="col-md-2">
        <label className="form-label fw-semibold">Name</label>
        <input
          type="text"
          className="form-control form-field"
          placeholder="Your Name"
        />
      </div>
      <div className="col-md-2">
        <label className="form-label fw-semibold">Email</label>
        <input
          type="email"
          className="form-control form-field"
          placeholder="Your Email"
        />
      </div>
      <div className="col-md-2">
        <label className="form-label fw-semibold">Service</label>
        <select className="form-select form-field">
          <option>Select Service</option>
          <option>Dental Cleaning</option>
          <option>Dental Implants</option>
          <option>Orthodontics</option>
          <option>Cosmetic Dentistry</option>
        </select>
      </div>
      <div className="col-md-2">
        <label className="form-label fw-semibold">Date</label>
        <input type="date" className="form-control form-field" />
      </div>
      <div className="col-md-3 d-flex align-items-end">
        <button className="btn make-btn w-100">Make Appointment</button>
      </div>
    </div>
  </section>
  {/* Features Section */}
  <section className="container py-5 features-grid" data-aos="fade-up">
    <div className="row g-4">
      <div
        className="col-md-4 feature-col"
        data-aos="fade-up"
        data-aos-delay={200}
      >
        <div className="feature-item">
          <i className="bi bi-stars feature-icon" />
          <h5>Advanced Dental Cleaning</h5>
          <p>Comfortable &amp; safe ultrasonic cleaning treatment.</p>
        </div>
      </div>
      <div
        className="col-md-4 feature-col"
        data-aos="fade-up"
        data-aos-delay={300}
      >
        <div className="feature-item">
          <i className="bi bi-person-lines-fill feature-icon" />
          <h5>Free Consultation Visit</h5>
          <p>Initial check-up &amp; treatment planning included.</p>
        </div>
      </div>
      <div
        className="col-md-4 feature-col "
        data-aos="fade-up"
        data-aos-delay={400}
      >
        <div className="feature-item">
          <i className="bi bi-search-heart feature-icon" />
          <h5>Preventive Check-Up</h5>
          <p>Diagnostic exam + oral hygiene guidance.</p>
        </div>
      </div>
    </div>
  </section>
  {/* Testimonial Section */}
  <section className="container my-5" data-aos="fade-right">
    <div className="row align-items-center testimonial-box">
      {/* الصورة */}
      <div className="col-md-6">
        <img
          src="img/testimonialimg.jpg"
          className="testimonial-img"
          data-aos="fade-left"
        />
      </div>
      {/* محتوى الريفيو */}
      <div className="col-md-6 testimonial-content">
        <span className="tag">Testimonial</span>
        <h3 className="fw-bold mb-2">What Customer Says</h3>
        <div className="quote-icon">❝</div>
        <p className="testimonial-text">
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua."
        </p>
        <div className="review-person">
          <img src="img/pro.jpg" className="review-avatar" />
          <div>
            <h6 className="m-0 fw-bold">Farah abuassi</h6>
            <small className="text-muted">Entrepreneur</small>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* blog section*/}
  <section className="container my-5" data-aos="fade-up">
    <div className="text-center mb-4">
      <span className="blog-tag">Our Blog</span>
      <h2 className="fw-bold">Latest Blog &amp; Articles</h2>
      <p className="text-muted">
        We share knowledge &amp; helpful dental care tips for our patients.
      </p>
    </div>
    <div className="row g-4">
      {/* Blog Item */}
      <div className="col-md-6">
        <div className="blog-card d-flex">
          <img src="img/blog1.jpg" className="blog-img" />
          <div className="blog-content">
            <h5 className="fw-bold">
              5 Reasons Your Children Need Regular Dental CheckUps
            </h5>
            <small className="text-muted">March 28, 2024</small>
            <p>
              Regular check-ups help prevent cavities and improve long-term
              dental health.
            </p>
            <a href="#" className="read-link">
              Read More →
            </a>
          </div>
        </div>
      </div>
      {/* Blog Item */}
      <div className="col-md-6">
        <div className="blog-card d-flex">
          <img src="img/blog2.jpg" className="blog-img" />
          <div className="blog-content">
            <h5 className="fw-bold">
              Everything You Need To Know About a Dead Tooth
            </h5>
            <small className="text-muted">March 28, 2024</small>
            <p>
              Learn the symptoms and treatment options for nerve-damaged teeth.
            </p>
            <a href="#" className="read-link">
              Read More →
            </a>
          </div>
        </div>
      </div>
      {/* Blog Item */}
      <div className="col-md-6">
        <div className="blog-card d-flex">
          <img src="img/blog3.jpg" className="blog-img" />
          <div className="blog-content">
            <h5 className="fw-bold">
              Everything You Want To Know About Cosmetic Dentistry
            </h5>
            <small className="text-muted">March 28, 2024</small>
            <p>Veneers, whitening and smile design — discover how they work.</p>
            <a href="#" className="read-link">
              Read More →
            </a>
          </div>
        </div>
      </div>
      {/* Blog Item */}
      <div className="col-md-6">
        <div className="blog-card d-flex">
          <img src="img/blog4.jpg" className="blog-img" />
          <div className="blog-content">
            <h5 className="fw-bold">
              What You Need to Know About Wisdom Teeth
            </h5>
            <small className="text-muted">March 27, 2024</small>
            <p>When extraction is necessary and how to reduce recovery time.</p>
            <a href="#" className="read-link">
              Read More →
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Stats Section */}
  <section className="stats-section py-5">
    <div className="container stats-box">
      <div className="row text-center">
        {/* Happy Patients */}
        <div className="col-md-3">
          <i className="bi bi-people stats-icon" />
          <h3 className="counter" data-target={1452}>
            0
          </h3>
          <p className="stats-label">Happy Patients</p>
        </div>
        {/* Online Appointments */}
        <div className="col-md-3">
          <i className="bi bi-file-earmark-text stats-icon" />
          <h3 className="counter" data-target={342}>
            0
          </h3>
          <p className="stats-label">Online Appointments</p>
        </div>
        {/* Years of Experience */}
        <div className="col-md-3">
          <i className="bi bi-award stats-icon" />
          <h3 className="counter" data-target={15}>
            0
          </h3>
          <p className="stats-label">Years of Experience</p>
        </div>
        {/* Doctors & Staff */}
        <div className="col-md-3">
          <i className="bi bi-person-badge stats-icon" />
          <h3 className="counter" data-target={20}>
            0
          </h3>
          <p className="stats-label">Doctors &amp; Staff</p>
        </div>
      </div>
    </div>
  </section>
  {/*FAQ Section*/}
  <section className="container my-5">
    <div className="text-center mb-4">
      <span className="faq-tag">FAQ</span>
      <h2 className="fw-bold">Frequently Asked Questions</h2>
      <p className="text-muted">
        Common questions our patients ask about dental care &amp; treatments.
      </p>
    </div>
    <div className="accordion" id="faqAccordion">
      {/* Question 1 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button"
            data-bs-toggle="collapse"
            data-bs-target="#q1"
          >
            Is teeth whitening safe?
          </button>
        </h2>
        <div
          id="q1"
          className="accordion-collapse collapse show"
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            Yes — when performed by a dentist, whitening is safe and does not
            damage tooth enamel.
          </div>
        </div>
      </div>
      {/* Question 2 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            data-bs-toggle="collapse"
            data-bs-target="#q2"
          >
            How often should I visit the dentist?
          </button>
        </h2>
        <div
          id="q2"
          className="accordion-collapse collapse"
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            We recommend a check-up every 6 months for cleaning and preventive
            care.
          </div>
        </div>
      </div>
      {/* Question 3 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            data-bs-toggle="collapse"
            data-bs-target="#q3"
          >
            Do dental implants hurt?
          </button>
        </h2>
        <div
          id="q3"
          className="accordion-collapse collapse"
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            The procedure is done under local anesthesia, so patients usually
            feel minimal discomfort.
          </div>
        </div>
      </div>
      {/* Question 4 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            data-bs-toggle="collapse"
            data-bs-target="#q4"
          >
            How long does braces treatment take?
          </button>
        </h2>
        <div
          id="q4"
          className="accordion-collapse collapse"
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            On average between 12–24 months depending on alignment and case
            complexity.
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Call to Action Section */}
  <section className="cta-section container my-5">
    <div className="cta-box">
      <div>
        <h3 className="fw-bold">Ready to Book Your Dental Appointment?</h3>
        <p className="text-light">
          Schedule your visit today — our team is happy to assist you anytime.
        </p>
      </div>
      <a href="#" className="btn cta-btn">
        Book Appointment
      </a>
    </div>
  </section>
  {/* Footer Section */}
  <footer className="footer-section py-5 mt-5">
    <div className="container">
      <div className="row g-4">
        {/* Newsletter */}
        <div className="col-lg-4">
          <h6 className="fw-bold">Subscribe to our Newsletter</h6>
          <p className="text-muted small">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla.
          </p>
          <form className="newsletter-box d-flex">
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
            />
            <button className="btn btn-primary ms-2 px-4">Subscribe</button>
          </form>
        </div>
        {/* Menu */}
        <div className="col-lg-2">
          <h6 className="fw-bold mb-3">Menu</h6>
          <ul className="footer-links">
            <li>
              <a href="index.html">Home</a>
            </li>
            <li>
              <a href="Whyus.html">Why Us ?</a>
            </li>
            <li>
              <a href="service.html">Services</a>
            </li>
            <li>
              <a href="team.html">Team</a>
            </li>
            <li>
              <a href="Pricing.html">Pricing</a>
            </li>
            <li>
              <a href="DentalSolutions.html">Dental Solutions</a>
            </li>
          </ul>
        </div>
        {/* Utility Pages */}
        <div className="col-lg-3">
          <h6 className="fw-bold mb-3">Utility Pages</h6>
          <ul className="footer-links">
            <li>
              <a href="#">Styleguide</a>
            </li>
            <li>
              <a href="#">Password Protected</a>
            </li>
            <li>
              <a href="#">404 Not Found</a>
            </li>
            <li>
              <a href="#">Start Here</a>
            </li>
            <li>
              <a href="#">Licenses</a>
            </li>
            <li>
              <a href="#">Changelog</a>
            </li>
          </ul>
        </div>
        {/* Contact */}
        <div className="col-lg-3">
          <h6 className="fw-bold mb-3">Contact</h6>
          <ul className="footer-contact">
            <li>
              <i className="bi bi-envelope" />
              contact@dentist.com
            </li>
            <li>
              <i className="bi bi-telephone" />
              +970 598 536 488
            </li>
            <li>
              <i className="bi bi-geo-alt" />
              Al-Remal — Khaled Bin Al-Waleed
              <br />
              Gaza, palestine
            </li>
          </ul>
        </div>
      </div>
      <hr className="my-4" />
      {/* Bottom Bar */}
      <div className="d-flex justify-content-between align-items-center flex-wrap">
        <div className="d-flex align-items-center gap-2 logo">
          <i className="fa-solid fa-tooth" />
          <strong> Prime Dental</strong>
        </div>
        <small className="text-muted">
          Copyright © Prime Dental — Designed by BRIX Templates — Powered by
          Webflow
          <br />
          <p className="text-center">
            {" "}
            Developed by{" "}
            <a target="_blank" href="https://github.com/farahabuassi17">
              Farah Abuassi
            </a>{" "}
            • Distributed by{" "}
            <a target="_blank" href="https://themewagon.com">
              ThemeWagon
            </a>
          </p>
        </small>
        <div className="social-icons d-flex gap-2">
          <i className="bi bi-facebook" />
          <i className="bi bi-twitter" />
          <i className="bi bi-instagram" />
          <i className="bi bi-youtube" />
          <i className="bi bi-linkedin" />
        </div>
      </div>
    </div>
  </footer>
</>

  )
}
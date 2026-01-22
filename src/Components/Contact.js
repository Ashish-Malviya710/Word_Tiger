import React from 'react'

function Contact() {
  return (
    <div>
  <main className="container3">
    <section className="contact-hero">
      <h1>Get in touch</h1>
      <p>We love to hear from you. Fill out the form and we’ll get back to you soon.</p>
    </section>

    <section className="contact-grid">
      <div className="contact-info card">
        <h2>Contact information</h2>
        <ul className="info-list">
          <li>
            <span className="info-label">Email:</span>
            <a href="">AshishMalvi300@gmai.com</a>
          </li>
          <li>
             <span className="info-label">Phone:</span>
            <a href="tel:+911234567890">+91 744XXXXXXX</a>
          </li>
          <li>
            <span className="info-label">Address:</span>
            <address classNameName='add'>
              123 MI Road,<br />
              Jaipur, Rajasthan 302001
            </address>
          </li>
        </ul>
        <div className="socials">
          <a href="https://www.facebook.com/" aria-label="Facebook">Facebook</a>
          <a href="https://x.com/" aria-label="Twitter">Twitter</a>
          <a href="https://www.instagram.com/" aria-label="Instagram">Instagram</a>
        </div>
      </div>

      <div className="contact-form card">
        <h2>Send us a message</h2>
        <form action="#" method="post" novalidate>
          <div className="form-field">
            <label for="name">Full name</label>
            <input type="text" id="name" name="name" placeholder="e.g., Priya Sharma" required />
          </div>

          <div className="form-field">
            <label for="email">Email address</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" required />
          </div>
           <div className="form-field">
            <label for="phone">Phone (optional)</label>
            <input type="tel" id="phone" name="phone" placeholder="+91 XXXXX XXXXX" />
          </div>

          <div className="form-field">
            <label for="subject">Subject</label>
            <input type="text" id="subject" name="subject" placeholder="How can we help?" required />
          </div>

          <div className="form-field">
            <label for="message">Message</label>
            <textarea id="message" name="message" rows="6" placeholder="Tell us more..." required></textarea>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn">Send message</button>
            <p className="form-note">By submitting, you agree to our terms and privacy policy.</p>
          </div>
        </form>
      </div>
    </section>
  </main>

  <footer className="site-footer">
    <div className="container2">
      <p>© <span id="year"></span> YourBrand. All rights reserved.</p>
    </div>
  </footer>
    </div>
  )
}

export default Contact

'use client'

const WA = "https://wa.me/254745940402?text=Hello%20Sky%20Wild%20Safaris!%20I%27d%20like%20to%20plan%20a%20luxury%20safari."

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    const d = e.target
    const msg = `Hello Sky Wild Safaris!%0AName: ${d.fname.value} ${d.lname.value}%0AEmail: ${d.email.value}%0APhone: ${d.phone.value}%0ATravellers: ${d.travellers.value}%0AMessage: ${d.message.value}`
    window.open(`https://wa.me/254745940402?text=${msg}`, '_blank')
  }

  return (
    <section className="contact" id="contact">
      <div className="cont-inner">
        <div className="cont-details">
          <div className="section-eyebrow"><span>Get In Touch</span></div>
          <h2 className="section-title">Let's Plan<br/>Your Safari</h2>
          <p>
            Ready to explore the wild? Our team is here to craft your perfect East African
            journey. Reach out and we'll be in touch within 24 hours.
          </p>
          <div className="cd">
            <div className="cd-icon">📞</div>
            <div className="cd-text">
              <strong>Phone</strong>
              <a href="tel:+254745940402">+254 745 940 402</a>
            </div>
          </div>
          <div className="cd">
            <div className="cd-icon">✉️</div>
            <div className="cd-text">
              <strong>Email</strong>
              <a href="mailto:skywildsafaris@gmail.com">skywildsafaris@gmail.com</a>
            </div>
          </div>
          <div className="cd">
            <div className="cd-icon">📍</div>
            <div className="cd-text">
              <strong>Office</strong>
              <a href="https://maps.google.com/?q=Buruburu+Nairobi+Kenya" target="_blank" rel="noreferrer">
                Buruburu, Mumias South, Nairobi
              </a>
            </div>
          </div>
          <div className="cd">
            <div className="cd-icon">💬</div>
            <div className="cd-text">
              <strong>WhatsApp</strong>
              <a href={WA} target="_blank" rel="noreferrer">Message us directly</a>
            </div>
          </div>
        </div>

        <div className="cont-form">
          <h3>Send a Message</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="fg"><label>First Name</label><input name="fname" type="text" placeholder="e.g. John" required /></div>
              <div className="fg"><label>Last Name</label><input name="lname" type="text" placeholder="e.g. Doe" required /></div>
            </div>
            <div className="fg"><label>Email Address</label><input name="email" type="email" placeholder="john@example.com" required /></div>
            <div className="fg"><label>Phone Number</label><input name="phone" type="tel" placeholder="+254 700 000 000" /></div>
            <div className="fg"><label>Number of Travellers</label><input name="travellers" type="number" placeholder="1" min="1" /></div>
            <div className="fg">
              <label>Your Message</label>
              <textarea name="message" placeholder="Tell us about your dream safari..." />
            </div>
            <button type="submit" className="form-submit">Send via WhatsApp</button>
          </form>
        </div>
      </div>
    </section>
  )
}

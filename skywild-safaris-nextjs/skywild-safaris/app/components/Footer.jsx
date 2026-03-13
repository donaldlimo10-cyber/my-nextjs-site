import images from '../data/images'

const WA = "https://wa.me/254745940402?text=Hello%20Sky%20Wild%20Safaris!%20I%27d%20like%20to%20plan%20a%20luxury%20safari."

export default function Footer() {
  return (
    <footer>
      <div className="foot-top">
        <div className="foot-brand">
          <img src={images.logo} alt="Sky Wild Safaris" />
          <p>
            Luxury safari experiences across Kenya, Tanzania and Uganda.
            Expertly crafted journeys through Africa's greatest wilderness areas.
          </p>
          <div className="foot-soc">
            <a href="https://www.facebook.com/share/1D9KbzwbUa/" target="_blank" rel="noreferrer">fb</a>
            <a href="https://www.instagram.com/skywildsafaris?igsh=NWp5eXMyY21pZ2pi" target="_blank" rel="noreferrer">ig</a>
            <a href={WA} target="_blank" rel="noreferrer">wa</a>
          </div>
        </div>

        <div className="foot-col">
          <h4>Navigate</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#destinations">Destinations</a></li>
            <li><a href="#packages">Packages</a></li>
            <li><a href="#gallery">Gallery</a></li>
          </ul>
        </div>

        <div className="foot-col">
          <h4>Destinations</h4>
          <ul>
            <li><a href="#destinations">Kenya</a></li>
            <li><a href="#destinations">Tanzania</a></li>
            <li><a href="#destinations">Uganda</a></li>
          </ul>
        </div>

        <div className="foot-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:+254745940402">+254 745 940 402</a></li>
            <li><a href="mailto:skywildsafaris@gmail.com">skywildsafaris@gmail.com</a></li>
            <li>
              <a href="https://maps.google.com/?q=Buruburu+Nairobi+Kenya" target="_blank" rel="noreferrer">
                Buruburu, Mumias South, Nairobi
              </a>
            </li>
            <li><a href={WA} target="_blank" rel="noreferrer">WhatsApp Us</a></li>
          </ul>
        </div>
      </div>

      <div className="foot-bot">
        <p>© 2025 Sky Wild Safaris Limited. All rights reserved.</p>
        <p style={{ fontSize: '.75rem', color: 'rgba(8,8,8,.5)' }}>Explore The Wild With Us</p>
      </div>
    </footer>
  )
}

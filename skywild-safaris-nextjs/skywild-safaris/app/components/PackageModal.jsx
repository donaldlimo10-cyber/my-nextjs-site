'use client'
import { useState } from 'react'
import images from '../data/images'

const WA = 'https://wa.me/254745940402?text=Hello%20Sky%20Wild%20Safaris!%20I%27d%20like%20to%20enquire%20about%20'

export default function PackageModal({ pkg, onClose }) {
  const [openDay, setOpenDay] = useState(null)
  if (!pkg) return null

  const toggle = (i) => setOpenDay(openDay === i ? null : i)
  const waLink = WA + encodeURIComponent(pkg.title)

  return (
    <div className="pkmodal open">
      <div
        className="pkm-hero"
        style={{ backgroundImage: `url('${images[pkg.imgKey]}')` }}
      >
        <button className="pkm-back" onClick={onClose}>← Back to Safaris</button>
      </div>

      <div className="pkm-body">
        <div className="pkm-left">
          <h1>{pkg.title}</h1>
          <span className="pkm-days">{pkg.duration}</span>
          <div className="pkm-highlights">
            {pkg.highlights.map((h, i) => (
              <span key={i} className="pkm-hl">{h}</span>
            ))}
          </div>
          <p className="pkm-desc">{pkg.fullDesc}</p>

          <div className="pkm-itin-title">Itinerary</div>
          {pkg.itinerary.map((d, i) => (
            <div key={i} className={`pkm-day${openDay === i ? ' open' : ''}`}>
              <div className="pkm-dhdr" onClick={() => toggle(i)}>
                <span className="pkm-dtag">{d.day}</span>
                <span className="pkm-dtitle">{d.title}</span>
                <span className="pkm-darrow">▼</span>
              </div>
              <div className="pkm-dbody">{d.body}</div>
            </div>
          ))}
        </div>

        <div>
          <div className="pkm-form">
            <h3>Request Quotation</h3>
            <div className="pkm-fg">
              <label>Safari Package</label>
              <select><option>{pkg.title}</option></select>
            </div>
            <div className="pkm-frow">
              <div className="pkm-fg"><label>First Name</label><input type="text" placeholder="John" /></div>
              <div className="pkm-fg"><label>Last Name</label><input type="text" placeholder="Doe" /></div>
            </div>
            <div className="pkm-fg"><label>Email</label><input type="email" placeholder="john@example.com" /></div>
            <div className="pkm-fg"><label>Phone</label><input type="tel" placeholder="+254 700 000 000" /></div>
            <div className="pkm-fg"><label>Travellers</label><input type="number" placeholder="1" min="1" /></div>
            <div className="pkm-fg"><label>Notes</label><textarea placeholder="Any special requests..." /></div>
            <a href={waLink} target="_blank" rel="noreferrer" className="pkm-submit">
              Request Quote via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

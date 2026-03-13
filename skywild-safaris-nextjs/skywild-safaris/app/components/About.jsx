import images from '../data/images'

const feats = [
  { icon: '🦁', title: 'Expert Guides',    desc: 'Seasoned professionals with deep knowledge of Africa\'s ecosystems and wildlife behaviour.' },
  { icon: '🏕️', title: 'Luxury Camps',     desc: 'Handpicked lodges and tented camps that blend comfort with authentic wilderness immersion.' },
  { icon: '🗺️', title: 'Custom Itineraries', desc: 'Every journey is tailored to your interests, travel dates and preferred level of adventure.' },
  { icon: '✈️', title: 'Full Support',      desc: 'From first enquiry to final departure — seamless logistics, 24/7 support throughout.' },
]

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-inner">
        <div className="about-img">
          <img src={images.about} alt="Lioness and cub in the wild" />
        </div>
        <div className="about-text">
          <div className="section-eyebrow"><span>Our Story</span></div>
          <h2 className="section-title">Africa's Finest<br/>Safari Experience</h2>
          <p className="section-sub">
            Sky Wild Safaris Limited is a Nairobi-based luxury safari company dedicated
            to curating extraordinary wildlife journeys across East Africa. We combine
            insider knowledge, personal service and a genuine love of the wild to create
            memories that last a lifetime.
          </p>
          <div className="about-feats">
            {feats.map((f, i) => (
              <div key={i} className="feat">
                <div className="feat-icon">{f.icon}</div>
                <div className="feat-title">{f.title}</div>
                <div className="feat-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

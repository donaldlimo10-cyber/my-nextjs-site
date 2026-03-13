import images from '../data/images'

const scards = [
  { img: images.lodge,      tag: 'Exclusive',  title: 'Private Safaris',       desc: 'Fully customised private vehicle, dedicated guide and personalised itinerary built around you.' },
  { img: images.kenya,      tag: 'Social',     title: 'Group Adventures',      desc: 'Shared game drives with fellow adventurers — the same wild Africa at remarkable value.' },
  { img: images.wildebeest, tag: 'Seasonal',   title: 'Migration Safaris',     desc: 'Witness the Great Migration — millions of wildebeest crossing the Mara River in dramatic fashion.' },
]

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="serv-inner">
        <div className="section-eyebrow"><span>What We Offer</span></div>
        <h2 className="section-title">Safari Experiences</h2>
        <div className="serv-hero-img">
          <img src={images.servHero} alt="Hot air balloon over safari camp" />
          <div className="serv-hero-content">
            <h2>Above the Savannah</h2>
            <p>Rise at dawn for a hot air balloon safari over the Masai Mara — the ultimate perspective on Africa's greatest wildlife spectacle.</p>
          </div>
        </div>
        <div className="serv-grid">
          {scards.map((s, i) => (
            <div key={i} className="scard">
              <img src={s.img} alt={s.title} />
              <div className="scard-body">
                <div className="scard-tag">{s.tag}</div>
                <h3 className="scard-title">{s.title}</h3>
                <p className="scard-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

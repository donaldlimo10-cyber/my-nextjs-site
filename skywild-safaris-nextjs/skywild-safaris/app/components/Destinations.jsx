import images from '../data/images'

const dests = [
  { img: images.kenya,    region: 'East Africa', title: 'Kenya',    sub: 'Masai Mara · Amboseli · Samburu' },
  { img: images.tanzania, region: 'East Africa', title: 'Tanzania',  sub: 'Serengeti · Ngorongoro · Tarangire' },
  { img: images.uganda,   region: 'East Africa', title: 'Uganda',    sub: 'Bwindi · Queen Elizabeth · Murchison' },
]

export default function Destinations() {
  return (
    <section className="destinations" id="destinations">
      <div className="dest-inner">
        <div className="dest-header">
          <div>
            <div className="section-eyebrow"><span>Where We Go</span></div>
            <h2 className="section-title">Our Destinations</h2>
          </div>
          <p className="section-sub" style={{ maxWidth: 360 }}>
            Three extraordinary countries. Endless wildlife. One unforgettable continent.
          </p>
        </div>
        <div className="dest-grid">
          {dests.map((d, i) => (
            <div key={i} className="dest-card">
              <img src={d.img} alt={d.title} />
              <div className="dest-card-body">
                <div className="dest-region">{d.region}</div>
                <h3 className="dest-title">{d.title}</h3>
                <p className="dest-sub">{d.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

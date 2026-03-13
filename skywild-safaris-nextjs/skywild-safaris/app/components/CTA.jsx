const WA = "https://wa.me/254745940402?text=Hello%20Sky%20Wild%20Safaris!%20I%27d%20like%20to%20plan%20a%20luxury%20safari."

export default function CTA() {
  return (
    <section className="cta" id="cta">
      <div className="cta-inner">
        <div className="section-eyebrow" style={{ justifyContent: 'center' }}>
          <span>Start Planning</span>
        </div>
        <h2>Your Safari Awaits</h2>
        <p>
          The wilderness is calling. Let our experts craft your perfect East African
          journey — from the Masai Mara to the Serengeti and beyond.
        </p>
        <div className="cta-btns">
          <a href="#contact" className="btn-gold">Plan My Safari</a>
          <a href={WA} target="_blank" rel="noreferrer" className="btn-ghost">WhatsApp Us</a>
        </div>
      </div>
    </section>
  )
}

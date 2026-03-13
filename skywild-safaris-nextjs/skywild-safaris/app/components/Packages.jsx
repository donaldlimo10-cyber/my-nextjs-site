'use client'
import { useState } from 'react'
import images from '../data/images'
import { packages } from '../data/packages'
import PackageModal from './PackageModal'

export default function Packages() {
  const [active, setActive] = useState(null)

  return (
    <>
      <section className="packages" id="packages">
        <div className="pkg-inner">
          <div className="pkg-header">
            <div>
              <div className="section-eyebrow"><span>Our Safaris</span></div>
              <h2 className="section-title">Curated Journeys</h2>
            </div>
            <p className="section-sub" style={{ maxWidth: 340 }}>
              Eight expertly crafted safari packages — each one a chapter of Africa's greatest story.
            </p>
          </div>
          <div className="pkg-grid">
            {packages.map((pkg) => (
              <div key={pkg.id} className="pkg-card">
                <img className="pkg-img" src={images[pkg.imgKey]} alt={pkg.title} />
                <div className="pkg-body">
                  <div className="pkg-days">{pkg.days}</div>
                  <h3 className="pkg-title">{pkg.title}</h3>
                  <p className="pkg-desc">{pkg.desc}</p>
                  <button className="pkg-btn" onClick={() => setActive(pkg)}>
                    Read More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {active && (
        <PackageModal
          pkg={active}
          onClose={() => {
            setActive(null)
            document.body.style.overflow = ''
          }}
        />
      )}
    </>
  )
}

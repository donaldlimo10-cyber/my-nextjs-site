'use client'
import { useState } from 'react'
import images from '../data/images'
import { galleryItems } from '../data/packages'

export default function Gallery() {
  const [cat, setCat] = useState('all')
  const [lb, setLb] = useState(null) // { idx, items }

  const tabs = ['all', 'kenya', 'tanzania', 'uganda']
  const visible = cat === 'all' ? galleryItems : galleryItems.filter(g => g.category === cat)

  const openLb = (idx) => {
    setLb({ idx, items: visible })
    document.body.style.overflow = 'hidden'
  }
  const closeLb = () => {
    setLb(null)
    document.body.style.overflow = ''
  }
  const nav = (dir) => setLb(l => ({ ...l, idx: (l.idx + dir + l.items.length) % l.items.length }))

  return (
    <>
      <section className="gallery" id="gallery">
        <div className="gal-inner">
          <div className="section-eyebrow"><span>Photo Gallery</span></div>
          <h2 className="section-title">Through the Lens</h2>

          <div className="tab-row">
            {tabs.map(t => (
              <button
                key={t}
                className={`tab${cat === t ? ' active' : ''}`}
                onClick={() => setCat(t)}
              >
                {t === 'all' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          <div className="gal-grid">
            {visible.map((item, i) => (
              <div
                key={item.key}
                className={`gitem${item.wide ? ' wide' : ''}`}
                onClick={() => openLb(i)}
              >
                <img src={images[item.key]} alt={item.label} />
                <div className="gitem-overlay">
                  <span>View</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lb && (
        <div className="lightbox open" onClick={closeLb}>
          <div className="lb-count">{lb.idx + 1} / {lb.items.length}</div>
          <button className="lb-close" onClick={closeLb}>✕ Close</button>
          <button className="lb-nav lb-prev" onClick={e => { e.stopPropagation(); nav(-1) }}>‹</button>
          <img
            className="lb-img"
            src={images[lb.items[lb.idx].key]}
            alt={lb.items[lb.idx].label}
            onClick={e => e.stopPropagation()}
          />
          <button className="lb-nav lb-next" onClick={e => { e.stopPropagation(); nav(1) }}>›</button>
          <div className="lb-cap">{lb.items[lb.idx].label}</div>
        </div>
      )}
    </>
  )
}

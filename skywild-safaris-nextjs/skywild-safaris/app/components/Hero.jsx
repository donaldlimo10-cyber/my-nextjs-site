'use client'
import { useState, useEffect } from 'react'
import images from '../data/images'

const slides = [
  { img: images.hero1, eyebrow: 'Kenya · East Africa', title: <>The Wild Awaits<br/><em>Your Journey</em></> },
  { img: images.hero2, eyebrow: 'Tanzania · Serengeti', title: <>Into The Heart<br/><em>Of Africa</em></> },
  { img: images.hero3, eyebrow: 'Amboseli · Kilimanjaro', title: <>Elephants Beneath<br/><em>The Mountain</em></> },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="hero" id="home">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`hero-slide${i === current ? ' active' : ''}`}
          style={{ backgroundImage: `url('${s.img}')` }}
        />
      ))}

      <div className="hero-content">
        <div className="hero-eyebrow">
          <span>{slides[current].eyebrow}</span>
        </div>
        <h1 className="hero-title">{slides[current].title}</h1>
        <p className="hero-sub">
          Luxury safaris crafted for the discerning traveller. <br />
          Experience Africa the way it was meant to be.
        </p>
        <div className="hero-btns">
          <a href="#packages" className="btn-gold">Our Packages</a>
          <a href="#contact"  className="btn-ghost">Plan Your Journey</a>
        </div>
      </div>

      <div className="slide-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`dot${i === current ? ' active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="hero-scroll">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}

'use client'
import { useState, useEffect } from 'react'
import images from '../data/images'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <>
      <nav className={scrolled ? 'scrolled' : ''}>
        <a href="#home" className="nav-logo" onClick={close}>
          <img src={images.logo} alt="Sky Wild Safaris" />
          <div className="nav-logo-text">
            <span className="nav-logo-name">Sky Wild Safaris</span>
            <span className="nav-logo-limited">Limited</span>
            <span className="nav-logo-tag">Explore The Wild With Us</span>
          </div>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#destinations">Destinations</a>
          <a href="#packages">Packages</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact" className="nav-cta">Book Now</a>
        </div>

        <button
          className={`hamburger${open ? ' open' : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={`mobile-menu${open ? ' open' : ''}`}>
        <a href="#home"         onClick={close}>Home</a>
        <a href="#about"        onClick={close}>About</a>
        <a href="#destinations" onClick={close}>Destinations</a>
        <a href="#packages"     onClick={close}>Packages</a>
        <a href="#gallery"      onClick={close}>Gallery</a>
        <a href="#contact" className="nav-cta" onClick={close}>Book Now</a>
      </div>
    </>
  )
}

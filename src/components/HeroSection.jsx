import React, { useState, useEffect, useCallback } from 'react'
import './HeroSection.css'
import { HERO_SCROLL_INTERVAL } from '../constants'
import { useTheme } from '../context/ThemeContext'

import darkHeroDesktop from '../assets/hero-carousel/dark/01_hero-desktop.webp'
import darkHeroMobile from '../assets/hero-carousel/dark/01_hero-mobile.webp'
import darkMechanicDesktop from '../assets/hero-carousel/dark/02_mechanic_service-desktop.webp'
import darkMechanicMobile from '../assets/hero-carousel/dark/02_mechanic_service-mobile.webp'
import darkBayDesktop from '../assets/hero-carousel/dark/03_service_bay-desktop.webp'
import darkBayMobile from '../assets/hero-carousel/dark/03_service_bay-mobile.webp'
import darkOilDesktop from '../assets/hero-carousel/dark/04_engine_oil_care-desktop.webp'
import darkOilMobile from '../assets/hero-carousel/dark/04_engine_oil_care-mobile.webp'
import darkPickupDesktop from '../assets/hero-carousel/dark/05_pickup_drop-desktop.webp'
import darkPickupMobile from '../assets/hero-carousel/dark/05_pickup_drop-mobile.webp'

import lightHeroDesktop from '../assets/hero-carousel/light/01_hero-desktop.webp'
import lightHeroMobile from '../assets/hero-carousel/light/01_hero-mobile.webp'
import lightMechanicDesktop from '../assets/hero-carousel/light/02_mechanic_service-desktop.webp'
import lightMechanicMobile from '../assets/hero-carousel/light/02_mechanic_service-mobile.webp'
import lightBayDesktop from '../assets/hero-carousel/light/03_service_bay-desktop.webp'
import lightBayMobile from '../assets/hero-carousel/light/03_service_bay-mobile.webp'
import lightOilDesktop from '../assets/hero-carousel/light/04_engine_oil_care-desktop.webp'
import lightOilMobile from '../assets/hero-carousel/light/04_engine_oil_care-mobile.webp'
import lightPickupDesktop from '../assets/hero-carousel/light/05_pickup_drop-desktop.webp'
import lightPickupMobile from '../assets/hero-carousel/light/05_pickup_drop-mobile.webp'

const SLIDES = [
  {
    label: 'Motorcycle & scooter service',
    title: 'The Smarter Way to',
    highlight: 'Service Your Bike',
    description: 'Professional servicing with Zero-Cost Pickup & Drop anywhere in PCMC & Pune.',
    desktop: { light: lightHeroDesktop, dark: darkHeroDesktop },
    mobile: { light: lightHeroMobile, dark: darkHeroMobile },
    imageAlt: 'Modern streetfighter motorcycle ready for professional bike maintenance',
  },
  {
    label: 'Repairs & tune-ups',
    title: 'Expert Mechanics.',
    highlight: 'Smoother Rides.',
    description: 'From everyday tune-ups to precision brake, chain, and clutch repairs.',
    desktop: { light: lightMechanicDesktop, dark: darkMechanicDesktop },
    mobile: { light: lightMechanicMobile, dark: darkMechanicMobile },
    imageAlt: 'Gloved mechanic using a wrench on a motorcycle brake assembly',
  },
  {
    label: 'Workshop care',
    title: 'A Proper Check',
    highlight: 'For Every Ride',
    description: 'Serviced on dedicated two-wheeler hydraulic bays with genuine spare parts.',
    desktop: { light: lightBayDesktop, dark: darkBayDesktop },
    mobile: { light: lightBayMobile, dark: darkBayMobile },
    imageAlt: 'Motorcycle mounted on a professional hydraulic lift inside QuickBikeFix service bay',
  },
  {
    label: 'Engine oil care',
    title: 'Fresh Oil.',
    highlight: 'Happier Engine.',
    description: 'Genuine manufacturer-recommended engine oil for smoother performance and mileage.',
    desktop: { light: lightOilDesktop, dark: darkOilDesktop },
    mobile: { light: lightOilMobile, dark: darkOilMobile },
    imageAlt: 'Technician pouring fresh synthetic engine oil into a motorcycle engine',
  },
  {
    label: 'Across PCMC & Pune',
    title: 'Free Pickup & Drop,',
    highlight: 'At Your Doorstep',
    description: 'We collect your two-wheeler, service it with care, and deliver it back ready to ride.',
    desktop: { light: lightPickupDesktop, dark: darkPickupDesktop },
    mobile: { light: lightPickupMobile, dark: darkPickupMobile },
    imageAlt: 'QuickBikeFix technician next to a branded pickup van and customer motorcycle',
  },
]

const BENEFITS = [
  {
    icon: '⚡',
    title: 'Instant Booking',
    sub: 'Book your slot in under 60 seconds',
    action: 'booking',
  },
  {
    icon: '🛡️',
    title: '10-Day Warranty',
    sub: 'On all repairs & service work',
    action: 'warranty',
  },
  {
    icon: '🛵',
    title: 'Free Pickup & Drop',
    sub: 'Across PCMC & Pune city',
    action: 'areas',
  },
]

const WARRANTY_TERMS = [
  'Warranty covers labour and eligible repeat complaints related to the original repair.',
  'Replaced parts are covered as per manufacturer warranty.',
  'Any applicable kilometre or riding limits will be mentioned on the job card.',
  'Third-party repairs or tampering with the serviced assembly may void warranty coverage.',
  'Keep your job card/invoice for warranty claims.',
  'Contact QuickBikeFix within 10 days for inspection of repeat issues.',
]

const AVATARS = ['👨', '👩', '🧔', '👱']

export default function HeroSection() {
  const { theme } = useTheme()
  const [showWarranty, setShowWarranty] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
  }, [])

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(nextSlide, HERO_SCROLL_INTERVAL)
    return () => clearInterval(timer)
  }, [paused, nextSlide])

  const scrollToBooking = () => {
    document.getElementById('book-now')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToAreas = () => {
    document.getElementById('areas-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleBenefitClick = (action) => {
    if (action === 'booking') scrollToBooking()
    else if (action === 'areas') scrollToAreas()
    else if (action === 'warranty') setShowWarranty(true)
  }

  return (
    <section className="hero-new">
      <div className="hero-new-inner">
        <div
          className="hero-carousel"
          role="region"
          aria-label="QuickBikeFix services"
          aria-roledescription="carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="hero-carousel-track"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {SLIDES.map((slide, i) => {
              const Heading = i === 0 ? 'h1' : 'h2'
              return (
                <div className="hero-carousel-slide" key={slide.label} aria-hidden={currentSlide !== i}>
                  <picture className="hero-carousel-media">
                    <source media="(max-width: 768px)" srcSet={slide.mobile[theme]} width={780} height={860} />
                    <img
                      src={slide.desktop[theme]}
                      alt={slide.imageAlt}
                      width={1440}
                      height={620}
                      loading={i === 0 || i === currentSlide ? 'eager' : 'lazy'}
                      fetchPriority={i === 0 ? 'high' : undefined}
                    />
                  </picture>
                  <div className="hero-carousel-copy">
                    <p className="hero-carousel-label">{slide.label}</p>
                    <Heading className="hero-carousel-title">
                      {slide.title} <span>{slide.highlight}</span>
                    </Heading>
                    <p className="hero-carousel-description">{slide.description}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <button className="hero-carousel-btn hero-carousel-prev" onClick={prevSlide} aria-label="Previous slide">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button className="hero-carousel-btn hero-carousel-next" onClick={nextSlide} aria-label="Next slide">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>

          <div className="hero-carousel-dots">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.label}
                className={`hero-carousel-dot${i === currentSlide ? ' active' : ''}`}
                onClick={() => setCurrentSlide(i)}
                aria-label={`Show ${slide.label}`}
                aria-current={i === currentSlide ? 'true' : undefined}
              />
            ))}
          </div>
        </div>

        <div className="hero-new-content">
          <button className="hero-new-cta" onClick={scrollToBooking}>
            Book a Service
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>

          <div className="hero-social-proof">
            <div className="hero-avatars">
              {AVATARS.map((a, i) => (
                <span key={i} className="hero-avatar">{a}</span>
              ))}
            </div>
            <div className="hero-proof-text">
              <span className="hero-stars">★★★★★</span>
              <span className="hero-trust-label">Trusted by <strong>5,000+</strong> Pune Riders</span>
            </div>
          </div>
        </div>

        <div className="hero-benefit-cards">
          {BENEFITS.map((b) => (
            <button
              key={b.title}
              className="hero-benefit-card"
              onClick={() => handleBenefitClick(b.action)}
            >
              <div className="hero-benefit-icon-wrap">{b.icon}</div>
              <div className="hero-benefit-info">
                <div className="hero-benefit-title">{b.title}</div>
                <div className="hero-benefit-sub">{b.sub}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {showWarranty && (
        <div className="brand-modal-overlay" onClick={() => setShowWarranty(false)}>
          <div
            className="brand-modal"
            style={{ '--modal-accent-rgb': 'var(--accent-rgb)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="brand-modal-header">
              <div className="brand-modal-header-glow" />
              <div className="brand-modal-header-content">
                <div className="brand-modal-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                  <span>Service Warranty</span>
                </div>
                <h3 className="brand-modal-title">10-Day Warranty</h3>
                <p className="brand-modal-subtitle">Terms &amp; Conditions</p>
              </div>
              <button className="brand-modal-close" onClick={() => setShowWarranty(false)} aria-label="Close">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div className="brand-modal-body">
              {WARRANTY_TERMS.map((term, i) => (
                <div key={i} className="warranty-term" style={{ animationDelay: `${i * 0.04}s` }}>
                  <div className="warranty-term-num">{i + 1}</div>
                  <span className="warranty-term-text">{term}</span>
                </div>
              ))}
              <div className="warranty-tagline">QuickBikeFix – Your Bike, Our Responsibility!</div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

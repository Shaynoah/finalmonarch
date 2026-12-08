import React, { useEffect, useRef, useState } from 'react'

const Reviews = () => {
  const sectionRef = useRef(null)
  const carouselRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const reviews = [
    {
      id: 1,
      name: 'Sarah Mwangi',
      role: 'Business Owner',
      rating: 5,
      text: 'The Monarch Insurance handled my claim incredibly fast. Their resolution speed is top-tier, and they truly value their clients\' time. Highly recommend!',
      image: '👩‍💼'
    },
    {
      id: 2,
      name: 'James Ochieng',
      role: 'Family Man',
      rating: 5,
      text: 'Contacting Monarch was a breeze. They were available when I needed them and provided clear, helpful answers to all my questions.',
      image: '👨‍👩‍👧‍👦'
    },
    {
      id: 3,
      name: 'Mary Wanjiku',
      role: 'Professional',
      rating: 5,
      text: "The best insurance experience I've had. Monarch combines professional expertise with a personal touch that makes you feel like more than just a policy number. Highly recommended!",
      image: '👩‍💻'
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? reviews.length - 1 : prevIndex - 1
    )
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === reviews.length - 1 ? 0 : prevIndex + 1
    )
  }

  // Auto-play carousel
  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === reviews.length - 1 ? 0 : prevIndex + 1
        )
      }, 5000) // Change slide every 5 seconds

      return () => clearInterval(interval)
    }
  }, [isVisible, reviews.length])

  return (
    <section className="reviews-section" ref={sectionRef}>
      <div className="container">
        <div className={`reviews-header ${isVisible ? 'visible' : ''}`}>
          <span className="reviews-tag">TESTIMONIALS</span>
          <h2 className="reviews-title">What Our Customers Say</h2>
        </div>

        <div className="reviews-carousel-wrapper">
          <div className="reviews-carousel" ref={carouselRef}>
            <div 
              className="reviews-carousel-track"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {reviews.map((review, index) => (
                <div 
                  key={review.id} 
                  className={`review-card ${isVisible ? 'visible' : ''} ${index === currentIndex ? 'active' : ''}`}
                >
                  <div className="review-footer">
                    <div className="review-avatar">
                      <span className="avatar-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="8" r="4" />
                          <path d="M4 20a8 8 0 0 1 16 0" />
                        </svg>
                      </span>
                    </div>
                    <div className="review-info">
                      <h3 className="review-name">{review.name}</h3>
                      <p className="review-role">{review.role}</p>
                    </div>
                  </div>
                  <p className="review-text">{review.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="carousel-controls">
            <div className="carousel-dots">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Reviews

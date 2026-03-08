import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import slide1 from '../../assets/images/slider-1.jpg';
import slide2 from '../../assets/images/slider-2.jpg';
import slide3 from '../../assets/images/slider-3.jpg';

const HeroSection = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            image: slide1,
            subtitle: 'WE BUILD YOUR BIG DREAMS',
            title: 'Trusted EPC Solutions', // Split for styling if needed
            desc: '',
            btnText: 'DISCOVER MORE',
            btnLink: '/projects'
        },
        {
            id: 2,
            image: slide2,
            subtitle: '',
            title: 'We are Building the Future and Restoring the Past',
            desc: '',
            btnText: 'READ MORE',
            btnLink: '/about'
        },
        {
            id: 3,
            image: slide3,
            subtitle: 'Founded in 2004', // Badge style in CSS
            title: 'DREAM AND BUILD',
            desc: 'Experts in providing simple solutions. Ensuring on time delivery through effective project management.',
            btnText: '', // No button shown in 3rd slide screenshot, but consistent to add one? Screenshot doesn't show button clearly, bottom cropped. Let's omit or keep consistent.
            btnLink: '/services'
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 5000); // 5 seconds per slide

        return () => clearInterval(interval);
    }, [slides.length]);

    const nextSlide = () => {
        setCurrentSlide(currentSlide === slides.length - 1 ? 0 : currentSlide + 1);
    };

    const prevSlide = () => {
        setCurrentSlide(currentSlide === 0 ? slides.length - 1 : currentSlide - 1);
    };

    return (
        <section className="hero-slider">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`slide-item ${index === currentSlide ? 'active' : ''}`}
                    style={{ backgroundImage: `url(${slide.image})` }}
                >
                    <div className="slide-overlay">
                        <div className="container">
                            <div className={`slide-content ${index === 2 ? 'center-align' : ''}`}>
                                {slide.subtitle && (
                                    <span className={`slide-subtitle ${index === 2 ? 'badge-style' : ''}`}>
                                        {slide.subtitle}
                                    </span>
                                )}

                                <h1 className="slide-title">
                                    {slide.title}
                                </h1>

                                {slide.desc && <p className="slide-desc">{slide.desc}</p>}

                                {slide.btnText && (
                                    <Link to={slide.btnLink} className="btn btn-primary slide-btn">
                                        {slide.btnText}
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            <button className="slider-control prev" onClick={prevSlide}><i className='bx bx-chevron-left'></i></button>
            <button className="slider-control next" onClick={nextSlide}><i className='bx bx-chevron-right'></i></button>

            <div className="slider-dots">
                {slides.map((_, index) => (
                    <span
                        key={index}
                        className={`dot ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => setCurrentSlide(index)}
                    ></span>
                ))}
            </div>
        </section>
    );
};

export default HeroSection;

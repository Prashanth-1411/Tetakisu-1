import React, { useState, useEffect } from 'react';
import event1 from '../../assets/images/events/event-new-1.jpg';
import event2 from '../../assets/images/events/event-lamp.jpg';
import bmwLogo from '../../assets/images/testimonials/bmw.png';

const EventsTestimonials = () => {
    // Events Data
    const events = [
        {
            id: 1,
            image: event1,
            title: 'Tetakisu Engineers India Projects Private Limited. Chennai India. 20.08.2018'
        },
        {
            id: 2,
            image: event2,
            title: 'Lamp Lighting Ceremony - Inauguration'
        }
    ];

    // Testimonials Data
    const testimonials = [
        {
            id: 1,
            name: 'Balaji',
            role: 'Asst Manager',
            logo: bmwLogo,
            text: 'Supply of Angle for Line Supply Trolleys Fabrication work was done successfully by Tetakisu Engineers.'
        }
        // Add more testimonials here later
    ];

    // Slider State (Independent)
    const [currentEvent, setCurrentEvent] = useState(0);
    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    // Auto-play logic (only active if > 1 item)
    useEffect(() => {
        if (events.length > 1) {
            const eventInterval = setInterval(() => {
                setCurrentEvent(prev => (prev + 1) % events.length);
            }, 5000);
            return () => clearInterval(eventInterval);
        }
    }, [events.length]);

    useEffect(() => {
        if (testimonials.length > 1) {
            const testInterval = setInterval(() => {
                setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
            }, 6000);
            return () => clearInterval(testInterval);
        }
    }, [testimonials.length]);

    // Handlers
    const nextEvent = () => setCurrentEvent(prev => (prev + 1) % events.length);
    const prevEvent = () => setCurrentEvent(prev => (prev - 1 + events.length) % events.length);


    return (
        <section className="section events-testimonials-section">
            <div className="container">
                <div className="split-layout">
                    {/* --- Events Gallery --- */}
                    <div className="events-column">
                        <h2 className="column-title">Events Gallery</h2>
                        <div className="event-slider">
                            {events.map((event, index) => (
                                <div
                                    key={event.id}
                                    className={`event-slide ${index === currentEvent ? 'active' : ''}`}
                                    style={{ display: index === currentEvent ? 'block' : 'none' }}
                                >
                                    <div className="event-image-frame">
                                        <img src={event.image} alt="Event" />
                                    </div>
                                    <p className="event-caption">{event.title}</p>
                                </div>
                            ))}
                            {/* Arrows for Events */}
                            {events.length > 1 && (
                                <>
                                    <button className="slider-arrow prev-arrow event-arrow" onClick={prevEvent}>
                                        <i className='bx bx-left-arrow-alt'></i>
                                    </button>
                                    <button className="slider-arrow next-arrow event-arrow" onClick={nextEvent}>
                                        <i className='bx bx-right-arrow-alt'></i>
                                    </button>
                                </>
                            )}
                            {/* Dots for events if multiple */}
                            {events.length > 1 && (
                                <div className="slider-dots">
                                    {events.map((_, idx) => (
                                        <span
                                            key={idx}
                                            className={`dot ${idx === currentEvent ? 'active' : ''}`}
                                            onClick={() => setCurrentEvent(idx)}
                                        ></span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* --- Testimonials --- */}
                    <div className="testimonials-column">
                        <div className="text-center">
                            <span className="section-subtitle">TESTIMONIALS</span>
                            <h2 className="column-title">OUR CLIENTS SAY</h2>
                        </div>

                        <div className="testimonial-slider">
                            {testimonials.map((item, index) => (
                                <div
                                    key={item.id}
                                    className={`testimonial-slide ${index === currentTestimonial ? 'active' : ''}`}
                                    style={{ display: index === currentTestimonial ? 'block' : 'none' }}
                                >
                                    <div className="client-header">
                                        <div className="client-info">
                                            <h3>{item.name}</h3>
                                            <span>{item.role}</span>
                                        </div>
                                        <div className="client-logo">
                                            <img src={item.logo} alt="Client Logo" />
                                        </div>
                                    </div>
                                    <div className="client-quote">
                                        <p>{item.text}</p>
                                    </div>
                                </div>
                            ))}

                            {/* Dots for testimonials if multiple */}
                            {testimonials.length > 1 && (
                                <div className="slider-dots">
                                    {testimonials.map((_, idx) => (
                                        <span
                                            key={idx}
                                            className={`dot ${idx === currentTestimonial ? 'active' : ''}`}
                                            onClick={() => setCurrentTestimonial(idx)}
                                        ></span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EventsTestimonials;

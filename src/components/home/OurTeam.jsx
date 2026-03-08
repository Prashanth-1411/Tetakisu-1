import React, { useState, useEffect } from 'react';
import manikandan from '../../assets/images/team/manikandan.png';
import venkatesh from '../../assets/images/team/venkatesh.png';
import sivaprakash from '../../assets/images/team/sivaprakash.png';
import ramakrishnan from '../../assets/images/team/ramakrishnan.jpg';
import srinivasan from '../../assets/images/team/srinivasan.jpg';
import govindaraj from '../../assets/images/team/govindaraj.png';
import maheshwaran from '../../assets/images/team/maheshwaran.png';
import jothikumar from '../../assets/images/team/jothikumar.png';

const OurTeam = ({
    subtitle = null,
    title = "OUR TEAM",
    description = "The rest of the story is about our values, our people, our passion, and our way of running a business."
}) => {
    const teamMembers = [
        { id: 1, name: "Manavasi Thandapani Manikandan", role: "Managing Director", image: manikandan },
        { id: 2, name: "P Venkatesh", role: "Business Development", image: venkatesh },
        { id: 3, name: "S S Sivaprakash", role: "Admin, Finance & HR", image: sivaprakash },
        { id: 4, name: "Ramakrishnan M", role: "Business Head", image: ramakrishnan },
        { id: 5, name: "Srinivasan A", role: "Chief Financial Officer", image: srinivasan },
        { id: 6, name: "R Govindaraj", role: "Management", image: govindaraj },
        { id: 7, name: "M Maheshwaran", role: "Management", image: maheshwaran },
        { id: 8, name: "K Jothikumar", role: "Technical", image: jothikumar }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerView, setItemsPerView] = useState(4); // Default desktop

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 600) setItemsPerView(1);
            else if (window.innerWidth < 1024) setItemsPerView(2);
            else setItemsPerView(4);
        };
        handleResize(); // Init
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const maxIndex = teamMembers.length - itemsPerView;

    // Auto Advance
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex(prev => prev >= maxIndex ? 0 : prev + 1);
        }, 3000);
        return () => clearInterval(interval);
    }, [maxIndex, itemsPerView]); // Reset on resize

    const nextSlide = () => {
        setCurrentIndex(prev => prev >= maxIndex ? 0 : prev + 1);
    };

    const prevSlide = () => {
        setCurrentIndex(prev => prev <= 0 ? maxIndex : prev - 1);
    };

    return (
        <section className="section our-team-section">
            <div className="container" style={{ position: 'relative' }}>
                <div className="text-center mb-50 section-header-center">
                    {subtitle && <span className="section-subtitle">{subtitle}</span>}
                    <h2 className="section-title">{title}</h2>
                    {description && <p className="section-desc">{description}</p>}
                </div>

                <div className="team-slider-wrapper">
                    <div
                        className="team-track"
                        style={{
                            transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                            gridTemplateColumns: `repeat(${teamMembers.length}, ${100 / itemsPerView}%)`
                        }}
                    >
                        {teamMembers.map((member) => (
                            <div key={member.id} className="team-card">
                                <div className="team-image">
                                    <img src={member.image} alt={member.name} />
                                </div>
                                <div className="team-info">
                                    <h3>{member.name}</h3>
                                    {member.role && <p>{member.role}</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Slider Controls */}
                <button className="slider-arrow prev-arrow team-arrow" onClick={prevSlide}>
                    <i className='bx bx-chevron-left'></i>
                </button>
                <button className="slider-arrow next-arrow team-arrow" onClick={nextSlide}>
                    <i className='bx bx-chevron-right'></i>
                </button>

            </div>
        </section>
    );
};

export default OurTeam;

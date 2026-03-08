
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css"; // Removed to prevent default arrow duplication/styling issues

import bioreactor from '../../assets/images/projects/bioreactor.jpg';
import effluent from '../../assets/images/projects/effluent.png';
import esr from '../../assets/images/projects/esr.jpg';
// import project4 from '../../assets/images/projects/project4.jpg'; // File missing, reusing bioreactor for now

// Custom Arrow Components (now purely presentational, onClick passed from parent)
const NextArrow = ({ onClick }) => {
    return (
        <div className="custom-arrow next-arrow" onClick={onClick}>
            <i className='bx bx-right-arrow-alt'></i>
        </div>
    );
};

const PrevArrow = ({ onClick }) => {
    return (
        <div className="custom-arrow prev-arrow" onClick={onClick}>
            <i className='bx bx-left-arrow-alt'></i>
        </div>
    );
};

const RecentProjects = () => {
    const sliderRef = useRef(null);

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false, // COMPLETELY DISABLE internal arrows to prevent duplicates
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };

    const projects = [
        {
            id: 1,
            title: 'BIO REACTOR',
            image: bioreactor,
            link: '/projects/bio-reactor'
        },
        {
            id: 2,
            title: 'EFFLUENT TREATMENT PLANT',
            image: effluent,
            link: '/projects/etp'
        },
        {
            id: 3,
            title: 'ESR PALLETS',
            image: esr,
            link: '/projects/esr-pallets'
        },
        {
            id: 4,
            title: 'DIESEL TANK',
            image: bioreactor, // Using placeholder until project4.jpg is provided
            link: '/projects/diesel-tank'
        }
    ];

    return (
        <section className="recent-projects-section">
            <div className="container">
                <div className="section-title-wrapper text-center">
                    <h2 className="section-title">Recent Projects</h2>
                </div>

                <div className="projects-slider-wrapper">
                    {/* Manual External Arrows */}
                    <PrevArrow onClick={() => sliderRef.current?.slickPrev()} />
                    <NextArrow onClick={() => sliderRef.current?.slickNext()} />

                    <Slider ref={sliderRef} {...settings} key="projects-slider-v2">
                        {projects.map((project) => (
                            <div key={project.id} className="project-slide-item">
                                <Link to={project.link} className="project-card">
                                    <div className="project-image-wrapper">
                                        <img src={project.image} alt={project.title} />
                                    </div>
                                    <div className="project-title-bar">
                                        <h3>{project.title}</h3>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </Slider>
                </div>

                <div className="view-more-btn-wrapper text-center">
                    <Link to="/projects" className="btn btn-primary">View All Projects</Link>
                </div>
            </div>
        </section>
    );
};

export default RecentProjects;


import React from 'react';
import { Link } from 'react-router-dom';
import service1 from '../../assets/images/services/service-1.jpg';
import service2 from '../../assets/images/services/service-2.jpg';
import service3 from '../../assets/images/services/service-3.jpg';

const ServicesHighlight = () => {
    const services = [
        {
            id: 1,
            title: 'Engineering, Procurement & Construction (EPC)',
            image: service1,
            link: '/projects/epc'
        },
        {
            id: 2,
            title: 'Storage & Warehouse Management Systems',
            image: service2,
            link: '/projects/storage'
        },
        {
            id: 3,
            title: 'EPC, Warehouse & Storage Solutions, Industrial Packaging Solutions',
            image: service3,
            link: '/projects/packaging'
        }
    ];

    return (
        <section className="section services-highlight-section">
            <div className="container">
                <div className="text-center mb-50">
                    <span className="section-subtitle">OUR SERVICES</span>
                    <h2 className="section-title">WHAT WE DO?</h2>
                </div>

                <div className="services-grid-cards">
                    {services.map((service) => (
                        <Link to={service.link} key={service.id} className="service-card-image">
                            <div className="image-wrapper">
                                <img src={service.image} alt={service.title} />
                                <div className="overlay-hover">
                                    <i className='bx bx-plus'></i>
                                </div>
                            </div>
                            <div className="service-card-body">
                                <h3>{service.title}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesHighlight;

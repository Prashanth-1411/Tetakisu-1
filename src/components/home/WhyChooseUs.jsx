import React from 'react';

const WhyChooseUs = () => {
    const features = [
        {
            icon: 'bx-badge-check',
            title: 'Accountability',
            description: 'We take full ownership of our projects, ensuring timely delivery and quality standards.'
        },
        {
            icon: 'bx-network-chart',
            title: 'End-to-End Solutions',
            description: 'From procurement to construction and maintenance, we handle every stage of the lifecycle.'
        },
        {
            icon: 'bx-world',
            title: 'Global Standards',
            description: 'Adhering to international safety and quality benchmarks in every engineering task.'
        },
        {
            icon: 'bx-support',
            title: 'Expert Support',
            description: 'Dedicated teams for site services, troubleshooting, and commissioning.'
        }
    ];

    return (
        <section className="section choose-us-section">
            <div className="container">
                <div className="text-center mb-50">
                    <span className="section-subtitle">WHY CHOOSE US</span>
                    <h2 className="section-title">Built on Trust & <span className="highlight">Quality</span></h2>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">
                                <i className={`bx ${feature.icon}`}></i>
                            </div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;

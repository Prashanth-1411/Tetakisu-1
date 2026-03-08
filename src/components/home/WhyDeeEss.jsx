import React from 'react';

const WhyDeeEss = () => {
    const features = [
        {
            icon: 'bx-wrench',
            title: 'Attention To Details',
            description: "It's our attention to the small stuff, scheduling of timelines and keen project management that makes us stand out from the rest. We are creative, while keeping a close eye on the calendar and your budget."
        },
        {
            icon: 'bx-layer',
            title: 'Pricing',
            description: "Our prices are competitive and fair. There are no surprise bills. Any unexpected or additional expenses must be pre-approved by you. That's how we would like to be treated, and that is how our clients are treated."
        },
        {
            icon: 'bx-desktop',
            title: 'Meeting Deadlines',
            description: "We have worked with corporates and state agencies for many years. Their rule – if we miss a deadline, we're out. Period. They have some of the tightest turnarounds in the business – and we've never missed a single one."
        },
        {
            icon: 'bx-extension',
            title: 'Creativity',
            description: "We bring our diverse background of Study & analyze, conceptual design, detailed engineering, cost estimation and strategic planning to work for your company. Not only will your materials look great – they will get results."
        },
        {
            icon: 'bx-check-shield', // Using shield for Transparent/Trust
            title: 'Transparent',
            description: "Tetakisu working with clients on transparent manner. It helps us to fulfill our client's needs and build the long term business relationship."
        }
    ];

    return (
        <section className="section why-deeess-section">
            <div className="container">
                <div className="text-center mb-50">
                    <span className="section-subtitle">WHY CHOOSE US</span>
                    <h2 className="section-title">WHY TETAKISU</h2>
                </div>

                <div className="deeess-features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="deeess-feature-item">
                            <div className="deeess-icon">
                                <i className={`bx ${feature.icon}`}></i>
                            </div>
                            <div className="deeess-content">
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyDeeEss;

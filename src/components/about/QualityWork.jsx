import React from 'react';
import bgPattern from '../../assets/images/bg-pattern.jpg';

const QualityWork = () => {
    return (
        <div className="quality-work-section" style={{ backgroundImage: `url(${bgPattern})` }}>
            <div className="quality-overlay"></div>
            <div className="container relative-z">
                <div className="quality-content">
                    <h2 className="quality-title">
                        We Provide You The Highest Quality Work That Meets Your Expectations
                    </h2>
                    <button className="btn btn-red-block btn-responsibility">OUR RESPONSIBILITY</button>
                </div>
            </div>
        </div>
    );
};

export default QualityWork;

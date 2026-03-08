import React from 'react';

const Newsletter = () => {
    return (
        <div className="newsletter-section">
            <div className="container">
                <div className="newsletter-content">
                    {/* Left: Icon and Text */}
                    <div className="newsletter-left">
                        <div className="newsletter-icon">
                            <i className="fa fa-newspaper-o"></i>
                        </div>
                        <h2 className="newsletter-title">Sign Up To Get Latest Updates</h2>
                    </div>

                    {/* Right: Form */}
                    <div className="newsletter-right">
                        <form className="newsletter-form">
                            <input type="email" placeholder="Enter Your Email" required />
                            <button type="submit">SUBSCRIBE NOW</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Newsletter;

import React from 'react';

const Newsletter = () => {
    return (
        <section className="section newsletter-section">
            <div className="container">
                <div className="newsletter-content">
                    <div className="newsletter-left">
                        <div className="newsletter-icon">
                            <i className='bx bx-envelope'></i>
                        </div>
                        <h2 className="newsletter-title">Sign Up To Get Latest Updates</h2>
                    </div>
                    <div className="newsletter-right">
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="" required />
                            <button type="submit">SUBSCRIBE NOW</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;

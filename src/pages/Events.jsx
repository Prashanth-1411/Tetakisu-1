import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import expoImage from '../assets/images/awards-1.jpg'; // Placeholder
import dubaiImage from '../assets/images/dubai-expo.jpg';
import mumbaiImage from '../assets/images/mumbai-expo.jpg';
import delhi2018Image from '../assets/images/delhi-expo-2018.png';
import delhi2017Image from '../assets/images/delhi-expo-2017.png';
import gallery1 from '../assets/images/gallery-real-1.jpg';
import gallery2 from '../assets/images/gallery-real-2.jpg';
import gallery3 from '../assets/images/gallery-real-3.jpg';
import gallery4 from '../assets/images/gallery-real-4.jpg';

const Events = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="events-page">
            <div className="container" style={{ padding: '40px 15px' }}>
                <h1 className="events-page-title">Events & Awards</h1>

                <div className="events-list">
                    {/* Defence Expo 2018 Item */}
                    <Link to="/events/defence-expo-2018" className="event-item-link">
                        <div className="event-item">
                            <div className="event-image-wrapper">
                                <img src={expoImage} alt="Defence Expo 2018" className="event-image" />
                                <div className="date-badge">
                                    <span className="date-day">11</span>
                                    <span className="date-month">APRIL</span>
                                </div>
                            </div>
                            <div className="event-content">
                                <h2 className="event-title">Defence Expo 2018</h2>
                                <p className="event-location">- Chennai</p>
                                <div className="event-divider"></div>
                            </div>
                        </div>
                    </Link>

                    {/* Middle East Exhibition Dubai 2018 Item */}
                    <Link to="/events/dubai-expo-2018" className="event-item-link">
                        <div className="event-item">
                            <div className="event-image-wrapper">
                                <img src={dubaiImage} alt="Middle East Exhibition Dubai 2018" className="event-image" />
                                <div className="date-badge">
                                    <span className="date-day">06</span>
                                    <span className="date-month">MARCH</span>
                                </div>
                            </div>
                            <div className="event-content">
                                <h2 className="event-title">Middle East Exhibition Dubai 2018</h2>
                                <p className="event-location">- Dubai</p>
                                <div className="event-divider"></div>
                            </div>
                        </div>
                    </Link>

                    {/* Global Engineering Services Exhibition - Mumbai 2018 Item */}
                    <Link to="/events/mumbai-expo-2018" className="event-item-link">
                        <div className="event-item">
                            <div className="event-image-wrapper">
                                <img src={mumbaiImage} alt="Global Engineering Services Exhibition - Mumbai 2018" className="event-image" />
                                <div className="date-badge">
                                    <span className="date-day">25</span>
                                    <span className="date-month">SEPTEMBER</span>
                                </div>
                            </div>
                            <div className="event-content">
                                <h2 className="event-title">Global Engineering Services Exhibition - Mumbai 2018</h2>
                                <p className="event-location">- Mumbai</p>
                                <div className="event-divider"></div>
                            </div>
                        </div>
                    </Link>

                    {/* India Warehousing Show - Delhi 2018 Item */}
                    <Link to="/events/delhi-expo-2018" className="event-item-link">
                        <div className="event-item">
                            <div className="event-image-wrapper">
                                <img src={delhi2018Image} alt="India Warehousing Show - Delhi 2018" className="event-image" />
                                <div className="date-badge">
                                    <span className="date-day">01</span>
                                    <span className="date-month">JANUARY</span>
                                </div>
                            </div>
                            <div className="event-content">
                                <h2 className="event-title">India Warehousing Show - Delhi 2018</h2>
                                <p className="event-location">- Delhi</p>
                                <div className="event-divider"></div>
                            </div>
                        </div>
                    </Link>

                    {/* Global Engineering Services Exhibition - Mumbai 2017 Item */}
                    <Link to="/events/mumbai-expo-2017" className="event-item-link">
                        <div className="event-item">
                            <div className="event-image-wrapper">
                                <img src={mumbaiImage} alt="Global Engineering Services Exhibition - Mumbai 2017" className="event-image" />
                                <div className="date-badge">
                                    <span className="date-day">01</span>
                                    <span className="date-month">JANUARY</span>
                                </div>
                            </div>
                            <div className="event-content">
                                <h2 className="event-title">Global Engineering Services Exhibition - Mumbai 2017</h2>
                                <p className="event-location">- Mumbai</p>
                                <div className="event-divider"></div>
                            </div>
                        </div>
                    </Link>

                    {/* India Warehousing Show - Delhi 2017 Item */}
                    <Link to="/events/delhi-expo-2017" className="event-item-link">
                        <div className="event-item">
                            <div className="event-image-wrapper">
                                <img src={delhi2017Image} alt="India Warehousing Show - Delhi 2017" className="event-image" />
                                <div className="date-badge">
                                    <span className="date-day">01</span>
                                    <span className="date-month">JANUARY</span>
                                </div>
                            </div>
                            <div className="event-content">
                                <h2 className="event-title">India Warehousing Show - Delhi 2017</h2>
                                <p className="event-location">- Delhi</p>
                                <div className="event-divider"></div>
                            </div>
                        </div>
                    </Link>
                </div>

                <div className="events-gallery-section" style={{ marginTop: '60px' }}>
                    <h2 className="events-page-title">Photo Gallery</h2>
                    <div className="gallery-grid">
                        <div className="gallery-item">
                            <img src={gallery1} alt="Pooja Ceremony" className="gallery-image" />
                            <div className="gallery-caption">POOJA CEREMONY FOR THE WORK ORDER “HDS PEARL SILICA CIVIL,STRUCTURAL, ARCHITECTURE AND PHE WORKS” AT TATA CHEMICALS LTD</div>
                        </div>
                        <div className="gallery-item">
                            <img src={gallery2} alt="Pooja Ceremony 2" className="gallery-image" />
                            <div className="gallery-caption">POOJA CEREMONY FOR THE WORK ORDER “HDS PEARL SILICA CIVIL,STRUCTURAL, ARCHITECTURE AND PHE WORKS” AT TATA CHEMICALS LTD</div>
                        </div>
                        <div className="gallery-item">
                            <img src={gallery3} alt="Office Celebration" className="gallery-image" />
                            <div className="gallery-caption">OFFICE CELEBRATION</div>
                        </div>
                        <div className="gallery-item">
                            <img src={gallery4} alt="New Projects" className="gallery-image" />
                            <div className="gallery-caption">NEW PROJECTS</div>
                        </div>
                        <div className="gallery-item">
                            <img src={expoImage} alt="Defence Expo 2018" className="gallery-image" />
                            <div className="gallery-caption">DEFENCE EXPO 2018</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Events;

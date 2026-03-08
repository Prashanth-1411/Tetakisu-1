import React, { useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import ServicesHighlight from '../components/home/ServicesHighlight';
import RecentProjects from '../components/home/RecentProjects';
import WhyDeeEss from '../components/home/WhyDeeEss';
import EventsTestimonials from '../components/home/EventsTestimonials';
import OurTeam from '../components/home/OurTeam';
import Newsletter from '../components/home/Newsletter';

const Home = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="home-page">
            <HeroSection />
            <AboutSection />
            <ServicesHighlight />
            <RecentProjects />
            <WhyDeeEss />
            <EventsTestimonials />
            <OurTeam />
            <Newsletter />
        </main>
    );
};

export default Home;

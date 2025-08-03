import React from 'react';
import Banner from '../Components/Banner';
import Footer from '../Components/Footer';
import PartnersMarquee from '../Components/PartnersMarquee';
import PopularClassesSlider from '../Components/PopularClassesSlider';
import WhyChooseUs from '../Components/WhyChooseUs';
import CareerSupport from '../Components/CareerSupport';
import FeedbackCarousel from '../Student/FeedbackCarousel';
import StatsSection from '../Components/StatsSection';

const Home = () => {
    return (
        <div>
           <Banner></Banner>
            <PartnersMarquee></PartnersMarquee>
            <PopularClassesSlider></PopularClassesSlider>
            <CareerSupport></CareerSupport>
            <StatsSection></StatsSection>
            <FeedbackCarousel></FeedbackCarousel>
            <WhyChooseUs></WhyChooseUs>
           <Footer></Footer>
        </div>
    );
};

export default Home;
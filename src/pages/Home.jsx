import React from 'react';
import Banner from '../Components/Banner';
import Footer from '../Components/Footer';
import PartnersMarquee from '../Components/PartnersMarquee';
import PopularClassesSlider from '../Components/PopularClassesSlider';

const Home = () => {
    return (
        <div>
           <Banner></Banner>
            <PartnersMarquee></PartnersMarquee>
            <PopularClassesSlider></PopularClassesSlider>
           <Footer></Footer>
        </div>
    );
};

export default Home;
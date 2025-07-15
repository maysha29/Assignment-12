import React from 'react';
import Banner from '../Components/Banner';
import Footer from '../Components/Footer';
import PartnersMarquee from '../Components/PartnersMarquee';

const Home = () => {
    return (
        <div>
           <Banner></Banner>
            <PartnersMarquee></PartnersMarquee>
           <Footer></Footer>
        </div>
    );
};

export default Home;
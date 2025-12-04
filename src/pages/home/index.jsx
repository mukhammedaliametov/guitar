import React from 'react';
import HomeShowcase from '../../components/home_showcase';
import Brands from '../../components/brands';
import PopularProducts from '../../components/popular_products';
import Services from '../../components/services';

const Home = () => {
    return (
        <>
            <HomeShowcase />
            <Brands />
            <PopularProducts />
            <Services />
        </>
    );
};

export default Home;
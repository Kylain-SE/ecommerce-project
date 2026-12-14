import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from '../../components/Header';

import { ProductsGrid } from './ProductsGrid';
import './HomePage.css';

export function Homepage({ cart }) {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const getHomeData = async () => {
            const response = await axios.get('https://ecommerce-backend-hhl6.onrender.com/api/products');
            setProducts(response.data);
        };

        getHomeData();
    }, []);


    return (
        <>
            <title>Ecommerce Project</title>

            <Header cart={cart} />
            <div className="home-page" >
                <ProductsGrid products={products} />
            </div >
        </>
    );
}
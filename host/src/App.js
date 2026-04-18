import React from 'react';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from './pages/Home';
import './inline.css';
import './extract.css';

const ProductsList = React.lazy(() => import("remoteApp/ProductsList"));
const ProductsDetail = React.lazy(() => import("remoteApp/ProductsDetail"));

const App = () => {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Home</Link> |{" "}
                <Link to="/products">Products</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<ProductsList />} />
                <Route path="/products/:id" element={<ProductsDetail />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App;
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from './pages/Home';
import ProductsRouteWrapper from './pages/ProductsRouteWrapper';
import './inline.css';
import './extract.css';

const App = () => {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Home</Link> |{" "}
                <Link to="/products">Products</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route
                    path="/products/*"
                    element={<ProductsRouteWrapper />}
                />
            </Routes>
        </BrowserRouter>
    )
}

export default App;
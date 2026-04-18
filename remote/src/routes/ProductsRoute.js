import React, { useEffect } from 'react';
import { MemoryRouter, Routes, Route, useNavigate } from 'react-router-dom'; 
import ProductsList from '../pages/ProductsList';
import ProductsDetail from '../pages/ProductsDetail';

// 🔥 Sync component
function Sync({ path }) {
  const navigate = useNavigate();

  useEffect(() => {
    navigate(path, { replace: true });
  }, [path, navigate]);

  return null;
}

export default function ProductsRoute({ path = "/" }) {
  return (
    <MemoryRouter>
      <Sync path={path} />
      <Routes>
        <Route path="/:id" element={<ProductsDetail />} />
        <Route path="/" element={<ProductsList />} />
      </Routes>
    </MemoryRouter>
  );
}
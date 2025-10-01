import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { MainLayout } from './features/shared/layouts/MainLayout';
import { DashboardPage } from './features/dashboard/pages/DashboardPage';
import { ProductsPage } from './features/products/pages/ProductPage';
import { CartPage } from './features/cart/pages/CartPage';
import { CartProvider } from './features/cart/context/CartContext.jsx';

function App() {
  return (
    <CartProvider> 
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="productos" element={<ProductsPage />} />
          <Route path="carrito" element={<CartPage />} />
        </Route>
      </Routes>
    </CartProvider>
  );
}

export default App;
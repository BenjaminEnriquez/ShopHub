import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from '../../context/CartContext';
import { AuthProvider } from '../../context/AuthContext';
import Layout from '../common/Layout';
import HomePage from '../../pages/HomePage';
import ProductsPage from '../../pages/ProductsPage';
import ProductDetailPage from '../../pages/ProductDetailPage';
import CartSidebar from '../cart/CartSidebar';
import { Product } from '../../types';

const AppRouter: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);

  const handleCartClick = () => {
    setIsCartOpen(true);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseProductDetail = () => {
    setSelectedProduct(null);
  };

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="App">
            <Layout onCartClick={handleCartClick}>
              <Routes>
                <Route 
                  path="/" 
                  element={<HomePage onProductClick={handleProductClick} />} 
                />
                <Route 
                  path="/products" 
                  element={<ProductsPage onProductClick={handleProductClick} />} 
                />
                <Route 
                  path="/login" 
                  element={<div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"><div className="text-center"><h1 className="text-2xl font-bold">Login Page</h1><p className="mt-4">Login functionality coming soon</p></div></div>} 
                />
                <Route 
                  path="/register" 
                  element={<div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"><div className="text-center"><h1 className="text-2xl font-bold">Register Page</h1><p className="mt-4">Registration functionality coming soon</p></div></div>} 
                />
                <Route 
                  path="/categories" 
                  element={<ProductsPage onProductClick={handleProductClick} />} 
                />
                <Route 
                  path="/about" 
                  element={<div className="container mx-auto px-4 py-16"><h1 className="text-3xl font-bold">About Us</h1><p className="mt-4 text-gray-600">Learn more about our company and mission.</p></div>} 
                />
                <Route 
                  path="/contact" 
                  element={<div className="container mx-auto px-4 py-16"><h1 className="text-3xl font-bold">Contact Us</h1><p className="mt-4 text-gray-600">Get in touch with our team.</p></div>} 
                />
              </Routes>
            </Layout>
            
            <CartSidebar 
              isOpen={isCartOpen} 
              onClose={() => setIsCartOpen(false)} 
            />

            {/* Product Detail Modal */}
            {selectedProduct && (
              <ProductDetailPage
                product={selectedProduct}
                onClose={handleCloseProductDetail}
                onCartClick={handleCartClick}
              />
            )}
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default AppRouter;
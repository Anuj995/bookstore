import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { Navigation } from './components/Navigation';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CartPage } from './pages/CartPage';

type Page = 'home' | 'shop' | 'cart';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
        {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
        {currentPage === 'shop' && <ShopPage />}
        {currentPage === 'cart' && <CartPage />}
      </div>
    </CartProvider>
  );
}

export default App;

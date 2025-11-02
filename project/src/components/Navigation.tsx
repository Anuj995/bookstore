import { BookOpen, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface NavigationProps {
  currentPage: 'home' | 'shop' | 'cart';
  onNavigate: (page: 'home' | 'shop' | 'cart') => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <nav className="bg-gradient-to-r from-amber-900 to-amber-700 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => onNavigate('home')}
          >
            <BookOpen size={32} className="text-amber-200" />
            <span className="text-2xl font-bold tracking-tight">PageTurner</span>
          </div>

          <div className="flex items-center space-x-8">
            <button
              onClick={() => onNavigate('home')}
              className={`text-lg font-medium transition-colors ${
                currentPage === 'home'
                  ? 'text-amber-200 border-b-2 border-amber-200'
                  : 'text-white hover:text-amber-200'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('shop')}
              className={`text-lg font-medium transition-colors ${
                currentPage === 'shop'
                  ? 'text-amber-200 border-b-2 border-amber-200'
                  : 'text-white hover:text-amber-200'
              }`}
            >
              Browse
            </button>
            <button
              onClick={() => onNavigate('cart')}
              className={`relative flex items-center space-x-2 text-lg font-medium transition-colors ${
                currentPage === 'cart'
                  ? 'text-amber-200'
                  : 'text-white hover:text-amber-200'
              }`}
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

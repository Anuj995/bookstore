import { useEffect, useState } from 'react';
import { BookOpen, TrendingUp, Sparkles } from 'lucide-react';
import { supabase, Book } from '../lib/supabase';
import { BookCard } from '../components/BookCard';
import { useCart } from '../context/CartContext';

interface HomePageProps {
  onNavigate: (page: 'shop') => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [featuredBooks, setFeaturedBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    loadFeaturedBooks();
  }, []);

  const loadFeaturedBooks = async () => {
    try {
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .eq('featured', true)
        .limit(6);

      if (error) throw error;
      setFeaturedBooks(data || []);
    } catch (error) {
      console.error('Error loading featured books:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <section className="bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <BookOpen size={80} className="text-amber-200" />
          </div>
          <h1 className="text-5xl font-bold mb-4">Welcome to PageTurner</h1>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            Discover your next favorite story from our curated collection of timeless classics
            and modern masterpieces
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="bg-amber-200 text-amber-900 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-amber-300 transition-colors shadow-lg"
          >
            Browse Our Collection
          </button>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center mb-12">
          <Sparkles size={32} className="text-amber-600 mr-3" />
          <h2 className="text-4xl font-bold text-gray-900">Featured Books</h2>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-900"></div>
          </div>
        ) : featuredBooks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No featured books available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} onAddToCart={addToCart} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-amber-100 py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center mb-8">
            <TrendingUp size={32} className="text-amber-600 mr-3" />
            <h2 className="text-4xl font-bold text-gray-900">Why Choose PageTurner?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Vast Selection</h3>
              <p className="text-gray-600">
                Thousands of titles across all genres, from bestsellers to hidden gems
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">🚚</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Fast Delivery</h3>
              <p className="text-gray-600">
                Get your books delivered quickly and securely to your doorstep
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Great Prices</h3>
              <p className="text-gray-600">
                Competitive pricing and regular deals on your favorite reads
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

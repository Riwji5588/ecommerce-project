// app/page.tsx - Homepage
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

// Mock data for demonstration
const featuredProducts = [
  {
    id: 1,
    name: 'iPhone 15',
    description: 'Latest Apple smartphone with advanced features',
    price: 999.99,
    stockQuantity: 50,
    categoryId: 1,
    imageUrl: '/api/placeholder/300/200',
    isActive: true
  },
  {
    id: 2,
    name: 'MacBook Air',
    description: 'Powerful and lightweight laptop for professionals',
    price: 1299.99,
    stockQuantity: 25,
    categoryId: 1,
    imageUrl: '/api/placeholder/300/200',
    isActive: true
  },
  {
    id: 3,
    name: 'Cotton T-Shirt',
    description: 'Comfortable 100% cotton t-shirt in various colors',
    price: 29.99,
    stockQuantity: 100,
    categoryId: 2,
    imageUrl: '/api/placeholder/300/200',
    isActive: true
  }
];

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-12 mb-12">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold mb-4">
            Welcome to E-Shop
          </h1>
          <p className="text-xl mb-6">
            Discover amazing products at unbeatable prices. Shop the latest trends and must-have items.
          </p>
          <Link
            href="/products"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {['Electronics', 'Clothing', 'Books', 'Home & Garden'].map((category) => (
            <Link
              key={category}
              href={`/categories/${category.toLowerCase().replace(' & ', '-')}`}
              className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
          <Link
            href="/products"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

import React from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

const HomePage = () => {
  // Mock data for demonstration
  const featuredProducts = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      description: "High-quality wireless headphones with noise cancellation and premium sound quality",
      price: 199.99,
      stockQuantity: 50,
      categoryId: 1,
      imageUrl: "/placeholder-product.jpg",
      isActive: true,
      category: { id: 1, name: "Electronics", isActive: true }
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      description: "Advanced fitness tracker with heart rate monitoring and GPS tracking",
      price: 299.99,
      stockQuantity: 30,
      categoryId: 2,
      imageUrl: "/placeholder-product.jpg",
      isActive: true,
      category: { id: 2, name: "Wearables", isActive: true }
    },
    {
      id: 3,
      name: "Organic Cotton T-Shirt",
      description: "Comfortable 100% organic cotton t-shirt in various colors and sizes",
      price: 29.99,
      stockQuantity: 100,
      categoryId: 3,
      imageUrl: "/placeholder-product.jpg",
      isActive: true,
      category: { id: 3, name: "Fashion", isActive: true }
    },
    {
      id: 4,
      name: "Premium Coffee Bean Blend",
      description: "Premium coffee beans from sustainable farms with rich, bold flavor",
      price: 24.99,
      stockQuantity: 0,
      categoryId: 4,
      imageUrl: "/placeholder-product.jpg",
      isActive: true,
      category: { id: 4, name: "Food", isActive: true }
    }
  ];

  const categories = [
    { name: "Electronics", icon: "⚡", count: 234, color: "bg-blue-500" },
    { name: "Fashion", icon: "👔", count: 156, color: "bg-pink-500" },
    { name: "Home & Garden", icon: "🏠", count: 89, color: "bg-green-500" },
    { name: "Sports", icon: "⚽", count: 67, color: "bg-orange-500" },
    { name: "Books", icon: "📚", count: 123, color: "bg-purple-500" },
    { name: "Food", icon: "🍎", count: 78, color: "bg-red-500" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 fade-in">
            Welcome to <span className="text-yellow-300">E-Shop</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto fade-in-delay">
            Discover amazing products at unbeatable prices. Shop with confidence and enjoy fast, free delivery.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-delay-2">
            <Link 
              href="/products" 
              className="btn-primary inline-flex items-center"
            >
              Shop Now
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link 
              href="#categories" 
              className="btn-secondary inline-flex items-center"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="card-hover">
              <div className="text-3xl font-bold text-blue-600 mb-2">10K+</div>
              <div className="text-gray-600">Products</div>
            </div>
            <div className="card-hover">
              <div className="text-3xl font-bold text-green-600 mb-2">50K+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div className="card-hover">
              <div className="text-3xl font-bold text-purple-600 mb-2">100+</div>
              <div className="text-gray-600">Brands</div>
            </div>
            <div className="card-hover">
              <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our wide range of categories and find exactly what you're looking for.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <Link 
                key={category.name}
                href={`/products?category=${category.name.toLowerCase()}`}
                className={`category-card stagger-${index + 1}`}
              >
                <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center text-2xl mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} items</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Check out our most popular and trending products this week.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <div key={product.id} className={`stagger-${index + 1}`}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              href="/products" 
              className="btn-primary"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
            <p className="text-gray-300 mb-8">
              Subscribe to our newsletter and get exclusive deals, new product announcements, and more.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <button 
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Subscribe
              </button>
            </form>
            
            <p className="text-sm text-gray-400 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

// app/products/page.tsx
'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';

// Mock data
const mockProducts = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    description: 'Latest Apple smartphone with advanced Pro features',
    price: 1199.99,
    stockQuantity: 30,
    categoryId: 1,
    imageUrl: '/api/placeholder/300/200',
    isActive: true
  },
  {
    id: 2,
    name: 'MacBook Air M3',
    description: 'Powerful and lightweight laptop with M3 chip',
    price: 1299.99,
    stockQuantity: 25,
    categoryId: 1,
    imageUrl: '/api/placeholder/300/200',
    isActive: true
  },
  {
    id: 3,
    name: 'Premium Cotton T-Shirt',
    description: 'Comfortable 100% organic cotton t-shirt',
    price: 29.99,
    stockQuantity: 100,
    categoryId: 2,
    imageUrl: '/api/placeholder/300/200',
    isActive: true
  },
  {
    id: 4,
    name: 'Designer Jeans',
    description: 'Premium quality denim jeans with perfect fit',
    price: 89.99,
    stockQuantity: 75,
    categoryId: 2,
    imageUrl: '/api/placeholder/300/200',
    isActive: true
  },
  {
    id: 5,
    name: 'Web Development Guide',
    description: 'Complete guide to modern web development',
    price: 49.99,
    stockQuantity: 50,
    categoryId: 3,
    imageUrl: '/api/placeholder/300/200',
    isActive: true
  },
  {
    id: 6,
    name: 'Smart Home Hub',
    description: 'Control all your smart devices from one place',
    price: 199.99,
    stockQuantity: 20,
    categoryId: 4,
    imageUrl: '/api/placeholder/300/200',
    isActive: true
  }
];

const categories = [
  { id: 1, name: 'Electronics' },
  { id: 2, name: 'Clothing' },
  { id: 3, name: 'Books' },
  { id: 4, name: 'Home & Garden' }
];

export default function ProductsPage() {
  const [products, setProducts] = useState(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState('name');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter products based on category and search
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory ? product.categoryId === selectedCategory : true;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">All Products</h1>
        
        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          {/* Category Filter */}
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedCategory || ''}
            onChange={(e) => setSelectedCategory(e.target.value ? Number(e.target.value) : null)}
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          
          {/* Sort */}
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {sortedProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* No products found */}
      {sortedProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}

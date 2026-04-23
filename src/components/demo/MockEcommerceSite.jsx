import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Search, User, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'Minimal Desk Lamp',
    price: 89,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    rating: 4.8
  },
  {
    id: 2,
    name: 'Ceramic Vase Set',
    price: 54,
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400&h=400&fit=crop',
    rating: 4.9
  },
  {
    id: 3,
    name: 'Wooden Chair',
    price: 299,
    image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop',
    rating: 4.7
  },
  {
    id: 4,
    name: 'Linen Throw Pillow',
    price: 42,
    image: 'https://images.unsplash.com/photo-1629949009765-40fc74c9ec21?w=400&h=400&fit=crop',
    rating: 4.6
  },
  {
    id: 5,
    name: 'Glass Coffee Table',
    price: 449,
    image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&h=400&fit=crop',
    rating: 4.8
  },
  {
    id: 6,
    name: 'Wall Mirror',
    price: 129,
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=400&h=400&fit=crop',
    rating: 4.5
  }
];

export default function MockEcommerceSite() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <span className="text-xl font-semibold text-gray-900">Roomi</span>
            </div>

            {/* Nav Links */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">Living</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">Bedroom</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">Dining</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">Decor</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">Sale</a>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-500 hover:text-gray-900 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <Link to="/UserProfile" className="p-2 text-gray-500 hover:text-gray-900 transition-colors">
                <User className="w-5 h-5" />
              </Link>
              <button className="p-2 text-gray-500 hover:text-gray-900 transition-colors relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gray-900 text-white text-xs rounded-full flex items-center justify-center">2</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-6"
              >
                New Collection 2024
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-tight mb-6"
              >
                Design your<br />perfect space
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-gray-600 text-lg mb-8 max-w-md"
              >
                Discover curated furniture and decor pieces that transform your house into a home.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex gap-4"
              >
                <button className="px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors">
                  Shop Now
                </button>
                <button className="px-6 py-3 bg-white text-gray-900 rounded-xl font-medium hover:bg-gray-50 transition-colors border border-gray-200">
                  Explore
                </button>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=500&fit=crop"
                alt="Living room"
                className="rounded-3xl shadow-2xl shadow-gray-900/10"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-gray-900">2,400+</p>
                    <p className="text-gray-500 text-sm">Products</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">Trending Now</h2>
              <p className="text-gray-500">Our most popular pieces this season</p>
            </div>
            <button className="text-gray-600 hover:text-gray-900 font-medium transition-colors hidden md:block">
              View All →
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-4">
                  <img 
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                    <Heart className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">{product.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{product.rating}</span>
                    </div>
                  </div>
                  <p className="font-semibold text-gray-900">${product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">Stay in the loop</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">Get exclusive access to new arrivals, sales, and design inspiration.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input 
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-500"
            />
            <button className="px-6 py-3 bg-white text-gray-900 rounded-xl font-medium hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <span className="text-xl font-semibold text-gray-900">Roomi</span>
            </div>
            <p className="text-gray-500 text-sm">© 2024 Roomi. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
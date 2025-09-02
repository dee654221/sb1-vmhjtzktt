import React from 'react';
import { X, Star, Plus, Minus } from 'lucide-react';
import { Product } from '../types/Product';
import { useCart } from '../context/CartContext';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { addItem, items, updateQuantity } = useCart();
  const cartItem = items.find(item => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const handleAddToCart = () => {
    addItem(product);
  };

  const handleUpdateQuantity = (newQuantity: number) => {
    if (newQuantity <= 0) {
      updateQuantity(product.id, 0);
    } else {
      updateQuantity(product.id, newQuantity);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
          
          <div className="aspect-square overflow-hidden rounded-t-2xl">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="p-6">
          <div className="mb-4">
            <span className="text-sm text-green-600 font-medium">{product.category}</span>
            {product.brand && (
              <span className="text-sm text-gray-500 ml-2">by {product.brand}</span>
            )}
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{product.name}</h2>
          
          <div className="flex items-center mb-4">
            <div className="flex items-center">
              <Star className="h-5 w-5 text-yellow-400 fill-current" />
              <span className="text-gray-600 ml-1">{product.rating} rating</span>
            </div>
            {product.weight && (
              <span className="text-gray-500 ml-auto">{product.weight}</span>
            )}
          </div>
          
          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-gray-900">${product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
              )}
            </div>
            
            {!product.inStock && (
              <span className="text-red-500 font-semibold">Out of Stock</span>
            )}
          </div>
          
          {product.inStock && (
            <div className="flex items-center space-x-4">
              {quantity > 0 ? (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleUpdateQuantity(quantity - 1)}
                    className="bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => handleUpdateQuantity(quantity + 1)}
                    className="bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleAddToCart}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors transform hover:scale-105 flex items-center space-x-2"
                >
                  <Plus className="h-5 w-5" />
                  <span>Add to Cart</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
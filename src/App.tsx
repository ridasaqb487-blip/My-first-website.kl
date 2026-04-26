/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  ShoppingCart, 
  Star, 
  Clock, 
  MapPin, 
  Trash2, 
  X,
  Utensils,
  Store as StoreIcon,
  ShoppingBag
} from 'lucide-react';
import { Store, CartItem, MenuItem } from './types.ts';
import { DEFAULT_STORES, CATEGORIES } from './constants.ts';

export default function App() {
  const [stores, setStores] = useState<Store[]>(() => {
    const saved = localStorage.getItem('stores');
    return saved ? JSON.parse(saved) : DEFAULT_STORES;
  });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'restaurant' | 'mart'>('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');

  // Form states
  const [newStore, setNewStore] = useState({
    name: '',
    type: 'restaurant' as 'restaurant' | 'mart',
    category: '',
    location: '',
    time: '',
    rating: '',
    emoji: '',
    itemsString: ''
  });

  useEffect(() => {
    localStorage.setItem('stores', JSON.stringify(stores));
  }, [stores]);

  const filteredStores = useMemo(() => {
    return stores.filter(store => {
      const matchesSearch = 
        store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        store.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        store.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        store.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesType = selectedType === 'all' || store.type === selectedType;
      const matchesCategory = selectedCategory === 'all' || store.category === selectedCategory;

      return matchesSearch && matchesType && matchesCategory;
    });
  }, [stores, searchQuery, selectedType, selectedCategory]);

  const addToCart = (storeName: string, item: MenuItem) => {
    const newCartItem: CartItem = {
      id: Math.random().toString(36).substr(2, 9),
      storeName,
      itemName: item.name,
      price: item.price
    };
    setCart(prev => [...prev, newCartItem]);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const handleDeleteStore = (id: string) => {
    if (confirm('Are you sure you want to delete this store?')) {
      setStores(prev => prev.filter(s => s.id !== id));
    }
  };

  const handleAddStore = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, category, location, time, rating, emoji, itemsString, type } = newStore;

    if (!name || !category || !location || !time || !rating || !itemsString) {
      alert("Please fill all fields.");
      return;
    }

    const items = itemsString.split(",").map(row => {
      const parts = row.split("-");
      return {
        name: parts[0]?.trim(),
        price: Number(parts[1]?.trim())
      };
    }).filter(item => item.name && !isNaN(item.price));

    if (items.length === 0) {
      alert("Please add items correctly. Example: Burger-450, Pizza-1200");
      return;
    }

    const store: Store = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      type,
      category,
      location,
      time,
      rating,
      emoji: emoji || (type === 'restaurant' ? '🍴' : '🏪'),
      items
    };

    setStores(prev => [...prev, store]);
    setShowAddForm(false);
    setNewStore({
      name: '',
      type: 'restaurant',
      category: '',
      location: '',
      time: '',
      rating: '',
      emoji: '',
      itemsString: ''
    });
    alert("Restaurant / Mart added successfully!");
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    if (!customerName || !customerAddress) {
      alert("Please enter your name and delivery address.");
      return;
    }

    alert(`Order placed successfully!\n\nName: ${customerName}\nAddress: ${customerAddress}\nTotal: Rs. ${cartTotal}`);
    setCart([]);
    setCustomerName('');
    setCustomerAddress('');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-[#e21b70] text-white p-6 sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <ShoppingBag className="w-8 h-8" />
            Foodie Panda
          </h1>
          <div className="flex items-center gap-4">
             <div className="hidden md:flex flex-col items-end">
                <span className="text-xs uppercase tracking-wider opacity-80">Location</span>
                <span className="text-sm font-medium">Multan, Pakistan</span>
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 md:p-8">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#e21b70] to-[#ff7aa8] text-white p-10 rounded-3xl mb-8 relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-4">Order Food, Grocery & Mart Items</h2>
            <p className="text-lg opacity-90 max-w-xl">Restaurants, marts, fast food, drinks, grocery and more in one app. Bringing happiness to your doorstep.</p>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
        </motion.div>

        {/* Controls Section */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search restaurant, mart, food or item..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#e21b70] focus:border-transparent transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select 
            className="w-full md:w-48 px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#e21b70] transition-all"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as any)}
          >
            <option value="all">All Types</option>
            <option value="restaurant">Restaurants</option>
            <option value="mart">Marts</option>
          </select>
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className="w-full md:w-auto px-6 py-3 bg-[#e21b70] text-white font-bold rounded-2xl shadow-lg shadow-[#e21b70]/20 hover:bg-[#c41663] transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Store
          </button>
        </div>

        {/* Categories */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-4 no-scrollbar">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2.5 rounded-full font-semibold whitespace-nowrap transition-all ${
                selectedCategory === category 
                ? 'bg-gray-900 text-white shadow-xl translate-y-[-2px]' 
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Add Store Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-8"
            >
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Add New Restaurant or Mart</h2>
                  <button onClick={() => setShowAddForm(false)} className="text-gray-400 hover:text-gray-600">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <form onSubmit={handleAddStore} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-gray-700 ml-1">Store Name</label>
                      <input 
                        placeholder="e.g. Multan Pizza House"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#e21b70] outline-none transition-all"
                        value={newStore.name}
                        onChange={(e) => setNewStore({...newStore, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-gray-700 ml-1">Type</label>
                      <select 
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#e21b70] outline-none transition-all"
                        value={newStore.type}
                        onChange={(e) => setNewStore({...newStore, type: e.target.value as any})}
                      >
                        <option value="restaurant">Restaurant</option>
                        <option value="mart">Mart</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-gray-700 ml-1">Category</label>
                      <input 
                        placeholder="e.g. Fast Food, Grocery"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#e21b70] outline-none transition-all"
                        value={newStore.category}
                        onChange={(e) => setNewStore({...newStore, category: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-gray-700 ml-1">Location</label>
                      <input 
                        placeholder="e.g. Bosan Road, Multan"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#e21b70] outline-none transition-all"
                        value={newStore.location}
                        onChange={(e) => setNewStore({...newStore, location: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-gray-700 ml-1">Delivery Time</label>
                      <input 
                        placeholder="e.g. 25-35 min"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#e21b70] outline-none transition-all"
                        value={newStore.time}
                        onChange={(e) => setNewStore({...newStore, time: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-gray-700 ml-1">Rating</label>
                      <input 
                        placeholder="e.g. 4.7"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#e21b70] outline-none transition-all"
                        value={newStore.rating}
                        onChange={(e) => setNewStore({...newStore, rating: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 ml-1">Menu Items (Format: Name-Price, ...)</label>
                    <textarea 
                      placeholder="Burger-450, Pizza-1200, Fries-250"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#e21b70] outline-none transition-all min-h-[100px]"
                      value={newStore.itemsString}
                      onChange={(e) => setNewStore({...newStore, itemsString: e.target.value})}
                    />
                  </div>
                  <button type="submit" className="w-full py-4 bg-[#e21b70] text-white font-bold rounded-2xl shadow-xl shadow-[#e21b70]/20 hover:bg-[#c41663] transition-all transform active:scale-[0.98]">
                    Save Store
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Store Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map((store) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              key={store.id} 
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="h-40 bg-pink-50 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500">
                {store.emoji}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 leading-tight mb-1">{store.name}</h3>
                    <div className="flex items-center gap-3 text-xs font-semibold text-gray-500 uppercase tracking-widest">
                       <span className="bg-gray-100 px-2 py-0.5 rounded italic">{store.type}</span>
                       <span>{store.category}</span>
                    </div>
                  </div>
                  <div className="flex items-center bg-green-50 text-green-700 px-2 py-1 rounded-lg text-sm font-bold">
                    <Star className="w-3.5 h-3.5 fill-current mr-1" />
                    {store.rating}
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-6">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#e21b70]" />
                    {store.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#e21b70]" />
                    {store.time}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <h4 className="font-bold text-sm text-gray-900 mb-3 flex items-center justify-between">
                    Menu / Items
                    <Utensils className="w-4 h-4 opacity-30" />
                  </h4>
                  <div className="space-y-2">
                    {store.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-gray-50 p-2.5 rounded-xl text-sm">
                        <span className="font-medium text-gray-800">{item.name}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-gray-500 font-bold">Rs. {item.price}</span>
                          <button 
                            onClick={() => addToCart(store.name, item)}
                            className="bg-[#e21b70] text-white p-1.5 rounded-lg hover:bg-[#c41663] transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => handleDeleteStore(store.id)}
                  className="mt-6 w-full py-2.5 text-xs font-bold text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-xl transition-all flex items-center justify-center gap-2 opacity-50 hover:opacity-100"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  DELETE STORE
                </button>
              </div>
            </motion.div>
          ))}
          {filteredStores.length === 0 && (
             <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-gray-200">
                <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-500">No restaurants or marts found</h3>
                <p className="text-gray-400">Try adjusting your filters or search query</p>
             </div>
          )}
        </div>

        {/* Cart Section */}
        <motion.div 
          layout
          className="mt-12 bg-white rounded-3xl shadow-2xl p-8 border border-gray-100"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <ShoppingCart className="w-8 h-8 text-[#e21b70]" />
              Your Cart
            </h2>
            <div className="text-xs font-bold bg-pink-50 text-[#e21b70] py-1 px-3 rounded-full uppercase tracking-wider">
              {cart.length} Items
            </div>
          </div>

          {cart.length > 0 ? (
            <>
              <div className="space-y-4 mb-8">
                {cart.map((item) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={item.id} 
                    className="flex justify-between items-center py-4 border-b border-gray-50"
                  >
                    <div>
                      <div className="font-bold text-gray-900">{item.itemName}</div>
                      <div className="text-xs text-gray-500 uppercase font-semibold">{item.storeName}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-gray-900">Rs. {item.price}</span>
                      <button 
                         onClick={() => removeFromCart(item.id)}
                         className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-gray-900 text-white p-6 rounded-2xl flex justify-between items-center mb-8">
                <span className="text-lg font-medium opacity-70">Total Amount</span>
                <span className="text-3xl font-bold">Rs. {cartTotal}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input 
                    placeholder="Your Name"
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#e21b70] outline-none"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Delivery Address</label>
                  <input 
                    placeholder="Delivery Address"
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#e21b70] outline-none"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                  />
                </div>
              </div>

              <button 
                onClick={handlePlaceOrder}
                className="w-full py-5 bg-[#e21b70] text-white text-xl font-bold rounded-2xl shadow-2xl shadow-[#e21b70]/30 hover:bg-[#c41663] transition-all transform active:scale-[0.98]"
              >
                Place Order Now
              </button>
            </>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
               <ShoppingCart className="w-12 h-12 text-gray-200 mx-auto mb-4" />
               <p className="text-gray-400 font-medium italic">Your cart looks a bit lonely... add some delicious treats!</p>
            </div>
          )}
        </motion.div>
      </main>

      <footer className="text-center text-gray-400 py-10 text-sm italic">
        Foodie Panda React App • Designed with Love for Multan
      </footer>
    </div>
  );
}

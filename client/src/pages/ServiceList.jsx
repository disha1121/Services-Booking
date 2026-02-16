import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getServices } from '../api';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaMapMarkerAlt, FaFilter, FaSearch, FaDollarSign } from 'react-icons/fa';

const ServiceList = () => {
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filters
  const [category, setCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState([0, 10000]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getServices();
        setServices(data);
        setFilteredServices(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  useEffect(() => {
    let result = services;

    if (category !== 'All') {
      result = result.filter(s => s.category === category);
    }

    if (searchTerm) {
      result = result.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    // Price Filter
    result = result.filter(s => s.price >= priceRange[0] && s.price <= priceRange[1]);

    setFilteredServices(result);
  }, [category, searchTerm, priceRange, services]);

  const categories = ['All', 'Cleaning', 'Home Repair', 'Plumbing', 'Electrical', 'Beauty', 'Moving'];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container mx-auto px-4">
        
        {/* Header & Search */}
        <div className="mb-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold text-gray-900 mb-4"
          >
            Find the Perfect Service
          </motion.h1>
          <div className="max-w-2xl mx-auto relative">
            <input
              type="text"
              placeholder="Search for services (e.g. cleaning, repair)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none shadow-sm text-lg"
            />
            <FaSearch className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/4"
          >
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
              <div className="flex items-center gap-2 mb-6 text-gray-800">
                <FaFilter className="text-primary" />
                <h3 className="font-bold text-lg">Filters</h3>
              </div>
              
              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-sm uppercase text-gray-500 tracking-wider">Category</h4>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="category" 
                        checked={category === cat}
                        onChange={() => setCategory(cat)}
                        className="form-radio text-primary focus:ring-primary h-4 w-4"
                      />
                      <span className={`group-hover:text-primary transition-colors ${category === cat ? 'text-primary font-semibold' : 'text-gray-600'}`}>
                        {cat}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range (Improved UI) */}
              <div>
                <h4 className="font-semibold mb-4 text-sm uppercase text-gray-500 tracking-wider">Price Range</h4>
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-4">
                     <span className="text-sm font-bold text-gray-700 bg-gray-100 px-3 py-1 rounded-lg border border-gray-200">
                        {formatPrice(priceRange[0])}
                     </span>
                     <span className="text-gray-400 font-medium">-</span>
                     <span className="text-sm font-bold text-gray-700 bg-gray-100 px-3 py-1 rounded-lg border border-gray-200">
                        {formatPrice(priceRange[1])}
                     </span>
                  </div>
                  
                  <div className="relative h-2 bg-gray-200 rounded-full">
                    {/* Range Track */}
                    <div 
                      className="absolute h-full bg-gradient-to-r from-primary to-secondary rounded-full opacity-70"
                      style={{ 
                        left: `${(priceRange[0] / 10000) * 100}%`, 
                        right: `${100 - (priceRange[1] / 10000) * 100}%` 
                      }}
                    ></div>
                    
                    {/* Range Inputs (Overlay) */}
                    <input 
                      type="range" 
                      min="0" 
                      max="10000" 
                      step="100"
                      value={priceRange[0]}
                      onChange={(e) => {
                        const val = Math.min(Number(e.target.value), priceRange[1] - 500);
                        setPriceRange([val, priceRange[1]]);
                      }}
                      className="absolute w-full h-full opacity-0 cursor-pointer z-20 pointer-events-auto" 
                    />
                    <input 
                      type="range" 
                      min="0" 
                      max="10000" 
                      step="100"
                      value={priceRange[1]}
                      onChange={(e) => {
                         const val = Math.max(Number(e.target.value), priceRange[0] + 500);
                         setPriceRange([priceRange[0], val]);
                      }}
                      className="absolute w-full h-full opacity-0 cursor-pointer z-20 pointer-events-auto" 
                    />
                    
                    {/* Visual Thumbs */}
                    <div 
                      className="absolute w-5 h-5 bg-white border-2 border-primary rounded-full shadow-md transform -translate-y-1.5 pointer-events-none z-10 transition-transform hover:scale-110"
                      style={{ left: `calc(${(priceRange[0] / 10000) * 100}% - 10px)` }}
                    ></div>
                    <div 
                      className="absolute w-5 h-5 bg-white border-2 border-primary rounded-full shadow-md transform -translate-y-1.5 pointer-events-none z-10 transition-transform hover:scale-110"
                      style={{ left: `calc(${(priceRange[1] / 10000) * 100}% - 10px)` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between mt-2 text-xs text-gray-400 font-medium">
                     <span>₹0</span>
                     <span>₹10,000+</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Services Grid */}
          <div className="lg:w-3/4">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map(n => (
                  <div key={n} className="bg-white h-64 rounded-2xl shadow-sm animate-pulse"></div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-10 text-red-500">{error}</div>
            ) : filteredServices.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                <p className="text-gray-500 text-lg">No services found matching your criteria.</p>
                <button onClick={() => {setCategory('All'); setSearchTerm('')}} className="mt-4 text-primary hover:underline">Clear Filters</button>
              </div>
            ) : (
              <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence>
                  {filteredServices.map((service) => (
                    <ServiceCard key={service._id} service={service} />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ServiceCard = ({ service }) => {
  // Generate random image based on category for visual appeal
  const getImage = (cat) => {
    const map = {
      'Cleaning': 'https://images.unsplash.com/photo-1581578731117-104f2a863a30?auto=format&fit=crop&w=500&q=60',
      'Plumbing': 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=500&q=60',
      'Electrical': 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=500&q=60',
    };
    return map[service.category] || 'https://images.unsplash.com/photo-1581578731117-104f2a863a30?auto=format&fit=crop&w=500&q=60';
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full group"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={getImage(service.category)} 
          alt={service.name} 
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/500x300?text=Service+Image'; }}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm uppercase tracking-wide">
          {service.category}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-xl font-bold text-gray-900 line-clamp-1">{service.name}</h2>
          <div className="flex items-center gap-1 text-yellow-500 text-sm font-bold bg-yellow-50 px-2 py-0.5 rounded-full">
            <FaStar /> 4.8
          </div>
        </div>
        
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">{service.description}</p>
        
        <div className="flex items-center text-gray-400 text-xs mb-4 gap-4">
          <div className="flex items-center gap-1">
             <FaMapMarkerAlt /> New York, NY
          </div>
          <div>• {service.duration} mins</div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-400">Starting at</p>
            <p className="text-2xl font-bold text-primary">{formatPrice(service.price)}</p>
          </div>
          <Link 
            to={`/services/${service._id}`} 
            className="px-6 py-2 bg-gray-900 text-white rounded-xl font-medium hover:bg-primary transition-colors shadow-lg shadow-gray-200"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceList;
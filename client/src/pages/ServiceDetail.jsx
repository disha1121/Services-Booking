import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getServiceById, createBooking } from '../api';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt, FaStickyNote, FaCheckCircle, FaStar, FaClock, FaTag, FaArrowLeft } from 'react-icons/fa';

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingData, setBookingData] = useState({
    date: '',
    address: '',
    notes: '',
  });

  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const data = await getServiceById(id);
        setService(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id]);

  const onChange = (e) =>
    setBookingData({ ...bookingData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    
    // Check for authentication
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
        setError('Please login to book a service');
        return;
    }

    try {
      await createBooking({ ...bookingData, serviceId: id });
      setBookingSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (err) {
      if (err.response && err.response.status === 401) {
          setError('Session expired. Please login again.');
      } else {
          setError(err.response?.data?.message || err.message);
      }
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  const getImage = (cat) => {
    const map = {
      'Cleaning': 'https://images.unsplash.com/photo-1581578731117-104f2a863a30?auto=format&fit=crop&w=1200&q=80',
      'Plumbing': 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80',
      'Electrical': 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80',
    };
    return map[cat] || 'https://images.unsplash.com/photo-1581578731117-104f2a863a30?auto=format&fit=crop&w=1200&q=80';
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;
  // if (error) return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-red-500">{error}</div>; // Don't block whole page for booking error

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      {/* Back Button */}
      <div className="container mx-auto px-4 mb-6">
        <button onClick={() => navigate(-1)} className="flex items-center text-gray-600 hover:text-primary transition font-medium">
          <FaArrowLeft className="mr-2" /> Back to Services
        </button>
      </div>

      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Service Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Hero Image & Title Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100"
          >
            <div className="h-64 md:h-80 bg-gray-200 relative">
               {/* Mock Image */}
               <img 
                 src={getImage(service.category)} 
                 alt={service.name} 
                 onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/1200x800?text=Service+Image'; }}
                 className="w-full h-full object-cover"
               />
               <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold text-gray-800 uppercase tracking-wide">
                 {service.category}
               </div>
            </div>
            <div className="p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">{service.name}</h1>
                <div className="flex items-center gap-2 bg-yellow-50 text-yellow-600 px-4 py-2 rounded-xl font-bold">
                  <FaStar /> 4.9 (120 reviews)
                </div>
              </div>

              <div className="flex flex-wrap gap-6 text-gray-600 mb-8 border-b border-gray-100 pb-8">
                <div className="flex items-center gap-2">
                  <FaClock className="text-primary" />
                  <span>{service.duration} mins</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaTag className="text-secondary" />
                  <span>Fixed Price</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500" />
                  <span>Satisfaction Guaranteed</span>
                </div>
              </div>

              <h2 className="text-xl font-bold mb-4">About this service</h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-8">
                {service.description}
              </p>

              <h3 className="text-lg font-bold mb-4">What's Included?</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                {['Professional Tools', 'Cleanup included', 'Insured service', 'Experienced Pro'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-600 bg-gray-50 p-3 rounded-lg">
                    <FaCheckCircle className="text-green-500 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Booking Card */}
        <div className="lg:col-span-1">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 md:p-8 rounded-3xl shadow-xl border border-gray-100 sticky top-24"
          >
            <div className="text-center mb-8 pb-8 border-b border-gray-100">
              <p className="text-gray-500 mb-1">Total Price</p>
              <div className="text-4xl font-extrabold text-primary">
                {formatPrice(service.price)}
              </div>
            </div>

            {bookingSuccess ? (
              <div className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-2xl text-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                  <FaCheckCircle />
                </div>
                <h3 className="text-xl font-bold mb-2">Booking Confirmed!</h3>
                <p>Redirecting you to dashboard...</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-sm flex flex-col items-center gap-2">
                        <p className="font-medium">{error}</p>
                        {error.includes('login') && (
                            <button 
                                type="button" 
                                onClick={() => navigate('/login')}
                                className="text-primary hover:underline font-bold"
                            >
                                Login Now
                            </button>
                        )}
                    </div>
                )}
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2 ml-1" htmlFor="date">
                    Date & Time
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <FaCalendarAlt />
                    </div>
                    <input
                      type="datetime-local"
                      name="date"
                      value={bookingData.date}
                      onChange={onChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2 ml-1" htmlFor="address">
                    Address
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-3 flex items-center pointer-events-none text-gray-400">
                      <FaMapMarkerAlt />
                    </div>
                    <textarea
                      name="address"
                      value={bookingData.address}
                      onChange={onChange}
                      rows="2"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                      placeholder="123 Main St, Apt 4B"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2 ml-1" htmlFor="notes">
                    Special Notes (Optional)
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-3 flex items-center pointer-events-none text-gray-400">
                      <FaStickyNote />
                    </div>
                    <textarea
                      name="notes"
                      value={bookingData.notes}
                      onChange={onChange}
                      rows="2"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                      placeholder="Gate code, specific instructions..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-primaryDark text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                >
                  Confirm Booking
                </button>
                
                <p className="text-center text-xs text-gray-400 mt-4">
                  You won't be charged until the job is completed.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
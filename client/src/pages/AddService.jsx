import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createService } from '../api';
import { motion } from 'framer-motion';
import { FaEdit, FaDollarSign, FaClock, FaListAlt, FaArrowLeft } from 'react-icons/fa';

const AddService = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Home Repair', // Default category
    duration: '',
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { name, description, price, category, duration } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createService(formData);
      navigate('/dashboard'); 
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <div className="max-w-2xl mx-auto mb-6">
            <button onClick={() => navigate('/dashboard')} className="flex items-center text-gray-600 hover:text-primary transition font-medium">
            <FaArrowLeft className="mr-2" /> Back to Dashboard
            </button>
        </div>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Add New Service</h1>
            <p className="text-gray-500">Expand your offerings and reach more customers</p>
          </div>
          
          {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm text-center">{error}</div>}
          
          <form onSubmit={onSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2 ml-1" htmlFor="name">
                Service Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <FaEdit />
                </div>
                <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={onChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    placeholder="e.g. Full Home Cleaning"
                    required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2 ml-1" htmlFor="category">
                Category
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <FaListAlt />
                </div>
                <select
                    name="category"
                    value={category}
                    onChange={onChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none appearance-none bg-white"
                >
                    <option value="Home Repair">Home Repair</option>
                    <option value="Cleaning">Cleaning</option>
                    <option value="Beauty">Beauty</option>
                    <option value="Plumbing">Plumbing</option>
                    <option value="Electrical">Electrical</option>
                    <option value="Moving">Moving</option>
                    <option value="Gardening">Gardening</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2 ml-1" htmlFor="price">
                  Price ($)
                </label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <FaDollarSign />
                    </div>
                    <input
                        type="number"
                        name="price"
                        value={price}
                        onChange={onChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                        placeholder="0.00"
                        required
                    />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2 ml-1" htmlFor="duration">
                  Duration (mins)
                </label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <FaClock />
                    </div>
                    <input
                        type="number"
                        name="duration"
                        value={duration}
                        onChange={onChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                        placeholder="60"
                        required
                    />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2 ml-1" htmlFor="description">
                Description
              </label>
              <textarea
                name="description"
                value={description}
                onChange={onChange}
                rows="4"
                className="w-full p-4 rounded-xl border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                placeholder="Describe what this service includes..."
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary to-primaryDark text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Service...' : 'Create Service'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AddService;
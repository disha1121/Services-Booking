import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getMyBookings, getProviderBookings, updateBookingStatus } from '../api';
import { FaCalendarAlt, FaChartBar, FaSignOutAlt, FaUser, FaClipboardList, FaPlus, FaCheckCircle, FaTimesCircle, FaClock } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings');
  const navigate = useNavigate();

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user) return;
      try {
        let data;
        if (user.role === 'provider') {
          try {
            data = await getProviderBookings();
          } catch (e) {
            data = [];
          }
        } else {
          data = await getMyBookings();
        }
        setBookings(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchBookings();
    }
  }, [user]);

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateBookingStatus(id, status);
      const data = await getProviderBookings();
      setBookings(data);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  if (!user) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row pt-16">
      {/* Sidebar */}
      <div className="md:w-64 bg-white border-r border-gray-100 flex-col md:fixed h-full z-10 hidden md:flex">
        <div className="p-6">
           <div className="flex items-center gap-3 mb-8">
             <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary p-0.5">
               <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-primary font-bold text-xl">
                 {user.name.charAt(0)}
               </div>
             </div>
             <div>
               <h3 className="font-bold text-gray-800">{user.name}</h3>
               <p className="text-xs text-gray-500 capitalize">{user.role}</p>
             </div>
           </div>

           <nav className="space-y-2">
             <SidebarItem 
               icon={<FaClipboardList />} 
               label="My Bookings" 
               active={activeTab === 'bookings'} 
               onClick={() => setActiveTab('bookings')}
             />
             <SidebarItem 
               icon={<FaUser />} 
               label="Profile" 
               active={activeTab === 'profile'} 
               onClick={() => setActiveTab('profile')}
             />
             {user.role === 'provider' && (
                <SidebarItem 
                  icon={<FaPlus />} 
                  label="Add Service" 
                  onClick={() => navigate('/add-service')}
                />
             )}
           </nav>
        </div>

        <div className="mt-auto p-6 border-t border-gray-100">
          <button onClick={handleLogout} className="flex items-center gap-3 text-red-500 hover:text-red-700 transition font-medium">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 p-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            {user.role === 'provider' && (
              <Link to="/add-service" className="bg-primary text-white px-6 py-2 rounded-xl shadow-lg hover:bg-primaryDark transition flex items-center gap-2">
                <FaPlus /> Add Service
              </Link>
            )}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard 
              title="Total Bookings" 
              value={bookings.length} 
              icon={<FaCalendarAlt />} 
              color="bg-blue-50 text-blue-600" 
            />
            <StatCard 
              title="Pending" 
              value={bookings.filter(b => b.status === 'pending').length} 
              icon={<FaClock />} 
              color="bg-yellow-50 text-yellow-600" 
            />
            <StatCard 
              title="Completed" 
              value={bookings.filter(b => b.status === 'completed').length} 
              icon={<FaCheckCircle />} 
              color="bg-green-50 text-green-600" 
            />
          </div>

          {/* Bookings Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-800">Recent Bookings</h2>
            </div>
            
            {loading ? (
              <div className="p-12 flex justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            ) : bookings.length === 0 ? (
              <div className="p-12 text-center">
                <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400 text-2xl">
                  <FaClipboardList />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">No bookings yet</h3>
                <p className="text-gray-500">When you book a service, it will appear here.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Service</th>
                      <th className="px-6 py-4">Date & Time</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Amount</th>
                      {user.role === 'provider' && <th className="px-6 py-4">Actions</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {bookings.map((booking) => (
                      <tr key={booking._id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 mr-3">
                              {booking.service?.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">{booking.service?.name}</div>
                              <div className="text-xs text-gray-500">{user.role === 'provider' ? booking.user?.name : booking.provider?.name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {new Date(booking.date).toLocaleString()}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={booking.status} />
                        </td>
                        <td className="px-6 py-4 font-medium text-gray-900">
                          {formatPrice(booking.price)}
                        </td>
                        {user.role === 'provider' && (
                          <td className="px-6 py-4">
                            {booking.status === 'pending' && (
                              <div className="flex gap-2">
                                <button onClick={() => handleStatusUpdate(booking._id, 'confirmed')} className="text-green-600 hover:bg-green-50 p-1 rounded" title="Confirm">
                                  <FaCheckCircle size={18} />
                                </button>
                                <button onClick={() => handleStatusUpdate(booking._id, 'cancelled')} className="text-red-600 hover:bg-red-50 p-1 rounded" title="Reject">
                                  <FaTimesCircle size={18} />
                                </button>
                              </div>
                            )}
                            {booking.status === 'confirmed' && (
                              <button onClick={() => handleStatusUpdate(booking._id, 'completed')} className="text-blue-600 hover:bg-blue-50 px-3 py-1 rounded-full text-xs font-bold border border-blue-200">
                                Mark Done
                              </button>
                            )}
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      active 
        ? 'bg-primary/10 text-primary font-bold' 
        : 'text-gray-600 hover:bg-gray-50'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-gray-500 text-sm">{title}</p>
      <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${styles[status] || 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  );
};

export default Dashboard;
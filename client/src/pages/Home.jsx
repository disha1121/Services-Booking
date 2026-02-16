import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSearch, FaStar, FaShieldAlt, FaBolt, FaUserCheck, FaTools, FaCheckCircle, FaBroom, FaTruck, FaPaintRoller } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-indigo-900 via-primary to-secondary text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <motion.div 
            animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          />
          <motion.div 
            animate={{ y: [0, 30, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 7, repeat: Infinity }}
            className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 text-sm font-semibold tracking-wide">
              ✨ The #1 Marketplace for Local Services
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              Expert Help <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-pink-200">
                When You Need It
              </span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-lg leading-relaxed">
              Connect with verified professionals for cleaning, repairs, and more. 
              Book instantly with confidence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/services" className="px-8 py-4 bg-white text-primary font-bold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center">
                <FaSearch className="mr-2" /> Find a Pro
              </Link>
              <Link to="/register" className="px-8 py-4 bg-transparent border-2 border-white/30 hover:bg-white/10 text-white font-bold rounded-full transition-all duration-300 flex items-center justify-center">
                Become a Provider
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-4 text-sm font-medium text-blue-100">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-indigo-900 bg-gray-300 overflow-hidden">
                     <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p>Trusted by 10k+ happy customers</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            {/* Abstract floating UI cards */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-10 right-10 bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl z-20 w-64"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                  <FaCheckCircle />
                </div>
                <div>
                  <h4 className="font-bold">Booking Confirmed</h4>
                  <p className="text-xs text-blue-100">Just now</p>
                </div>
              </div>
              <div className="h-2 bg-white/20 rounded-full w-full mb-2 overflow-hidden">
                <div className="h-full bg-green-400 w-3/4"></div>
              </div>
              <p className="text-xs">Your plumber is on the way!</p>
            </motion.div>

            <div className="relative z-10 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 shadow-2xl">
              <img src="https://images.unsplash.com/photo-1581578731117-104f2a863a30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Professional" className="rounded-2xl shadow-lg mb-6 w-full object-cover h-80" />
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold">John Cooper</h3>
                  <p className="text-blue-200">Expert Electrician</p>
                </div>
                <div className="flex items-center gap-1 bg-yellow-400 text-indigo-900 px-3 py-1 rounded-full font-bold">
                  <FaStar /> 4.9
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 bg-white -mt-10 relative z-20 container mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center border border-gray-100">
          <StatItem number="10k+" label="Active Users" icon={<FaUserCheck className="text-primary text-2xl" />} />
          <StatItem number="500+" label="Verified Pros" icon={<FaShieldAlt className="text-secondary text-2xl" />} />
          <StatItem number="50k+" label="Bookings Done" icon={<FaCheckCircle className="text-green-500 text-2xl" />} />
          <StatItem number="4.8/5" label="Average Rating" icon={<FaStar className="text-yellow-500 text-2xl" />} />
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Popular Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore our wide range of services provided by verified professionals.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <CategoryCard icon={<FaBroom />} title="Cleaning" color="bg-blue-100 text-blue-600" />
            <CategoryCard icon={<FaTools />} title="Repairs" color="bg-orange-100 text-orange-600" />
            <CategoryCard icon={<FaBolt />} title="Electrical" color="bg-yellow-100 text-yellow-600" />
            <CategoryCard icon={<FaTruck />} title="Moving" color="bg-green-100 text-green-600" />
            <CategoryCard icon={<FaPaintRoller />} title="Painting" color="bg-purple-100 text-purple-600" />
            <CategoryCard icon={<FaShieldAlt />} title="Security" color="bg-red-100 text-red-600" />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600">Get your job done in 3 simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <StepCard 
              number="1" 
              title="Search" 
              desc="Find the service you need from our extensive list."
              image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
            />
            <StepCard 
              number="2" 
              title="Book" 
              desc="Select a date, time, and provider that works for you."
              image="https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
            />
            <StepCard 
              number="3" 
              title="Relax" 
              desc="Sit back while our professional gets the job done."
              image="https://images.unsplash.com/photo-1521791136064-79858cfd7cdc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to transform your home?</h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">Join thousands of satisfied customers who trust ServiceBook for their home needs.</p>
              <Link to="/register" className="inline-block bg-white text-primary font-bold px-10 py-4 rounded-full text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                Get Started Now
              </Link>
            </div>
            {/* Decorative circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full translate-x-1/2 translate-y-1/2"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

const StatItem = ({ number, label, icon }) => (
  <div className="flex flex-col items-center">
    <div className="mb-2 p-3 bg-gray-50 rounded-full">{icon}</div>
    <h3 className="text-3xl font-bold text-gray-900">{number}</h3>
    <p className="text-gray-500 text-sm">{label}</p>
  </div>
);

const CategoryCard = ({ icon, title, color }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 cursor-pointer transition-all text-center group"
  >
    <div className={`w-14 h-14 mx-auto ${color} rounded-full flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <h3 className="font-bold text-gray-800">{title}</h3>
  </motion.div>
);

const StepCard = ({ number, title, desc, image }) => (
  <div className="text-center relative group">
    <div className="relative mb-6 overflow-hidden rounded-2xl shadow-lg h-48 w-full">
      <img src={image} alt={title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
      <div className="absolute top-4 left-4 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg border-2 border-white">
        {number}
      </div>
    </div>
    <h3 className="text-2xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600 px-4">{desc}</p>
  </div>
);

export default Home;
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4 inline-block">
              ServiceBook
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Connecting you with top-rated local professionals for all your home service needs. Fast, reliable, and secure.
            </p>
            <div className="flex space-x-4">
              <SocialIcon icon={<FaFacebook />} />
              <SocialIcon icon={<FaTwitter />} />
              <SocialIcon icon={<FaInstagram />} />
              <SocialIcon icon={<FaLinkedin />} />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <FooterLink to="/" label="Home" />
              <FooterLink to="/services" label="Services" />
              <FooterLink to="/login" label="Login" />
              <FooterLink to="/register" label="Register" />
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Services</h3>
            <ul className="space-y-2">
              <FooterLink to="/services?category=Cleaning" label="Home Cleaning" />
              <FooterLink to="/services?category=Plumbing" label="Plumbing" />
              <FooterLink to="/services?category=Electrical" label="Electrical" />
              <FooterLink to="/services?category=Moving" label="Moving & Storage" />
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li>123 Service Lane, Tech City</li>
              <li>support@servicebook.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} ServiceBook. All rights reserved.
          </p>
          <div className="flex items-center space-x-1 text-gray-500 text-sm">
            <span>Made with</span>
            <FaHeart className="text-red-500" />
            <span>for the community</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }) => (
  <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors duration-300 text-white">
    {icon}
  </a>
);

const FooterLink = ({ to, label }) => (
  <li>
    <Link to={to} className="text-gray-400 hover:text-white transition-colors duration-200 block">
      {label}
    </Link>
  </li>
);

export default Footer;
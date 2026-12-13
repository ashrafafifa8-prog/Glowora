
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
  FaHeart,
  FaArrowRight,
} from "react-icons/fa";
import { motion } from "framer-motion";

function Footer() {
  return (
    <footer className="bg-[#4F3937] text-[#FFF4EF] pt-16 pb-7 px-6">

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-14">

        {/* Brand */}
        <div>
          <motion.h2
            whileHover={{ scale: 1.04 }}
            className="font-serif text-4xl tracking-[0.15em] text-[#F5C8BD]"
          >
            GLOWORA.
          </motion.h2>

          <p className="text-xs tracking-[0.25em] text-[#E6B5AB] mt-2">
            THE AURA OF NATURAL GLOW
          </p>

          <p className="text-sm text-[#E8D4CF] leading-7 mt-6 max-w-xs">
            Celebrate your natural beauty with carefully selected beauty,
            skincare and self-care essentials.
          </p>

          <div className="flex gap-3 mt-6">
            {[FaInstagram, FaFacebookF, FaPinterestP].map((Icon, index) => (
              <motion.a
                key={index}
                href="#"
                whileHover={{ y: -5, scale: 1.12 }}
                className="w-10 h-10 rounded-full bg-[#795957] flex items-center justify-center text-[#FFE8E0] hover:bg-[#C88785] transition-colors cursor-pointer"
                aria-label="Social media"
              >
                <Icon />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-serif text-xl text-[#F5C8BD] mb-6">
            Quick Links
          </h3>
          <div className="flex flex-col gap-4 text-sm text-[#E8D4CF]">
            {[
              ["Home", "/"],
              ["About Us", "/about"],
              ["Shop", "/shop"],
              ["Our Services", "/services"],
              ["Contact", "/contact"],
            ].map(([name, path]) => (
              <Link
                key={name}
                to={path}
                className="flex items-center gap-2 hover:text-[#F5C8BD] hover:translate-x-2 transition-all"
              >
                <FaArrowRight size={10} /> {name}
              </Link>
            ))}
          </div>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="font-serif text-xl text-[#F5C8BD] mb-6">
            Customer Care
          </h3>
          <div className="flex flex-col gap-4 text-sm text-[#E8D4CF]">
            <Link to="/faqs" className="hover:text-[#F5C8BD] transition-colors">
              FAQs
            </Link>
            <Link to="/cart" className="hover:text-[#F5C8BD] transition-colors">
              Shopping Cart
            </Link>
            <Link to="/checkout" className="hover:text-[#F5C8BD] transition-colors">
              Checkout
            </Link>
            <Link to="/privacy-policy" className="hover:text-[#F5C8BD] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-conditions" className="hover:text-[#F5C8BD] transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/reviews" className="hover:text-[#F5C8BD] transition-colors">
  Reviews
</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif text-xl text-[#F5C8BD] mb-6">
            Get in Touch
          </h3>

          <p className="text-sm text-[#E8D4CF] leading-7">
            Have a question about your beauty essentials? We'd love to hear
            from you.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 mt-6 text-sm text-[#F5C8BD] border-b border-[#C88785] pb-2 hover:gap-5 transition-all"
          >
            Contact Us <FaArrowRight />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-[#795957] pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#D9C0BA]">
        <p>© 2026 Glowora. All Rights Reserved.</p>
        <p className="flex items-center gap-2">
          Made with <FaHeart className="text-[#E8A5A0]" /> for beauty lovers.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

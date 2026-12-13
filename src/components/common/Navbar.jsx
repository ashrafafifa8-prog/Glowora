
import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiChevronDown,
  FiMenu,
  FiX,
  FiArrowUpRight,
} from "react-icons/fi";

const categories = [
  "Skincare",
  "Makeup",
  "Haircare",
  "Body Care",
  "Fragrances",
  "Beauty Tools & Accessories",
  "Men's Grooming",
];

function Navbar() {
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FFFDF9]">

      {/* Announcement */}
      <div className="bg-[#704653] px-4 py-2 text-center text-[10px] tracking-[2px] text-white sm:text-xs">
        COMPLIMENTARY SHIPPING ON ORDERS ABOVE RS. 3000
      </div>

      {/* Main Navbar */}
      <div className="mx-auto flex max-w-[1400px] items-center justify-between border-b border-[#EFE5E0] px-5 py-4 md:px-10">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B98489] text-[#A96E78]">
            <span className="font-serif text-2xl italic">G</span>
          </div>

          <div>
            <h1 className="font-serif text-2xl tracking-[3px] text-[#593D46]">
              GLOWORA
            </h1>
            <p className="text-[8px] tracking-[3px] text-[#A98283]">
              BEAUTY BEGINS WITH YOU
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">

          <Link to="/" className="nav-link">Home</Link>

          {/* Categories Dropdown */}
          <div className="relative">
            <button
              onClick={() => setCategoryOpen(!categoryOpen)}
              className="flex cursor-pointer items-center gap-2 text-sm text-[#593D46] transition hover:text-[#B57980]"
            >
              Shop by Categories
              <FiChevronDown
                className={`transition-transform ${
                  categoryOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {categoryOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 top-full mt-6 w-72 border border-[#EFE5E0] bg-white p-3 shadow-xl"
                >
                  {categories.map((category) => (
                    <Link
                      key={category}
                      to="/shop"
                      onClick={() => setCategoryOpen(false)}
                      className="flex items-center justify-between border-b border-[#F4EBE7] px-3 py-3 text-sm text-[#634B50] transition last:border-0 hover:bg-[#FBF1EF] hover:text-[#B57980]"
                    >
                      {category}
                      <FiArrowUpRight />
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/shop" className="nav-link">Shop All</Link>
          <Link to="/about" className="nav-link">Our Story</Link>
          <Link to="/services" className="nav-link">Services</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
        </nav>

        {/* Icons */}
        <div className="hidden items-center gap-5 text-lg text-[#593D46] lg:flex">
          <button aria-label="Search" className="transition hover:text-[#B57980]">
            <FiSearch />
          </button>

          <Link to="/shop" aria-label="Wishlist" className="transition hover:text-[#B57980]">
            <FiHeart />
          </Link>

          <Link to="/contact" aria-label="Account" className="transition hover:text-[#B57980]">
            <FiUser />
          </Link>

          <Link to="/cart" aria-label="Cart" className="transition hover:text-[#B57980]">
            <FiShoppingBag />
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-2xl text-[#593D46] lg:hidden"
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-[#EFE5E0] bg-white lg:hidden"
          >
            <div className="space-y-1 px-6 py-5">

              {[
                ["Home", "/"],
                ["Shop All", "/shop"],
                ["Our Story", "/about"],
                ["Services", "/services"],
                ["Contact", "/contact"],
                ["FAQs", "/faqs"],
              ].map(([name, path]) => (
                <Link
                  key={name}
                  to={path}
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-[#F4EBE7] py-3 text-sm text-[#593D46]"
                >
                  {name}
                </Link>
              ))}

              <button
                onClick={() => setCategoryOpen(!categoryOpen)}
                className="flex w-full items-center justify-between py-3 text-sm text-[#593D46]"
              >
                Shop by Categories
                <FiChevronDown />
              </button>

              {categoryOpen && (
                <div className="space-y-1 pl-4">
                  {categories.map((category) => (
                    <Link
                      key={category}
                      to="/shop"
                      onClick={() => {
                        setMobileOpen(false);
                        setCategoryOpen(false);
                      }}
                      className="block py-2 text-xs text-[#9A7076]"
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              )}

              <div className="flex gap-6 pt-4 text-xl text-[#704653]">
                <Link to="/shop" onClick={() => setMobileOpen(false)}><FiSearch /></Link>
                <Link to="/shop" onClick={() => setMobileOpen(false)}><FiHeart /></Link>
                <Link to="/contact" onClick={() => setMobileOpen(false)}><FiUser /></Link>
                <Link to="/cart" onClick={() => setMobileOpen(false)}><FiShoppingBag /></Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;

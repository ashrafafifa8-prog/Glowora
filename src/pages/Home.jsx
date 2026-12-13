
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FiArrowRight,
  FiHeart,
  FiShoppingBag,
  FiStar,
  FiInstagram,
  FiGrid,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiAward,
  FiCheckCircle,
  FiShield,
  FiTruck,
} from "react-icons/fi";

// IMAGE FALLBACK
const fallbackImage =
  "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80";

function BeautyImage({ src, alt, className }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={(e) => {
        if (e.currentTarget.src !== fallbackImage) {
          e.currentTarget.src = fallbackImage;
        }
      }}
      className={className}
    />
  );
}

// CATEGORIES
const categories = [
  {
    name: "Skincare",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85",
    description: "Care for your natural glow",
  },
  {
    name: "Makeup",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85",
    description: "Express your beauty",
  },
  {
    name: "Haircare",
    image:
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=700&q=85",
    description: "Love your every strand",
  },
  {
    name: "Body Care",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85",
    description: "A little care for yourself",
  },
  {
    name: "Fragrances",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=85",
    description: "Leave a lasting impression",
  },
  {
    name: "Beauty Tools",
    image:
      "https://images.unsplash.com/photo-1631214540242-9c0f8e3b6a7a?auto=format&fit=crop&w=700&q=85",
    description: "Your beauty essentials",
  },
  {
    name: "Men's Grooming",
    image:
      "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=700&q=85",
    description: "Everyday grooming essentials",
  },
];

// PRODUCTS
const products = [
  {
    name: "Hydrating Face Serum",
    category: "SKINCARE",
    price: "Rs. 2,499",
    oldPrice: "Rs. 2,999",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Luxury Makeup Set",
    category: "MAKEUP",
    price: "Rs. 3,499",
    oldPrice: "Rs. 3,999",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Nourishing Hair Oil",
    category: "HAIRCARE",
    price: "Rs. 1,899",
    oldPrice: "Rs. 2,299",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Signature Perfume",
    category: "FRAGRANCE",
    price: "Rs. 4,299",
    oldPrice: "Rs. 4,799",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=85",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

// CATEGORY SECTION
function CategorySection() {
  const [showAll, setShowAll] = useState(false);
  const categorySliderRef = useRef(null);

  // AUTOMATIC CATEGORY SLIDER
  useEffect(() => {
    const slider = categorySliderRef.current;

    if (!slider) return;

    const interval = setInterval(() => {
      const maxScroll = slider.scrollWidth - slider.clientWidth;

      if (slider.scrollLeft >= maxScroll - 5) {
        slider.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        slider.scrollBy({
          left: 200,
          behavior: "smooth",
        });
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // MANUAL ARROWS
  const scrollCategories = (direction) => {
    if (!categorySliderRef.current) return;

    categorySliderRef.current.scrollBy({
      left: direction * 260,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-[#FFFDF9] px-4 py-20 md:px-8 lg:px-12">

      {/* HEADING */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 0.7 }}
        className="mb-10 text-center"
      >
        <p className="mb-3 text-xs font-semibold tracking-[4px] text-[#B57980]">
          EXPLORE OUR COLLECTION
        </p>

        <h2 className="font-serif text-4xl text-[#593D46] md:text-5xl">
          Shop By Category
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#8F777A]">
          Everything you need to feel confident, look beautiful and
          celebrate your unique glow.
        </p>
      </motion.div>

      {/* CATEGORY SLIDER */}
      <div className="mx-auto flex w-full max-w-[1500px] items-center gap-2 md:gap-4">

        {/* LEFT ARROW */}
        <button
          type="button"
          onClick={() => scrollCategories(-1)}
          aria-label="Scroll categories left"
          className="z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#E8C8C5] bg-white text-[#704653] shadow-sm transition hover:border-[#704653] hover:bg-[#704653] hover:text-white md:h-12 md:w-12"
        >
          <FiChevronLeft size={23} />
        </button>

        {/* SLIDER */}
        <div
          ref={categorySliderRef}
          className="category-slider min-w-0 flex-1 overflow-x-auto overflow-y-hidden scroll-smooth"
        >
          <div className="flex w-max items-start gap-5 px-2 py-6 md:gap-8 md:px-3">

            {categories.map((category) => (
              <Link
                to="/shop"
                key={category.name}
                className="group/item w-[132px] flex-shrink-0 text-center md:w-[190px]"
              >
                <div className="mx-auto h-[124px] w-[124px] rounded-full border-[5px] border-[#F5E5E0] bg-[#F8EAE5] p-1.5 shadow-[0_8px_25px_rgba(89,61,70,0.10)] transition-all duration-500 group-hover/item:border-[#B57980] group-hover/item:shadow-[0_12px_30px_rgba(181,121,128,0.22)] md:h-[180px] md:w-[180px]">

                  <div className="h-full w-full overflow-hidden rounded-full">
                    <BeautyImage
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full rounded-full object-cover transition-transform duration-700 group-hover/item:scale-110"
                    />
                  </div>
                </div>

                <h3 className="mt-4 whitespace-nowrap font-serif text-base text-[#593D46] transition-colors duration-300 group-hover/item:text-[#B57980] md:text-lg">
                  {category.name}
                </h3>

                <p className="mt-1 text-[10px] tracking-wide text-[#9B8586] md:text-xs">
                  Explore Collection
                </p>
              </Link>
            ))}

            {/* VIEW ALL */}
            <button
              type="button"
              onClick={() => setShowAll((current) => !current)}
              aria-expanded={showAll}
              className="group flex w-[132px] flex-shrink-0 flex-col items-center text-center md:w-[190px]"
            >
              <div className="flex h-[124px] w-[124px] items-center justify-center rounded-full border-[5px] border-[#E8C8C5] bg-[#F8EAE5] text-[#704653] shadow-[0_8px_25px_rgba(89,61,70,0.10)] transition-all duration-500 group-hover:border-[#704653] group-hover:bg-[#704653] group-hover:text-white md:h-[180px] md:w-[180px]">
                {showAll ? <FiX size={34} /> : <FiGrid size={34} />}
              </div>

              <h3 className="mt-4 whitespace-nowrap font-serif text-base text-[#593D46] transition-colors group-hover:text-[#B57980] md:text-lg">
                {showAll ? "Show Less" : "View All"}
              </h3>

              <p className="mt-1 whitespace-nowrap text-[10px] tracking-wide text-[#9B8586] md:text-xs">
                {showAll ? "Close Collections" : "All Categories"}
              </p>
            </button>
          </div>
        </div>

        {/* RIGHT ARROW */}
        <button
          type="button"
          onClick={() => scrollCategories(1)}
          aria-label="Scroll categories right"
          className="z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#E8C8C5] bg-white text-[#704653] shadow-sm transition hover:border-[#704653] hover:bg-[#704653] hover:text-white md:h-12 md:w-12"
        >
          <FiChevronRight size={23} />
        </button>
      </div>

      {/* EXPANDED CATEGORIES */}
      {showAll && (
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-12 max-w-7xl border-t border-[#EEDFDA] px-2 pt-12 md:px-4"
        >
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-semibold tracking-[4px] text-[#B57980]">
              FIND YOUR FAVORITES
            </p>

            <h3 className="font-serif text-3xl text-[#593D46] md:text-4xl">
              All Beauty Collections
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -7 }}
                className="group overflow-hidden rounded-2xl border border-[#F0E1DC] bg-white shadow-sm transition hover:shadow-xl"
              >
                <Link to="/shop" className="block">
                  <div className="h-64 overflow-hidden">
                    <BeautyImage
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-5">
                    <h4 className="font-serif text-xl text-[#593D46]">
                      {category.name}
                    </h4>

                    <p className="mt-2 text-sm text-[#9B8586]">
                      {category.description}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#B57980]">
                      EXPLORE NOW <FiArrowRight />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      <style>{`
        .category-slider {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .category-slider::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}

// HOME PAGE
function Home() {
  return (
    <div className="overflow-hidden bg-[#FFFDF9] text-[#593D46]">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[650px] items-center bg-cover bg-center px-6 py-24 md:min-h-[750px] md:px-16 lg:px-24"
        style={{
          backgroundImage: "url('/bgimage.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 1 }}
          className="relative z-10 max-w-2xl text-white"
        >
          <p className="mb-5 text-xs font-semibold tracking-[5px] md:text-sm">
            DISCOVER THE BEAUTY OF YOU
          </p>

          <h1 className="mb-6 font-serif text-5xl leading-tight md:text-7xl lg:text-8xl">
            Beauty That
            <br />
            Feels Like You.
          </h1>

          <p className="mb-9 max-w-lg text-base leading-8 text-white/90 md:text-lg">
            Discover your natural glow with beauty and skincare essentials
            designed to make you feel confident, beautiful and unique.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/shop"
              className="bg-[#B57980] px-9 py-4 text-sm font-semibold tracking-wider text-white transition duration-300 hover:bg-[#704653]"
            >
              SHOP NOW <FiArrowRight className="ml-2 inline" />
            </Link>

            <Link
              to="/about"
              className="border border-white px-9 py-4 text-sm font-semibold tracking-wider text-white transition duration-300 hover:bg-white hover:text-[#704653]"
            >
              OUR STORY
            </Link>
          </div>
        </motion.div>

        <div className="absolute bottom-8 right-8 z-10 hidden text-right text-white md:block">
          <p className="font-serif text-3xl italic">Glow naturally.</p>
          <p className="mt-1 text-xs tracking-[3px]">FEEL BEAUTIFUL</p>
        </div>
      </section>

      {/* FEATURES BAR */}
      <section className="border-b border-[#EEDFDA] bg-[#FFF9F5] px-5 py-7">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 text-center md:grid-cols-4">
          {[
            { title: "Premium Quality", icon: <FiAward /> },
            { title: "100% Authentic", icon: <FiCheckCircle /> },
            { title: "Secure Payments", icon: <FiShield /> },
            { title: "Nationwide Delivery", icon: <FiTruck /> },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-center gap-3 text-[#704653]"
            >
              <span className="text-xl text-[#B57980]">
                {item.icon}
              </span>

              <p className="text-xs font-semibold tracking-wider md:text-sm">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <CategorySection />

      {/* BEST SELLERS */}
      <section className="bg-[#F8EFEB] px-6 py-20 md:px-16 lg:px-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-[4px] text-[#B57980]">
                CUSTOMER FAVORITES
              </p>

              <h2 className="font-serif text-4xl md:text-5xl">
                Our Best Sellers
              </h2>

              <p className="mt-3 text-sm text-[#8F777A]">
                Your favorite beauty essentials, all in one place.
              </p>
            </div>

            <Link
              to="/shop"
              className="border-b border-[#704653] pb-2 text-sm font-semibold transition hover:text-[#B57980]"
            >
              VIEW ALL PRODUCTS <FiArrowRight className="ml-2 inline" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-7">
            {products.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group overflow-hidden bg-[#FFFDF9] shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <BeautyImage
                    src={product.image}
                    alt={product.name}
                    className="h-56 w-full object-cover transition duration-700 group-hover:scale-110 md:h-80"
                  />

                  <span className="absolute left-3 top-3 bg-white px-3 py-2 text-[9px] font-semibold tracking-wider md:text-[10px]">
                    BESTSELLER
                  </span>

                  <button
                    type="button"
                    aria-label="Add to wishlist"
                    className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#704653] transition hover:bg-[#B57980] hover:text-white"
                  >
                    <FiHeart />
                  </button>

                  <Link
                    to="/cart"
                    className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 translate-y-5 items-center justify-center gap-2 whitespace-nowrap bg-[#704653] px-5 py-3 text-[10px] font-semibold tracking-wider text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 hover:bg-[#B57980] md:text-xs"
                  >
                    <FiShoppingBag />
                    ADD TO CART
                  </Link>
                </div>

                <div className="p-4 md:p-5">
                  <p className="text-[9px] font-semibold tracking-[2px] text-[#B57980] md:text-[10px]">
                    {product.category}
                  </p>

                  <h3 className="mt-2 font-serif text-sm text-[#593D46] md:text-lg">
                    {product.name}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#593D46] md:text-base">
                      {product.price}
                    </span>

                    <span className="text-xs text-[#A99595] line-through">
                      {product.oldPrice}
                    </span>
                  </div>

                  <Link
                    to="/shop"
                    className="mt-5 flex items-center justify-center gap-2 border border-[#704653] py-3 text-[10px] font-semibold tracking-wider text-[#704653] transition duration-300 hover:bg-[#704653] hover:text-white md:text-xs"
                  >
                    VIEW DETAILS <FiArrowRight />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="grid md:grid-cols-2">
        <div className="min-h-[400px] overflow-hidden">
          <BeautyImage
            src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85"
            alt="Glowora skincare collection"
            className="h-full min-h-[400px] w-full object-cover transition duration-700 hover:scale-105"
          />
        </div>

        <div className="flex flex-col justify-center bg-[#FFF9F5] px-8 py-16 md:px-16 lg:px-24">
          <p className="mb-4 text-xs font-semibold tracking-[4px] text-[#B57980]">
            THE GLOWORA EXPERIENCE
          </p>

          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            Beauty Is More
            <br />
            Than Appearance.
          </h2>

          <p className="mt-7 text-sm leading-8 text-[#8F777A]">
            At Glowora, we believe beauty begins with self-care. Our
            collection brings together beauty and grooming essentials
            that make your everyday routine feel special.
          </p>

          <p className="mt-4 text-sm leading-8 text-[#8F777A]">
            From skincare to fragrances, discover products that help
            you express your personality and feel your best.
          </p>

          <Link
            to="/about"
            className="mt-8 inline-flex w-fit items-center gap-3 border-b border-[#704653] pb-2 text-sm font-semibold transition hover:text-[#B57980]"
          >
            DISCOVER OUR STORY <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* PROMOTIONAL SECTION */}
      <section className="relative overflow-hidden bg-[#704653] px-6 py-20 text-white md:px-16 lg:px-24">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10"></div>
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10"></div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-4 text-xs font-semibold tracking-[4px] text-[#E8C8C5]">
              YOUR DAILY DOSE OF SELF-LOVE
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              Make Every Day
              <br />
              A Beauty Day.
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-white/75">
              Create your own beauty ritual with carefully selected
              essentials for your skin, hair and everyday lifestyle.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 bg-white px-8 py-4 text-sm font-semibold text-[#704653] transition hover:bg-[#E8C8C5]"
            >
              EXPLORE COLLECTION <FiArrowRight />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden"
          >
            <BeautyImage
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=85"
              alt="Beauty collection"
              className="h-[350px] w-full object-cover md:h-[450px]"
            />
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="px-6 py-20 text-center md:px-16">
        <p className="mb-4 text-xs font-semibold tracking-[4px] text-[#B57980]">
          KIND WORDS
        </p>

        <h2 className="font-serif text-4xl md:text-5xl">
          Love From Our Customers
        </h2>

        <div className="mx-auto mt-10 max-w-3xl">
          <div className="flex justify-center gap-2 text-[#C69A70]">
            {[1, 2, 3, 4, 5].map((star) => (
              <FiStar key={star} fill="currentColor" />
            ))}
          </div>

          <p className="mt-7 font-serif text-xl italic leading-9 text-[#704653] md:text-2xl">
            "A beautiful shopping experience! I love the collection
            and the elegant way everything is presented. Glowora
            makes self-care feel extra special."
          </p>

          <p className="mt-7 text-sm font-semibold tracking-wider">
            A HAPPY CUSTOMER
          </p>

          <p className="mt-1 text-xs text-[#9B8586]">
            GLOWORA COMMUNITY
          </p>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-[#F8EFEB] px-6 py-20 text-center">
        <div className="mx-auto max-w-2xl">
          <FiInstagram className="mx-auto mb-5 text-3xl text-[#B57980]" />

          <p className="mb-3 text-xs font-semibold tracking-[4px] text-[#B57980]">
            STAY CONNECTED
          </p>

          <h2 className="font-serif text-4xl md:text-5xl">
            A Little More Glow?
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#8F777A]">
            Subscribe to our newsletter for beauty inspiration,
            new arrivals and exclusive offers.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing to Glowora!");
              e.target.reset();
            }}
            className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="min-w-0 flex-1 border border-[#E5D1CC] bg-white px-5 py-4 text-sm outline-none focus:border-[#B57980]"
            />

            <button
              type="submit"
              className="bg-[#704653] px-8 py-4 text-xs font-semibold tracking-wider text-white transition hover:bg-[#B57980]"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Home;

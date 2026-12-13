
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiHeart,
  FiShoppingBag,
  FiSearch,
  FiStar,
  FiSliders,
  FiPlus,
} from "react-icons/fi";

const categories = [
  { name: "Skincare", subtitle: "Your skin, but better", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
  { name: "Makeup", subtitle: "Color your confidence", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600" },
  { name: "Haircare", subtitle: "Love every strand", image:  "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600" },
  { name: "Body Care", subtitle: "A moment for yourself", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
  { name: "Fragrances", subtitle: "Leave a lasting impression", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600" },
  { name: "Beauty Tools", subtitle: "Your beauty essentials", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600" },
  { name: "Men's Grooming", subtitle: "Everyday grooming, elevated", image: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=600" },
];

const products = [
  // SKINCARE
  { id: 1, name: "Hydra Glow Face Serum", category: "Skincare", price: 1850, oldPrice: 2200, rating: 4.9, tag: "BESTSELLER", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700" },
  { id: 2, name: "Vitamin C Brightening Cream", category: "Skincare", price: 2100, oldPrice: 2600, rating: 4.8, tag: "20% OFF", image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700" },
  { id: 3, name: "Daily Gentle Face Cleanser", category: "Skincare", price: 1250, oldPrice: 1500, rating: 4.7, tag: "POPULAR", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=700" },
  { id: 4, name: "Rose Water Face Mist", category: "Skincare", price: 950, oldPrice: 1200, rating: 4.8, tag: "NEW", image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700" },

  // MAKEUP
  { id: 5, name: "Velvet Matte Lipstick", category: "Makeup", price: 1200, oldPrice: 1500, rating: 4.9, tag: "BESTSELLER", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=700" },
  { id: 6, name: "Flawless Finish Foundation", category: "Makeup", price: 1950, oldPrice: 2300, rating: 4.8, tag: "POPULAR", image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=700" },
  { id: 7, name: "Everyday Nude Eyeshadow", category: "Makeup", price: 1650, oldPrice: 1900, rating: 4.7, tag: "NEW", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=700" },
  { id: 8, name: "Silky Touch Blush Palette", category: "Makeup", price: 1450, oldPrice: 1750, rating: 4.8, tag: "20% OFF", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700" },

  // HAIRCARE
  { id: 9, name: "Nourishing Argan Hair Oil", category: "Haircare", price: 1450, oldPrice: 1800, rating: 4.8, tag: "BESTSELLER", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=700" },
  { id: 10, name: "Repair & Shine Shampoo", category: "Haircare", price: 1350, oldPrice: 1600, rating: 4.7, tag: "POPULAR", image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=700" },
  { id: 11, name: "Silky Smooth Hair Mask", category: "Haircare", price: 1750, oldPrice: 2100, rating: 4.9, tag: "NEW", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700&sat=-30" },
  { id: 12, name: "Daily Leave-In Conditioner", category: "Haircare", price: 1150, oldPrice: 1400, rating: 4.6, tag: "20% OFF", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=700" },

  // BODY CARE
 

{ 
  id: 13,
  name: "Velvet Rose Body Lotion",
  category: "Body Care",
  price: 1600,
  oldPrice: 1900,
  rating: 4.9,
  tag: "BESTSELLER",
  image: "https://82e.com/cdn/shop/files/Saffron.png?v=1738056377"
},

{
  id: 14,
  name: "Vanilla Body Butter",
  category: "Body Care",
  price: 1850,
  oldPrice: 2200,
  rating: 4.8,
  tag: "POPULAR",
  image: "https://kblcosmetics.com/cdn/shop/articles/body-butter_1200x1200.png?v=1754425340"
},

{
  id: 15,
  name: "Refreshing Body Wash",
  category: "Body Care",
  price: 1050,
  oldPrice: 1300,
  rating: 4.7,
  tag: "NEW",
  image: "https://images.squarespace-cdn.com/content/v1/5f10bb774c5a0a571d1ad638/07665db1-7114-46a8-b931-73bb7ad6f5bd/Shot%2B10.jpg"
},

{
  id: 16,
  name: "Exfoliating Body Scrub",
  category: "Body Care",
  price: 1350,
  oldPrice: 1650,
  rating: 4.8,
  tag: "20% OFF",
  image: "https://www.thebodydeli.com/cdn/shop/files/eucalyptusRosemaryscrub1_1024x1024.jpg?v=1710890450"
},



  // FRAGRANCES
  { id: 17, name: "Bloom Floral Eau de Parfum", category: "Fragrances", price: 2800, oldPrice: 3200, rating: 4.9, tag: "BESTSELLER", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=700" },
  { id: 18, name: "Midnight Oud Perfume", category: "Fragrances", price: 3500, oldPrice: 4000, rating: 4.8, tag: "POPULAR", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700" },
  { id: 19, name: "Rose Mist Body Fragrance", category: "Fragrances", price: 1750, oldPrice: 2100, rating: 4.7, tag: "NEW", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700" },
  { id: 20, name: "Amber Elegance Perfume", category: "Fragrances", price: 3100, oldPrice: 3600, rating: 4.9, tag: "20% OFF", image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=700" },

  // BEAUTY TOOLS
  { id: 21, name: "Professional Makeup Brush Set", category: "Beauty Tools", price: 1950, oldPrice: 2300, rating: 4.8, tag: "BESTSELLER", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700" },
  { id: 22, name: "Rose Gold Beauty Blender", category: "Beauty Tools", price: 650, oldPrice: 850, rating: 4.7, tag: "POPULAR", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=700&sat=-40" },
  { id: 23, name: "Luxury Makeup Organizer", category: "Beauty Tools", price: 1550, oldPrice: 1850, rating: 4.8, tag: "NEW", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700" },
  { id: 24, name: "Facial Massage Roller", category: "Beauty Tools", price: 1100, oldPrice: 1400, rating: 4.9, tag: "20% OFF", image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=700" },

  // MEN'S GROOMING
  { id: 25, name: "Complete Grooming Kit", category: "Men's Grooming", price: 2600, oldPrice: 3000, rating: 4.9, tag: "BESTSELLER", image: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=700" },
  { id: 26, name: "Daily Face & Beard Wash", category: "Men's Grooming", price: 1150, oldPrice: 1400, rating: 4.7, tag: "POPULAR", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700" },
  { id: 27, name: "Premium Beard Oil", category: "Men's Grooming", price: 1350, oldPrice: 1650, rating: 4.8, tag: "NEW", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=700&sat=-50" },
  { id: 28, name: "Fresh Active Deodorant", category: "Men's Grooming", price: 950, oldPrice: 1200, rating: 4.6, tag: "20% OFF", image: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=700" },
];

const money = (amount) => `Rs. ${amount.toLocaleString("en-PK")}`;

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [wishlist, setWishlist] = useState([]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "All Products") {
      result = result.filter((item) => item.category === activeCategory);
    }

    if (search.trim()) {
      result = result.filter((item) =>
        `${item.name} ${item.category}`.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [activeCategory, search, sort]);

  const toggleWishlist = (id) => {
    setWishlist((old) =>
      old.includes(id) ? old.filter((item) => item !== id) : [...old, id]
    );
  };

  return (
    <main className="bg-[#FFFDF9] text-[#593D46] min-h-screen">

      {/* PREMIUM HERO */}
      <section className="bg-[#35232D] text-[#FFFDF9] overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#704653] opacity-20 blur-[100px]" />

        <div className="max-w-[1400px] mx-auto px-5 md:px-12 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center relative">
          <div className="max-w-xl">
            <p className="text-[#D7A9A7] uppercase tracking-[5px] text-[10px] mb-7">
              The Glowora Beauty Edit
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[1.08]">
              Beauty begins
              <span className="block italic text-[#D7A9A7]">with you.</span>
            </h1>

            <p className="text-white/65 text-sm leading-7 max-w-md mt-7">
              A thoughtfully curated world of skincare, makeup and everyday
              beauty essentials. Find the little things that make you glow.
            </p>

            <a href="#shop-products" className="inline-flex items-center gap-4 mt-9 border border-[#D7A9A7] px-7 py-4 text-[10px] tracking-[3px] uppercase hover:bg-[#D7A9A7] hover:text-[#35232D] transition">
              Explore the collection <FiArrowRight />
            </a>

            <div className="flex gap-8 mt-12 pt-7 border-t border-white/15">
              <div>
                <p className="font-serif text-2xl">28+</p>
                <p className="text-[9px] tracking-[2px] uppercase text-white/50 mt-1">Beauty Finds</p>
              </div>
              <div>
                <p className="font-serif text-2xl">07</p>
                <p className="text-[9px] tracking-[2px] uppercase text-white/50 mt-1">Collections</p>
              </div>
              <div>
                <p className="font-serif text-2xl">100%</p>
                <p className="text-[9px] tracking-[2px] uppercase text-white/50 mt-1">Glow Goals</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-lg md:ml-auto w-full">
            <div className="pt-10">
              <img
                src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"
                alt="Skincare collection"
                className="w-full h-56 md:h-72 object-cover"
              />
              <p className="text-[9px] tracking-[3px] uppercase text-[#D7A9A7] mt-3">Skin rituals</p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700"
                alt="Makeup collection"
                className="w-full h-56 md:h-72 object-cover"
              />
              <p className="text-[9px] tracking-[3px] uppercase text-[#D7A9A7] mt-3">Beauty essentials</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROMISE STRIP */}
      <div className="border-b border-[#EDE3DF] bg-[#F8EFEB]">
        <div className="max-w-[1400px] mx-auto px-5 md:px-12 py-4 flex flex-wrap justify-center md:justify-between gap-4 text-[9px] md:text-[10px] tracking-[2px] uppercase text-[#704653]">
          <span>✦ Curated Beauty Essentials</span>
          <span>✦ Everyday Beauty, Elevated</span>
          <span>✦ Your Glow, Your Way</span>
        </div>
      </div>

      {/* CATEGORY COLLECTIONS */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-12 py-16 md:py-20">
        <div className="flex justify-between items-end gap-4 mb-8">
          <div>
            <p className="text-[10px] tracking-[4px] uppercase text-[#B57980] mb-3">Find your favorites</p>
            <h2 className="font-serif text-3xl md:text-4xl">Explore Collections</h2>
          </div>
          <button
            onClick={() => setActiveCategory("All Products")}
            className="hidden sm:flex items-center gap-2 text-[10px] uppercase tracking-[2px] border-b border-[#B57980] pb-2"
          >
            View all <FiArrowRight />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {categories.map((category, index) => (
            <button
              key={category.name}
              onClick={() => {
                setActiveCategory(category.name);
                document.getElementById("shop-products")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-left group"
            >
              <div className="overflow-hidden bg-[#F8EFEB] aspect-[4/5]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>
              <p className="font-serif text-base mt-3 group-hover:text-[#B57980] transition">{category.name}</p>
              <p className="text-[9px] text-[#A28C8D] mt-1">{category.subtitle}</p>
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCT COLLECTION */}
      <section id="shop-products" className="bg-[#FAF5F1] py-16 md:py-20 scroll-mt-20">
        <div className="max-w-[1400px] mx-auto px-5 md:px-12">

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div>
              <p className="text-[10px] tracking-[4px] uppercase text-[#B57980] mb-3">The beauty shelf</p>
              <h2 className="font-serif text-3xl md:text-5xl">
                {activeCategory === "All Products" ? "All the Good Things." : activeCategory}
              </h2>
              <p className="text-xs text-[#A28C8D] mt-3">
                {filteredProducts.length} beautiful finds to explore
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A28C8D]" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Find your beauty..."
                  className="bg-white border border-[#E9DDD8] pl-11 pr-4 py-3 text-xs outline-none w-full sm:w-64 focus:border-[#B57980]"
                />
              </div>

              <div className="relative">
                <FiSliders className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A28C8D]" />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="bg-white border border-[#E9DDD8] pl-10 pr-8 py-3 text-xs outline-none w-full sm:w-48 appearance-none"
                >
                  <option value="featured">Featured</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* FILTER BUTTONS */}
          <div className="flex gap-2 overflow-x-auto pb-5 mb-8">
            {["All Products", ...categories.map((category) => category.name)].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 px-5 py-3 text-[9px] tracking-[1.5px] uppercase transition ${
                  activeCategory === category
                    ? "bg-[#704653] text-white"
                    : "bg-white text-[#704653] hover:bg-[#EAD8D4]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* PRODUCT GRID */}
          {filteredProducts.length ? (
            <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">
              {filteredProducts.map((product, index) => (
                <motion.article
                  layout
                  key={product.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: (index % 4) * 0.05 }}
                  className="group"
                >
                  <div className="relative overflow-hidden bg-[#EEE5E0]">
                    <Link to={`/product/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition duration-700"
                      />
                    </Link>

                    <span className="absolute top-3 left-3 bg-[#FFFDF9] px-3 py-2 text-[8px] tracking-[1.5px] text-[#704653]">
                      {product.tag}
                    </span>

                    <button
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Toggle wishlist"
                      className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FFFDF9] flex items-center justify-center transition ${
                        wishlist.includes(product.id) ? "text-red-500" : "text-[#704653]"
                      }`}
                    >
                      <FiHeart className={wishlist.includes(product.id) ? "fill-current" : ""} />
                    </button>

                    <Link
                      to="/cart"
                      className="absolute bottom-3 left-3 right-3 flex justify-center items-center gap-2 py-3 bg-[#704653] text-white text-[9px] tracking-[2px] uppercase opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300"
                    >
                      <FiShoppingBag /> Add to Cart
                    </Link>
                  </div>

                  <div className="pt-4">
                    <p className="text-[9px] tracking-[2px] uppercase text-[#B57980] mb-2">{product.category}</p>
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-serif text-base md:text-lg leading-snug hover:text-[#B57980] transition">
                        {product.name}
                      </h3>
                    </Link>

                    <div className="flex items-center gap-1 text-[#B57980] text-[10px] mt-2">
                      <FiStar className="fill-current" />
                      <span>{product.rating}</span>
                    </div>

                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      <span className="text-xs font-semibold">{money(product.price)}</span>
                      <span className="text-[10px] text-[#B9A7A5] line-through">{money(product.oldPrice)}</span>
                    </div>

                    <Link
                      to={`/product/${product.id}`}
                      className="inline-flex items-center gap-2 text-[9px] tracking-[2px] uppercase border-b border-[#B57980] pb-1 mt-4 hover:text-[#B57980]"
                    >
                      View Details <FiArrowRight />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <div className="py-20 text-center">
              <p className="font-serif text-2xl">No beauty finds here yet.</p>
              <p className="text-xs text-[#A28C8D] mt-3">Try another search or category.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All Products");
                }}
                className="mt-6 bg-[#704653] text-white px-6 py-3 text-[10px] uppercase tracking-widest"
              >
                Clear Filters
              </button>
            </div>
          )}

          <div className="text-center mt-14">
            <p className="text-[9px] tracking-[3px] uppercase text-[#A28C8D]">
              You are viewing {filteredProducts.length} of {products.length} products
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM EDITORIAL BANNER */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-12 py-16 md:py-24">
        <div className="bg-[#EDE0DA] grid md:grid-cols-2 items-center overflow-hidden">
          <div className="px-7 md:px-14 py-12 md:py-16">
            <p className="text-[10px] tracking-[4px] uppercase text-[#A66D78] mb-5">A note from Glowora</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Make room for
              <span className="block italic text-[#A66D78]">a little glow.</span>
            </h2>
            <p className="text-sm text-[#806B6D] leading-7 mt-5 max-w-sm">
              Beauty is not about changing who you are. It is about celebrating every version of you.
            </p>
            <Link to="/" className="inline-flex items-center gap-3 mt-8 text-[10px] tracking-[2px] uppercase border-b border-[#704653] pb-2">
              Discover Glowora <FiArrowRight />
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=1000"
            alt="Glowora beauty collection"
            className="w-full h-72 md:h-full min-h-[350px] object-cover"
          />
        </div>
      </section>

    </main>
  );
}

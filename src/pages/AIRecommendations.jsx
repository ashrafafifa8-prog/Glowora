
import React, { useState } from "react";
import { FaReact } from "react-icons/fa";
import {
  FiHeart,
  FiArrowRight,
  FiSearch,
} from "react-icons/fi";

const products = [
  {
    id: 1,
    name: "Hydrating Face Serum",
    price: 2499,
    category: "Skincare",
    skinTypes: ["Dry", "Normal", "Combination"],
    concerns: ["Dryness", "Hydration"],
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
    description: "Deep hydration for soft and glowing skin.",
  },
  {
    id: 2,
    name: "Luxury Makeup Set",
    price: 3499,
    category: "Makeup",
    skinTypes: ["All"],
    concerns: ["Makeup"],
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
    description: "Everything you need for your everyday beauty look.",
  },
  {
    id: 3,
    name: "Nourishing Hair Oil",
    price: 1899,
    category: "Haircare",
    skinTypes: ["All"],
    concerns: ["Hair Care", "Dryness"],
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600",
    description: "Nourish your hair with a smooth and healthy feel.",
  },
  {
    id: 4,
    name: "Signature Perfume",
    price: 4299,
    category: "Fragrances",
    skinTypes: ["All"],
    concerns: ["Fragrance"],
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600",
    description: "A beautiful fragrance for every occasion.",
  },
];

const AIRecommendations = () => {
  const [skinType, setSkinType] = useState("Dry");
  const [concern, setConcern] = useState("Dryness");
  const [category, setCategory] = useState("All");
  const [budget, setBudget] = useState("3000");

  const [showResults, setShowResults] = useState(false);
  const [recommended, setRecommended] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const getRecommendations = (e) => {
    e.preventDefault();

    const result = products.filter((product) => {
      const skinMatch =
        product.skinTypes.includes("All") ||
        product.skinTypes.includes(skinType);

      const concernMatch =
        product.concerns.includes(concern) ||
        concern === "General Beauty";

      const categoryMatch =
        category === "All" || product.category === category;

      const budgetMatch = product.price <= Number(budget);

      return (
        skinMatch &&
        concernMatch &&
        categoryMatch &&
        budgetMatch
      );
    });

    setRecommended(result);
    setShowResults(true);
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9]">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[470px] items-center justify-center overflow-hidden bg-cover bg-center px-5 py-24"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=1800')",
        }}
      >
        <div className="absolute inset-0 bg-[#38252B]/65"></div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-white/15 text-4xl text-white backdrop-blur-md">
            <FaReact />
          </div>

          <p className="text-xs font-semibold tracking-[5px] text-[#F2C7C2]">
            GLOWORA PERSONAL BEAUTY ASSISTANT
          </p>

          <h1 className="mt-6 font-serif text-5xl leading-tight text-white md:text-7xl">
            AI Beauty
            <span className="block italic text-[#F2C7C2]">
              Recommendations
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/85 md:text-base">
            Discover beauty products made for your preferences.
            Tell us about your skin, beauty concerns and budget
            to find your perfect match.
          </p>

          <a
            href="#recommendation-area"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#FFFDF9] px-8 py-4 text-sm font-semibold text-[#704653] transition duration-300 hover:-translate-y-1 hover:bg-[#F8EFEB]"
          >
            Find Your Perfect Match
            <FiArrowRight />
          </a>

        </div>
      </section>

      {/* FORM + RECOMMENDATIONS */}
      <section
        id="recommendation-area"
        className="px-5 py-20 md:px-10"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-xs font-semibold tracking-[4px] text-[#B57980]">
              PERSONALIZED BEAUTY EXPERIENCE
            </p>

            <h2 className="mt-4 font-serif text-4xl text-[#593D46] md:text-5xl">
              Find What Suits You
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#8F777A]">
              Complete your beauty profile and explore your
              personalized product recommendations.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-2">

            {/* LEFT SIDE FORM */}
            <div className="rounded-[30px] border border-[#EADBD5] bg-white p-7 shadow-lg shadow-[#704653]/5 md:p-10">

              <div className="mb-8 flex items-center gap-4 border-b border-[#F0E4DF] pb-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F8EFEB] text-3xl text-[#704653]">
                  <FaReact />
                </div>

                <div>
                  <h3 className="font-serif text-2xl text-[#593D46]">
                    Your Beauty Profile
                  </h3>
                  <p className="mt-1 text-xs text-[#8F777A]">
                    Tell us what you are looking for
                  </p>
                </div>
              </div>

              <form
                onSubmit={getRecommendations}
                className="space-y-6"
              >

                <div>
                  <label className="mb-3 block text-sm font-semibold text-[#593D46]">
                    What's Your Skin Type?
                  </label>

                  <select
                    value={skinType}
                    onChange={(e) => setSkinType(e.target.value)}
                    className="w-full rounded-xl border border-[#EADBD5] bg-[#FFFDF9] px-5 py-4 text-sm text-[#704653] outline-none transition focus:border-[#B57980] focus:ring-2 focus:ring-[#B57980]/10"
                  >
                    <option>Dry</option>
                    <option>Oily</option>
                    <option>Normal</option>
                    <option>Combination</option>
                    <option>Sensitive</option>
                    <option>All</option>
                  </select>
                </div>

                <div>
                  <label className="mb-3 block text-sm font-semibold text-[#593D46]">
                    What's Your Main Concern?
                  </label>

                  <select
                    value={concern}
                    onChange={(e) => setConcern(e.target.value)}
                    className="w-full rounded-xl border border-[#EADBD5] bg-[#FFFDF9] px-5 py-4 text-sm text-[#704653] outline-none transition focus:border-[#B57980] focus:ring-2 focus:ring-[#B57980]/10"
                  >
                    <option>Dryness</option>
                    <option>Hydration</option>
                    <option>Hair Care</option>
                    <option>Makeup</option>
                    <option>Fragrance</option>
                    <option>General Beauty</option>
                  </select>
                </div>

                <div>
                  <label className="mb-3 block text-sm font-semibold text-[#593D46]">
                    Choose Your Category
                  </label>

                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-[#EADBD5] bg-[#FFFDF9] px-5 py-4 text-sm text-[#704653] outline-none transition focus:border-[#B57980] focus:ring-2 focus:ring-[#B57980]/10"
                  >
                    <option>All</option>
                    <option>Skincare</option>
                    <option>Makeup</option>
                    <option>Haircare</option>
                    <option>Fragrances</option>
                  </select>
                </div>

                <div>
                  <label className="mb-3 block text-sm font-semibold text-[#593D46]">
                    Your Budget (PKR)
                  </label>

                  <input
                    type="number"
                    min="0"
                    required
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="Enter your budget"
                    className="w-full rounded-xl border border-[#EADBD5] bg-[#FFFDF9] px-5 py-4 text-sm text-[#704653] outline-none transition placeholder:text-[#BBA8A5] focus:border-[#B57980] focus:ring-2 focus:ring-[#B57980]/10"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-[#704653] py-4 text-sm font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#593D46]"
                >
                  <FaReact className="text-lg" />
                  Get My Recommendations
                  <FiArrowRight />
                </button>

              </form>
            </div>

            {/* RIGHT SIDE RECOMMENDATIONS */}
            <div className="min-h-[620px] rounded-[30px] border border-[#EADBD5] bg-[#F8EFEB] p-6 md:p-8">

              <div className="mb-7 flex items-center justify-between gap-3 border-b border-[#E6D6D0] pb-6">
                <div>
                  <p className="text-xs font-semibold tracking-[3px] text-[#B57980]">
                    GLOWORA AI ASSISTANT
                  </p>

                  <h3 className="mt-2 font-serif text-2xl text-[#593D46] md:text-3xl">
                    Your Product Matches
                  </h3>
                </div>

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl text-[#704653] shadow-sm">
                  <FaReact />
                </div>
              </div>

              {!showResults ? (
                <div className="flex min-h-[440px] flex-col items-center justify-center px-5 text-center">

                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-5xl text-[#B57980] shadow-sm">
                    <FiSearch />
                  </div>

                  <h4 className="mt-7 font-serif text-3xl text-[#593D46]">
                    Waiting For Your Profile
                  </h4>

                  <p className="mt-4 max-w-sm text-sm leading-7 text-[#8F777A]">
                    Fill out your beauty profile on the left.
                    Your matching Glowora products will appear here.
                  </p>

                  <div className="mt-7 flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#704653]">
                    <FaReact className="text-lg" />
                    Ready to discover your glow?
                  </div>

                </div>
              ) : recommended.length > 0 ? (

                <div>
                  <div className="mb-6 flex items-center gap-2 text-sm text-[#704653]">
                    <FaReact />
                    <span>
                      {recommended.length} matching product(s) found
                    </span>
                  </div>

                  <div className="space-y-5">

                    {recommended.map((product) => (
                      <div
                        key={product.id}
                        className="group flex gap-4 overflow-hidden rounded-2xl border border-[#EADBD5] bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                      >
                        <div className="h-36 w-28 shrink-0 overflow-hidden rounded-xl">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-between py-1">

                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#B57980]">
                              {product.category}
                            </p>

                            <h4 className="mt-2 font-serif text-lg text-[#593D46]">
                              {product.name}
                            </h4>

                            <p className="mt-2 text-xs leading-5 text-[#8F777A]">
                              {product.description}
                            </p>
                          </div>

                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-bold text-[#704653]">
                              Rs. {product.price.toLocaleString("en-PK")}
                            </p>

                            <button
                              type="button"
                              onClick={() => toggleFavorite(product.id)}
                              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EFEB] text-[#B57980] transition hover:scale-110"
                              aria-label="Add to favorites"
                            >
                              <FiHeart
                                className={
                                  favorites.includes(product.id)
                                    ? "fill-[#B57980]"
                                    : ""
                                }
                              />
                            </button>
                          </div>

                        </div>
                      </div>
                    ))}

                  </div>
                </div>

              ) : (

                <div className="flex min-h-[440px] flex-col items-center justify-center px-5 text-center">

                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-4xl text-[#B57980]">
                    <FaReact />
                  </div>

                  <h4 className="mt-6 font-serif text-3xl text-[#593D46]">
                    No Products Found
                  </h4>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-[#8F777A]">
                    No products match your selected preferences.
                    Try increasing your budget or changing your choices.
                  </p>

                </div>

              )}

            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AIRecommendations;

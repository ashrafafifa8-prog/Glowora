
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiStar,
  FiMessageCircle,
  FiHeart,
  FiCheckCircle,
  FiSend,
  FiEdit3,
  FiShield,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const reviews = [
  {
    name: "Ayesha Khan",
    location: "Lahore, Pakistan",
    product: "Hydrating Face Serum",
    rating: 5,
    date: "November 2026",
    text: "I absolutely love the quality of the products. The serum feels amazing on my skin and the packaging is so elegant. Definitely shopping again!",
    initials: "AK",
  },
  {
    name: "Fatima Ahmed",
    location: "Islamabad, Pakistan",
    product: "Luxury Makeup Set",
    rating: 5,
    date: "October 2026",
    text: "Such a beautiful collection! Everything looks premium and the shopping experience was smooth. I really loved the attention to detail.",
    initials: "FA",
  },
  {
    name: "Hira Malik",
    location: "Karachi, Pakistan",
    product: "Nourishing Hair Oil",
    rating: 4,
    date: "October 2026",
    text: "The product quality is lovely. I especially appreciate how easy it is to explore different beauty categories. A very elegant store!",
    initials: "HM",
  },
  {
    name: "Zainab Ali",
    location: "Faisalabad, Pakistan",
    product: "Signature Perfume",
    rating: 5,
    date: "September 2026",
    text: "The fragrance collection is beautiful. I found exactly what I was looking for. The overall presentation of Glowora is also amazing.",
    initials: "ZA",
  },
  {
    name: "Maryam Shah",
    location: "Multan, Pakistan",
    product: "Skincare Collection",
    rating: 5,
    date: "September 2026",
    text: "Glowora has become one of my favorite beauty shopping websites. The design, product selection and experience are all wonderful.",
    initials: "MS",
  },
  {
    name: "Sara Hassan",
    location: "Rawalpindi, Pakistan",
    product: "Beauty Essentials",
    rating: 5,
    date: "August 2026",
    text: "A lovely place to discover beauty essentials. The website is easy to use and the collection feels carefully selected.",
    initials: "SH",
  },
];

const ratingBars = [
  { stars: 5, percentage: 85 },
  { stars: 4, percentage: 10 },
  { stars: 3, percentage: 3 },
  { stars: 2, percentage: 1 },
  { stars: 1, percentage: 1 },
];

function Stars({ rating = 5 }) {
  return (
    <div className="flex gap-1 text-[#C69A70]">
      {[1, 2, 3, 4, 5].map((star) => (
        <FiStar
          key={star}
          className={star <= rating ? "fill-current" : ""}
        />
      ))}
    </div>
  );
}

function Reviews() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    product: "",
    rating: "5",
    review: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      product: "",
      rating: "5",
      review: "",
    });
  };

  return (
    <main className="overflow-hidden bg-[#FFFDF9] text-[#593D46]">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[450px] items-center justify-center overflow-hidden bg-cover bg-center px-6 py-24 text-center md:min-h-[550px] md:py-32"
        style={{ backgroundImage: "url('/bgimage4.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/45"></div>

        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/20" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/20" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <FiHeart className="mx-auto mb-5 text-4xl text-white" />

          <p className="mb-4 text-xs font-semibold tracking-[5px] text-white/90">
            LOVE FROM OUR COMMUNITY
          </p>

          <h1 className="font-serif text-5xl text-white md:text-7xl">
            Customer{" "}
            <span className="italic text-[#F2C6C6]">Reviews.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/90 md:text-base">
            Real experiences, beautiful stories and a little love
            from the people who make Glowora special.
          </p>
        </motion.div>
      </section>

      {/* RATING OVERVIEW */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold tracking-[4px] text-[#B57980]">
            CUSTOMER SATISFACTION
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid gap-10 border border-[#EEDFDA] bg-[#FFF9F5] p-8 md:grid-cols-2 md:items-center md:p-12">

          {/* OVERALL RATING */}
          <div className="text-center">
            <h3 className="font-serif text-7xl text-[#704653]">
              4.9
            </h3>

            <div className="my-4 flex justify-center">
              <Stars rating={5} />
            </div>

            <p className="text-sm text-[#8F777A]">
              Based on customer feedback
            </p>

            <p className="mt-2 text-xs text-[#B57980]">
              Sample rating display
            </p>
          </div>

          {/* RATING BARS */}
          <div className="space-y-4">
            {ratingBars.map((item) => (
              <div
                key={item.stars}
                className="flex items-center gap-4"
              >
                <div className="flex w-12 items-center gap-1 text-sm">
                  {item.stars} <FiStar className="text-[#C69A70]" />
                </div>

                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EEDFDA]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="h-full rounded-full bg-[#B57980]"
                  />
                </div>

                <span className="w-10 text-right text-xs text-[#8F777A]">
                  {item.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="bg-[#F8EFEB] px-6 py-20 md:px-16">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-[4px] text-[#B57980]">
                KIND WORDS
              </p>

              <h2 className="font-serif text-4xl md:text-5xl">
                Stories We Love
              </h2>

              <p className="mt-3 text-sm text-[#8F777A]">
                A little appreciation from our Glowora community.
              </p>
            </div>

            <Link
              to="/shop"
              className="border-b border-[#704653] pb-2 text-sm font-semibold transition hover:text-[#B57980]"
            >
              EXPLORE PRODUCTS
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, index) => (
              <motion.article
                key={review.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="flex flex-col border border-[#EEDFDA] bg-[#FFFDF9] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-5 flex items-center justify-between">
                  <Stars rating={review.rating} />

                  <span className="text-xs text-[#A99595]">
                    {review.date}
                  </span>
                </div>

                <p className="flex-1 text-sm leading-8 text-[#806B70]">
                  "{review.text}"
                </p>

                <div className="my-6 border-t border-[#EEDFDA]"></div>

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EAE5] font-serif text-lg text-[#704653]">
                    {review.initials}
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#593D46]">
                      {review.name}
                    </h3>

                    <p className="mt-1 text-xs text-[#A99595]">
                      {review.location}
                    </p>
                  </div>

                  <div className="ml-auto">
                    <FiCheckCircle className="text-lg text-[#B57980]" />
                  </div>
                </div>

                <p className="mt-5 bg-[#FFF9F5] px-4 py-3 text-xs text-[#8F777A]">
                  Product: {review.product}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CUSTOMERS LOVE US */}
      <section className="px-6 py-20 md:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold tracking-[4px] text-[#B57980]">
              THE GLOWORA DIFFERENCE
            </p>

            <h2 className="font-serif text-4xl md:text-5xl">
              More Than Just Beauty
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: FiHeart,
                title: "Made With Care",
                text: "A thoughtful collection for your everyday beauty routine.",
              },
              {
                icon: FiShield,
                title: "Quality First",
                text: "We aim to make quality and customer satisfaction a priority.",
              },
              {
                icon: FiMessageCircle,
                title: "Customer Support",
                text: "Here to help with your questions and shopping experience.",
              },
              {
                icon: FiStar,
                title: "Beauty For All",
                text: "Discover essentials for different needs and preferences.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F8EAE5] text-2xl text-[#B57980]">
                    <Icon />
                  </div>

                  <h3 className="font-serif text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#8F777A]">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WRITE A REVIEW */}
      <section
        id="write-review"
        className="bg-[#FFF9F5] px-6 py-20 md:px-16"
      >
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">

          <div>
            <FiEdit3 className="mb-6 text-4xl text-[#B57980]" />

            <p className="mb-4 text-xs font-semibold tracking-[4px] text-[#B57980]">
              SHARE YOUR EXPERIENCE
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Your Story
              <br />
              Matters To Us.
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-[#8F777A]">
              Have you shopped with Glowora? We would love to hear
              about your experience. Your feedback helps us improve
              and serve you better.
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm text-[#704653]">
              <FiHeart className="text-[#B57980]" />
              Thank you for being part of our community.
            </div>
          </div>

          {/* REVIEW FORM */}
          <div className="border border-[#EEDFDA] bg-white p-7 shadow-sm md:p-10">
            <h3 className="mb-7 font-serif text-3xl">
              Write a Review
            </h3>

            {submitted && (
              <div className="mb-6 border border-[#B8D7BE] bg-[#F0F8F0] p-4 text-sm text-[#426B49]">
                Thank you! Your review has been submitted in this demo.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-semibold tracking-wider">
                  YOUR NAME
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="w-full border border-[#EEDFDA] bg-[#FFFDF9] px-4 py-3 text-sm outline-none transition focus:border-[#B57980]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold tracking-wider">
                  EMAIL ADDRESS
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                  className="w-full border border-[#EEDFDA] bg-[#FFFDF9] px-4 py-3 text-sm outline-none transition focus:border-[#B57980]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold tracking-wider">
                  PRODUCT
                </label>

                <input
                  type="text"
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  required
                  placeholder="Which product did you purchase?"
                  className="w-full border border-[#EEDFDA] bg-[#FFFDF9] px-4 py-3 text-sm outline-none transition focus:border-[#B57980]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold tracking-wider">
                  YOUR RATING
                </label>

                <select
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                  className="w-full border border-[#EEDFDA] bg-[#FFFDF9] px-4 py-3 text-sm outline-none focus:border-[#B57980]"
                >
                  <option value="5">5 Stars - Excellent</option>
                  <option value="4">4 Stars - Very Good</option>
                  <option value="3">3 Stars - Good</option>
                  <option value="2">2 Stars - Fair</option>
                  <option value="1">1 Star - Poor</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold tracking-wider">
                  YOUR REVIEW
                </label>

                <textarea
                  name="review"
                  value={formData.review}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Tell us about your experience..."
                  className="w-full resize-none border border-[#EEDFDA] bg-[#FFFDF9] px-4 py-3 text-sm outline-none transition focus:border-[#B57980]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 bg-[#704653] px-6 py-4 text-xs font-bold tracking-[2px] text-white transition hover:bg-[#B57980]"
              >
                SUBMIT REVIEW <FiSend />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#704653] px-6 py-16 text-center text-white">
        <h2 className="font-serif text-3xl md:text-4xl">
          Your Beauty Journey Starts Here.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75">
          Explore our collection and discover your new favorite beauty
          essentials with Glowora.
        </p>

        <Link
          to="/shop"
          className="mt-8 inline-block bg-white px-9 py-4 text-xs font-bold tracking-wider text-[#704653] transition hover:bg-[#E8C8C5]"
        >
          SHOP NOW
        </Link>
      </section>

    </main>
  );
}

export default Reviews;

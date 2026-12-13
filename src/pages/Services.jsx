
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiHeart,
  FiStar,
  FiDroplet,
  FiSun,
  FiFeather,
} from "react-icons/fi";

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const features = [
  {
    number: "01",
    label: "THE SKIN STORY",
    title: "Skin deserves a little luxury.",
    description:
      "Build a skincare ritual that feels as good as it looks. Discover cleansers, serums and moisturizers for your everyday glow.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1100",
    link: "/shop",
  },
  {
    number: "02",
    label: "THE MAKEUP STORY",
    title: "A little colour. A lot of you.",
    description:
      "From soft everyday shades to statement looks, find the beauty essentials that let your personality shine.",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1100",
    link: "/shop",
  },
  {
    number: "03",
    label: "THE HAIR STORY",
    title: "Make every day a good hair day.",
    description:
      "Explore nourishing haircare and styling favourites that make your hair routine feel like self-care.",
    image:
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=1100",
    link: "/shop",
  },
];

const collections = [
  {
    name: "Body Care",
    subtitle: "Your softest everyday ritual",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=800",
    number: "01",
  },
  {
    name: "Fragrances",
    subtitle: "Leave a little impression",
    image:
      "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=800",
    number: "02",
  },
  {
    name: "Beauty Tools",
    subtitle: "The finishing touch",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800",
    number: "03",
  },
  {
    name: "Men's Grooming",
    subtitle: "Care without compromise",
    image:
      "https://images.unsplash.com/photo-1621607512214-68297480165e?w=800",
    number: "04",
  },
];

export default function Services() {
  return (
    <main className="bg-[#FFFDF9] text-[#593D46] overflow-hidden">

      {/* HERO - DARK EDITORIAL */}
      <section className="bg-[#351E28] text-[#FFFDF9] relative overflow-hidden">
        <div className="max-w-[1450px] mx-auto px-6 md:px-14 pt-16 md:pt-24 pb-16">
          <div className="grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-16 items-center">

            <motion.div
              initial="hidden"
              animate="visible"
              variants={reveal}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <div className="flex items-center gap-3 mb-8">
                <span className="w-10 h-px bg-[#D9A7A9]" />
                <p className="uppercase tracking-[5px] text-[10px] text-[#D9A7A9]">
                  The Glowora beauty journal
                </p>
              </div>

              <h1 className="font-serif text-[62px] sm:text-7xl md:text-8xl xl:text-[110px] leading-[0.88] tracking-tight">
                Beauty
                <span className="block italic text-[#D9A7A9]">
                  has no
                </span>
                <span className="block">rules.</span>
              </h1>

              <p className="text-white/65 text-sm md:text-base leading-8 max-w-md mt-9">
                A world of beauty, self-expression and little
                everyday rituals. Discover the things that
                make you feel beautifully you.
              </p>

              <Link
                to="/shop"
                className="inline-flex items-center gap-5 mt-9 border border-[#D9A7A9] px-7 py-4 text-[10px] uppercase tracking-[2px] text-[#F8E9E5] hover:bg-[#D9A7A9] hover:text-[#351E28] transition duration-300"
              >
                Explore the collection
                <FiArrowUpRight size={17} />
              </Link>

              <div className="hidden md:flex items-center gap-4 mt-16">
                <span className="font-serif text-4xl italic text-[#D9A7A9]">
                  G.
                </span>
                <div>
                  <p className="text-[9px] tracking-[3px] uppercase">
                    Your beauty
                  </p>
                  <p className="text-[9px] tracking-[3px] uppercase text-white/45">
                    Your own story
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="relative ml-5 md:ml-12">
                <img
                  src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200"
                  alt="Luxury beauty makeup collection"
                  className="w-full h-[390px] sm:h-[500px] md:h-[590px] object-cover"
                />

                <div className="absolute -left-7 bottom-10 bg-[#F4E6E0] text-[#593D46] p-5 md:p-7 max-w-[180px]">
                  <FiStar className="text-[#B57980] mb-4" size={20} />
                  <p className="font-serif text-2xl italic leading-tight">
                    Your beauty, your signature.
                  </p>
                  <p className="text-[8px] tracking-[2px] uppercase mt-4">
                    The Glowora edit
                  </p>
                </div>

                <div className="absolute -top-5 right-5 border border-white/40 w-20 h-20 rounded-full flex items-center justify-center">
                  <span className="font-serif italic text-xl">G</span>
                </div>
              </div>

              <p className="text-right text-[9px] tracking-[4px] uppercase text-white/45 mt-5">
                Beauty is an expression
              </p>
            </motion.div>

          </div>
        </div>

        <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
      </section>

      {/* MOVING STYLE TEXT STRIP */}
      <section className="bg-[#D9A7A9] py-5 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-10"
        >
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="flex items-center gap-10">
              <span className="font-serif italic text-2xl text-[#351E28]">
                Beauty begins with you
              </span>
              <FiStar className="text-[#704653]" />
              <span className="font-serif italic text-2xl text-[#351E28]">
                Feel good in your own glow
              </span>
              <FiStar className="text-[#704653]" />
            </div>
          ))}
        </motion.div>
      </section>

      {/* INTRO - MAGAZINE STYLE */}
      <section className="py-20 md:py-28 px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={reveal}
          transition={{ duration: 0.7 }}
          className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-20 items-center"
        >
          <div>
            <p className="uppercase tracking-[4px] text-[10px] text-[#B57980] mb-6">
              A note from Glowora
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.08]">
              Not just products.
              <span className="block italic text-[#B57980]">
                A feeling.
              </span>
            </h2>
          </div>

          <div className="md:pt-10">
            <p className="text-sm leading-8 text-[#8F777A]">
              We believe beauty should feel personal. It should
              fit your mood, your lifestyle and the little things
              that make you different. Glowora brings together
              beauty favourites to make your everyday rituals
              more meaningful.
            </p>

            <div className="flex items-center gap-4 mt-8">
              <span className="w-12 h-px bg-[#B57980]" />
              <span className="font-serif italic text-xl">
                Made for your kind of glow.
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* EDITORIAL STORIES */}
      <section className="px-6 md:px-14 pb-24">
        <div className="max-w-[1350px] mx-auto">

          <div className="flex justify-between items-end gap-5 mb-14">
            <div>
              <p className="uppercase tracking-[4px] text-[10px] text-[#B57980] mb-4">
                Inside the beauty edit
              </p>
              <h2 className="font-serif text-4xl md:text-6xl">
                The beauty stories
              </h2>
            </div>
            <span className="hidden md:block font-serif italic text-lg text-[#B57980]">
              Issue No. 01
            </span>
          </div>

          <div className="space-y-24 md:space-y-32">
            {features.map((item, index) => (
              <motion.div
                key={item.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
                transition={{ duration: 0.7 }}
                className={`grid md:grid-cols-2 gap-10 md:gap-20 items-center ${
                  index === 1 ? "md:[direction:rtl]" : ""
                }`}
              >
                <div className="relative md:[direction:ltr]">
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`w-full object-cover ${
                        index === 1
                          ? "h-[340px] md:h-[490px]"
                          : "h-[380px] md:h-[530px]"
                      } hover:scale-105 transition-transform duration-700`}
                    />
                  </div>

                  <span className="absolute -bottom-6 left-5 bg-[#F3E6E1] px-6 py-4 font-serif italic text-xl">
                    Glowora / {item.number}
                  </span>
                </div>

                <div className="md:[direction:ltr] pt-5 md:pt-0">
                  <p className="text-[10px] tracking-[4px] text-[#B57980] mb-7">
                    {item.label}
                  </p>

                  <h3 className="font-serif text-4xl md:text-6xl leading-[1.08]">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-8 text-[#8F777A] mt-7 max-w-md">
                    {item.description}
                  </p>

                  <Link
                    to={item.link}
                    className="inline-flex items-center gap-4 mt-9 border-b border-[#B57980] pb-3 text-[10px] tracking-[2px] uppercase hover:text-[#B57980] transition"
                  >
                    Discover the edit
                    <FiArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND STATEMENT */}
      <section className="bg-[#F1E2DD] px-6 py-20 md:py-28">
        <div className="max-w-5xl mx-auto text-center">
          <FiHeart className="mx-auto text-[#B57980] mb-7" size={28} />

          <p className="uppercase tracking-[4px] text-[10px] text-[#B57980] mb-6">
            A little reminder
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl leading-tight">
            You don't need to
            <span className="block italic text-[#B57980]">
              change a thing.
            </span>
          </h2>

          <p className="max-w-xl mx-auto text-sm leading-8 text-[#80666D] mt-7">
            Makeup, skincare and self-care are not about
            becoming someone else. They are about celebrating
            the person you already are.
          </p>

          <span className="block w-16 h-px bg-[#B57980] mx-auto mt-9" />
        </div>
      </section>

      {/* COLLECTION MOSAIC */}
      <section className="py-20 md:py-28 px-6 md:px-14">
        <div className="max-w-[1350px] mx-auto">

          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-5 mb-12">
            <div>
              <p className="uppercase tracking-[4px] text-[10px] text-[#B57980] mb-4">
                Find your favourites
              </p>
              <h2 className="font-serif text-4xl md:text-6xl">
                Explore the universe
              </h2>
            </div>

            <Link
              to="/shop"
              className="text-[10px] tracking-[2px] uppercase border-b border-[#B57980] pb-2 inline-flex items-center gap-3"
            >
              Shop everything
              <FiArrowUpRight />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {collections.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group ${
                  index % 2 === 1 ? "md:mt-16" : ""
                }`}
              >
                <Link to="/shop" className="block">
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-[210px] sm:h-[270px] md:h-[360px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    <span className="absolute top-3 left-3 bg-[#FFFDF9] text-[#704653] text-[9px] px-3 py-2 tracking-[2px]">
                      {item.number}
                    </span>

                    <span className="absolute bottom-4 right-4 bg-[#FFFDF9] w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-[#704653] group-hover:text-white transition">
                      <FiArrowUpRight />
                    </span>
                  </div>

                  <div className="pt-5">
                    <h3 className="font-serif text-xl md:text-2xl">
                      {item.name}
                    </h3>
                    <p className="text-[10px] text-[#8F777A] mt-2">
                      {item.subtitle}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BEAUTY MOODBOARD */}
      <section className="bg-[#351E28] py-16 md:py-20 px-6">
        <div className="max-w-[1250px] mx-auto">
          <div className="text-center text-white mb-12">
            <p className="uppercase tracking-[4px] text-[10px] text-[#D9A7A9] mb-4">
              The Glowora moodboard
            </p>
            <h2 className="font-serif text-4xl md:text-6xl">
              A beautiful little world.
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 items-center">
            <motion.img
              whileHover={{ scale: 1.03 }}
              src="https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=700"
              alt="Luxury perfume"
              className="w-full h-[190px] md:h-[280px] object-cover"
            />

            <motion.img
              whileHover={{ scale: 1.03 }}
              src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"
              alt="Skincare essentials"
              className="w-full h-[230px] md:h-[340px] object-cover mt-6"
            />

            <motion.img
              whileHover={{ scale: 1.03 }}
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700"
              alt="Makeup collection"
              className="w-full h-[190px] md:h-[280px] object-cover"
            />

            <motion.img
              whileHover={{ scale: 1.03 }}
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700"
              alt="Beauty inspiration"
              className="w-full h-[230px] md:h-[340px] object-cover mt-6"
            />
          </div>

          <p className="text-center font-serif italic text-xl text-[#D9A7A9] mt-12">
            A little beauty. A little magic. All you.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative px-6 py-24 md:py-32 text-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=1800"
          alt="Beauty collection"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#351E28]/75" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={reveal}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-3xl mx-auto text-white"
        >
          <FiFeather className="mx-auto text-[#D9A7A9] mb-7" size={27} />

          <p className="uppercase tracking-[4px] text-[10px] text-[#D9A7A9] mb-6">
            Your next beauty chapter
          </p>

          <h2 className="font-serif text-5xl md:text-7xl leading-tight">
            Find what makes
            <span className="block italic text-[#D9A7A9]">
              you glow.
            </span>
          </h2>

          <p className="text-white/75 text-sm leading-8 max-w-lg mx-auto mt-7">
            Your favourite beauty moments are waiting.
            Explore Glowora and make them yours.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-4 mt-9 bg-[#F3E6E1] text-[#351E28] px-9 py-4 text-[10px] tracking-[2px] uppercase hover:bg-white transition"
          >
            Shop Glowora
            <FiArrowRight size={16} />
          </Link>
        </motion.div>
      </section>

    </main>
  );
}

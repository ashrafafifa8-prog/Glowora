
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiHeart,
  FiFeather,
  FiSun,
  FiArrowRight,
} from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

const reveal = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: { opacity: 1, scale: 1 },
};

export default function About() {
  const philosophyCards = [
    {
      number: "01",
      icon: <FiHeart size={25} />,
      title: "Self-Love First",
      description:
        "Beauty begins with how you feel. We celebrate self-expression, confidence and taking time for yourself.",
    },
    {
      number: "02",
      icon: <FiFeather size={25} />,
      title: "Thoughtful Choices",
      description:
        "We bring different beauty essentials together so discovering your favorites feels simple and enjoyable.",
    },
    {
      number: "03",
      icon: <FiSun size={25} />,
      title: "Everyday Glow",
      description:
        "From little daily rituals to special occasions, we believe every day deserves a touch of beauty.",
    },
  ];

  return (
    <main className="bg-[#FFFDF9] text-[#593D46] overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-[480px] md:min-h-[560px] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=2000')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#24171D]/85 via-[#24171D]/35 to-transparent" />

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 md:px-14 pb-14 md:pb-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.9 }}
            className="max-w-3xl text-white"
          >
            <p className="uppercase tracking-[5px] text-[10px] md:text-xs text-[#E7BFC0] mb-5">
              A little about us · Est. with love
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl leading-[0.95]">
              Beauty is
              <span className="block italic text-[#E8BDBD]">
                a feeling.
              </span>
            </h1>

            <p className="text-white/80 text-sm leading-7 max-w-lg mt-5">
              More than products. More than a routine.
              A celebration of the little moments that make
              you feel beautifully, unapologetically you.
            </p>

            <a
              href="#our-story"
              className="inline-flex items-center gap-4 mt-7 border-b border-[#E8BDBD] pb-2 text-[10px] tracking-[3px] uppercase hover:text-[#E8BDBD] transition"
            >
              Discover our story
              <FiArrowUpRight size={16} />
            </a>
          </motion.div>

          <div className="absolute right-8 bottom-8 hidden md:block text-white/70">
            <p className="text-[9px] tracking-[3px] uppercase [writing-mode:vertical-rl]">
              Made for your kind of beautiful
            </p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-14 md:py-20 px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="text-[10px] tracking-[4px] uppercase text-[#B57980] mb-4">
            Welcome to Glowora
          </p>

          <h2 className="font-serif text-3xl md:text-5xl leading-tight">
            We believe beauty should feel like
            <span className="italic text-[#B57980]"> you.</span>
          </h2>

          <p className="max-w-2xl mx-auto text-sm text-[#8F777A] leading-7 mt-5">
            Not a standard to live up to. Not a look to copy.
            Just a beautiful way to express yourself, care for
            yourself and enjoy every version of who you are.
            That is the feeling behind Glowora.
          </p>

          <div className="w-14 h-px bg-[#B57980] mx-auto mt-6" />
        </motion.div>
      </section>

      {/* OUR STORY */}
      <section
        id="our-story"
        className="bg-[#F7EFEB] py-14 md:py-20 px-6 md:px-12"
      >
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="w-[82%]">
              <img
                src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1000"
                alt="Glowora skincare essentials"
                className="w-full h-[320px] md:h-[420px] object-cover"
              />
            </div>

            <div className="absolute right-0 bottom-[-20px] w-[48%] border-[7px] border-[#F7EFEB]">
              <img
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700"
                alt="Beauty essentials"
                className="w-full h-[160px] md:h-[210px] object-cover"
              />
            </div>

            <div className="absolute top-5 right-2 md:right-10 bg-[#704653] text-white w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-center">
              <span className="font-serif italic text-xs md:text-sm leading-tight">
                Feel
                <br />
                your glow
              </span>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="md:pl-3 mt-6 md:mt-0"
          >
            <p className="text-[10px] tracking-[4px] uppercase text-[#B57980] mb-5">
              The story behind the glow
            </p>

            <h2 className="font-serif text-4xl md:text-6xl leading-[1.05]">
              Our
              <span className="block italic text-[#B57980]">Story.</span>
            </h2>

            <div className="w-12 h-px bg-[#B57980] my-6" />

            <p className="text-sm leading-7 text-[#806B6D]">
              Glowora was created around a simple idea:
              beauty should be personal, joyful and something
              you get to define for yourself.
            </p>

            <p className="text-sm leading-7 text-[#806B6D] mt-4">
              We bring together skincare, makeup, haircare,
              fragrances and everyday beauty essentials in
              one place, making it easier to discover the
              products that fit your own style and routine.
            </p>

            <p className="font-serif italic text-lg md:text-xl mt-6 text-[#704653]">
              "Your beauty. Your story. Your Glowora."
            </p>
          </motion.div>

        </div>
      </section>

      {/* PHILOSOPHY - NEW CARD DESIGN */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[10px] tracking-[4px] uppercase text-[#B57980] mb-4">
              What makes us Glowora
            </p>

            <h2 className="font-serif text-3xl md:text-5xl">
              A little more than
              <span className="italic text-[#B57980]"> beauty.</span>
            </h2>

            <p className="text-sm text-[#8F777A] max-w-xl mx-auto mt-4 leading-7">
              It is the feeling behind every choice, every
              detail and every little moment of self-care.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5 mt-10 text-left">

            {philosophyCards.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="group relative bg-[#F8EFEB] rounded-2xl p-7 md:p-8 min-h-[260px] overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-[#704653]/10"
              >
                <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/50 group-hover:scale-150 transition-transform duration-700" />

                <div className="relative z-10 flex justify-between items-start">
                  <span className="font-serif text-5xl text-[#D8B7B3]">
                    {item.number}
                  </span>

                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#B57980] group-hover:bg-[#704653] group-hover:text-white transition-all duration-500">
                    {item.icon}
                  </div>
                </div>

                <div className="relative z-10 mt-10">
                  <h3 className="font-serif text-2xl text-[#704653]">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#8F777A] leading-7 mt-3">
                    {item.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#B57980] group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* VISUAL CAMPAIGN */}
      <section className="relative min-h-[380px] md:min-h-[470px] flex items-center justify-center text-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1800"
          alt="Beauty and self-care collection"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#302027]/55" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className="relative z-10 px-6 text-white max-w-3xl"
        >
          <p className="text-[10px] tracking-[5px] uppercase text-[#E8BDBD] mb-5">
            The Glowora feeling
          </p>

          <h2 className="font-serif text-4xl md:text-7xl leading-tight">
            Not perfect.
            <span className="block italic text-[#E8BDBD]">
              Just beautifully you.
            </span>
          </h2>

          <p className="text-sm text-white/80 leading-7 max-w-lg mx-auto mt-5">
            Embrace your individuality. Celebrate your little
            rituals. Make every moment your own.
          </p>
        </motion.div>
      </section>

      {/* OUR COLLECTION */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">

          <div>
            <p className="text-[10px] tracking-[4px] uppercase text-[#B57980] mb-5">
              Everything in one place
            </p>

            <h2 className="font-serif text-3xl md:text-5xl leading-tight">
              Find your
              <span className="block italic text-[#B57980]">
                kind of beautiful.
              </span>
            </h2>

            <p className="text-sm text-[#8F777A] leading-7 mt-5">
              Explore a world of skincare, makeup, haircare,
              body care, fragrances, beauty tools and men's
              grooming. Whatever your routine looks like,
              there is always something new to discover.
            </p>

            <Link
              to="/shop"
              className="inline-flex items-center gap-3 mt-7 bg-[#704653] text-white px-7 py-3.5 text-[10px] tracking-[2px] uppercase hover:bg-[#593D46] transition"
            >
              Explore all products
              <FiArrowRight />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <img
              src="https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=700"
              alt="Beauty fragrance"
              className="w-full h-48 md:h-64 object-cover mt-8"
            />

            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700"
              alt="Makeup collection"
              className="w-full h-48 md:h-64 object-cover"
            />
          </div>

        </div>
      </section>

      {/* FINAL BRAND MESSAGE */}
      <section className="bg-[#704653] text-white py-14 md:py-20 px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-[10px] tracking-[4px] uppercase text-[#E8BDBD] mb-5">
            And this is just the beginning
          </p>

          <h2 className="font-serif text-4xl md:text-6xl leading-tight">
            Your story.
            <span className="block italic text-[#E8BDBD]">
              Your glow.
            </span>
          </h2>

          <p className="text-white/70 text-sm leading-7 max-w-lg mx-auto mt-5">
            Thank you for being a part of the Glowora story.
            We are so happy to have you here.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-3 mt-7 bg-[#F7EFEB] text-[#704653] px-7 py-3.5 text-[10px] tracking-[2px] uppercase hover:bg-white transition"
          >
            Shop Glowora
            <FiArrowUpRight />
          </Link>
        </motion.div>
      </section>

    </main>
  );
}


import React from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
  FiInstagram,
} from "react-icons/fi";

const Contact = () => {
  return (
    <div className="overflow-hidden bg-[#FFFDF9]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F8EAE5] px-6 py-32 text-center md:py-44 lg:py-48">

        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full border border-[#B57980]/20" />
        <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full border border-[#B57980]/20" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <p className="mb-5 text-xs font-semibold tracking-[5px] text-[#B57980] md:text-sm">
            WE WOULD LOVE TO HEAR FROM YOU
          </p>

          <h1 className="font-serif text-5xl text-[#593D46] md:text-7xl lg:text-8xl">
            Let's Talk <span className="italic text-[#B57980]">Beauty.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#8F777A] md:text-lg">
            Questions, feedback or just want to say hello?
            Our team is here to make your Glowora experience special.
          </p>
        </motion.div>
      </section>

      {/* CONTACT SECTION */}
      <section className="px-6 py-20 md:px-12 lg:px-20 lg:py-28">

        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 text-xs font-semibold tracking-[4px] text-[#B57980]">
              GET IN TOUCH
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#593D46] md:text-5xl">
              We'd Love To <br />
              <span className="italic text-[#B57980]">Connect With You.</span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-[#8F777A]">
              Your beauty journey matters to us. Whether you need help with
              an order, have a product question, or simply want to share your
              experience, we are always happy to hear from you.
            </p>

            {/* CONTACT DETAILS */}
            <div className="mt-10 space-y-7">

              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F8EFEB] text-xl text-[#B57980]">
                  <FiMail />
                </div>
                <div>
                  <h3 className="font-semibold text-[#593D46]">Email Us</h3>
                  <p className="mt-2 text-sm text-[#8F777A]">
                    support@glowora.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F8EFEB] text-xl text-[#B57980]">
                  <FiPhone />
                </div>
                <div>
                  <h3 className="font-semibold text-[#593D46]">Call Us</h3>
                  <p className="mt-2 text-sm text-[#8F777A]">
                    +92 300 1234567
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F8EFEB] text-xl text-[#B57980]">
                  <FiMapPin />
                </div>
                <div>
                  <h3 className="font-semibold text-[#593D46]">Our Location</h3>
                  <p className="mt-2 text-sm text-[#8F777A]">
                    Lahore, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F8EFEB] text-xl text-[#B57980]">
                  <FiClock />
                </div>
                <div>
                  <h3 className="font-semibold text-[#593D46]">Working Hours</h3>
                  <p className="mt-2 text-sm text-[#8F777A]">
                    Monday - Saturday: 9 AM - 6 PM
                  </p>
                </div>
              </div>

            </div>

            {/* SOCIAL */}
            <div className="mt-10">
              <h3 className="mb-4 font-semibold text-[#593D46]">
                Follow Our Journey
              </h3>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EFEB] text-xl text-[#B57980] transition hover:bg-[#B57980] hover:text-white"
              >
                <FiInstagram />
              </a>
            </div>
          </motion.div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-[#F0E4DF] bg-white p-7 shadow-xl shadow-[#704653]/5 md:p-10"
          >
            <p className="mb-3 text-xs font-semibold tracking-[4px] text-[#B57980]">
              SEND US A MESSAGE
            </p>

            <h2 className="font-serif text-3xl text-[#593D46] md:text-4xl">
              How Can We Help?
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#8F777A]">
              Fill out the form below and we'll get back to you.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you! Your message has been received.");
                e.target.reset();
              }}
              className="mt-8 space-y-6"
            >
              <div>
                <label className="mb-2 block text-sm font-medium text-[#593D46]">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-[#EADBD5] bg-[#FFFDF9] px-5 py-4 text-sm outline-none transition focus:border-[#B57980]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#593D46]">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-[#EADBD5] bg-[#FFFDF9] px-5 py-4 text-sm outline-none transition focus:border-[#B57980]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#593D46]">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="What is this about?"
                  required
                  className="w-full rounded-xl border border-[#EADBD5] bg-[#FFFDF9] px-5 py-4 text-sm outline-none transition focus:border-[#B57980]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#593D46]">
                  Your Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Write your message here..."
                  required
                  className="w-full resize-none rounded-xl border border-[#EADBD5] bg-[#FFFDF9] px-5 py-4 text-sm outline-none transition focus:border-[#B57980]"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#704653] px-8 py-4 text-sm font-semibold tracking-wide text-white transition duration-300 hover:-translate-y-1 hover:bg-[#593D46] hover:shadow-lg"
              >
                Send Message
                <FiSend />
              </button>
            </form>
          </motion.div>

        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="bg-[#F8EFEB] px-6 py-20 text-center md:py-24">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-xs font-semibold tracking-[4px] text-[#B57980]">
            YOUR BEAUTY, OUR PRIORITY
          </p>

          <h2 className="font-serif text-4xl text-[#593D46] md:text-6xl">
            We're Always Here For <span className="italic text-[#B57980]">You.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#8F777A]">
            At Glowora, we believe every question deserves an answer
            and every customer deserves care.
          </p>

          <a
            href="/shop"
            className="mt-8 inline-flex rounded-full bg-[#704653] px-9 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#593D46]"
          >
            Explore Our Collection
          </a>
        </motion.div>

      </section>

    </div>
  );
};

export default Contact;


import { motion } from "framer-motion";
import {
  FiFileText,
  FiShoppingBag,
  FiCreditCard,
  FiTruck,
  FiRefreshCw,
  FiShield,
  FiUserCheck,
  FiAlertCircle,
  FiMail,
  FiArrowRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const terms = [
  {
    icon: FiUserCheck,
    title: "Acceptance of Terms",
    content:
      "By accessing or using the Glowora website, you agree to follow these Terms and Conditions. If you do not agree with any part of these terms, please discontinue using our website.",
  },
  {
    icon: FiShoppingBag,
    title: "Products & Descriptions",
    content:
      "We try our best to display accurate product descriptions, images, prices and details. However, slight variations in product appearance or packaging may occur. Product availability may change without prior notice.",
  },
  {
    icon: FiCreditCard,
    title: "Pricing & Payments",
    content:
      "All prices are displayed in Pakistani Rupees (PKR), unless stated otherwise. Prices may change at any time. Orders are subject to confirmation, and payment must be completed through the available payment methods.",
  },
  {
    icon: FiTruck,
    title: "Shipping & Delivery",
    content:
      "Delivery times are estimates and may vary depending on your location and other circumstances. Glowora is not responsible for delays caused by courier services or circumstances beyond our control.",
  },
  {
    icon: FiRefreshCw,
    title: "Returns & Refunds",
    content:
      "Return and refund requests are handled according to our applicable return policy. For hygiene and safety reasons, certain beauty and personal care products may not be eligible for return once opened or used.",
  },
  {
    icon: FiShield,
    title: "Privacy & Security",
    content:
      "Your privacy is important to us. Any personal information shared through our website is handled according to our Privacy Policy. We take reasonable steps to protect customer information.",
  },
  {
    icon: FiAlertCircle,
    title: "User Responsibilities",
    content:
      "You agree to provide accurate information when placing an order and to use this website only for lawful purposes. Any misuse, fraudulent activity or attempt to harm the website is prohibited.",
  },
  {
    icon: FiFileText,
    title: "Changes to These Terms",
    content:
      "Glowora reserves the right to update or modify these Terms and Conditions at any time. Changes will become effective once published on this page. We encourage you to review this page regularly.",
  },
];

function TermsConditions() {
  return (
    <main className="overflow-hidden bg-[#FFFDF9] text-[#593D46]">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[450px] items-center justify-center overflow-hidden bg-cover bg-center px-6 py-24 text-center md:min-h-[550px] md:py-32"
        style={{ backgroundImage: "url('/bgimage5.jpg')" }}
      >
        <div className="absolute inset-0 bg-[#39252B]/55"></div>

        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/20" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/20" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <FiFileText className="mx-auto mb-5 text-4xl text-white" />

          <p className="mb-4 text-xs font-semibold tracking-[5px] text-white/90">
            PLEASE READ CAREFULLY
          </p>

          <h1 className="font-serif text-5xl text-white md:text-7xl">
            Terms &
            <br />
            <span className="italic text-[#F2C6C6]">
              Conditions.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/90 md:text-base">
            Your experience matters to us. Please read our terms
            to understand the guidelines for using Glowora.
          </p>
        </motion.div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 md:px-12 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-[#EEDDD8] bg-[#FFF9F5] p-8 md:p-12"
          >
            <p className="mb-4 text-xs font-semibold tracking-[4px] text-[#B57980]">
              WELCOME TO GLOWORA
            </p>

            <h2 className="mb-5 font-serif text-3xl text-[#593D46] md:text-4xl">
              Terms of <span className="italic text-[#B57980]">Use</span>
            </h2>

            <p className="text-sm leading-8 text-[#806B70] md:text-base">
              Welcome to Glowora! These Terms and Conditions explain
              the rules and guidelines for accessing and using our
              website and services. By browsing our website or
              purchasing our products, you acknowledge that you have
              read and agreed to these terms.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-xs text-[#967F83]">
              <span className="rounded-full bg-[#F4E5E1] px-4 py-2">
                Last Updated: November 2026
              </span>
              <span>•</span>
              <span>Glowora Website Terms</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TERMS CARDS */}
      <section className="px-6 pb-24 md:px-12 lg:px-24">
        <div className="mx-auto max-w-6xl">

          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold tracking-[4px] text-[#B57980]">
              OUR GUIDELINES
            </p>

            <h2 className="font-serif text-3xl text-[#593D46] md:text-5xl">
              Important <span className="italic text-[#B57980]">Information</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#967F83]">
              Everything you need to know about shopping, payments,
              delivery and using our website.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {terms.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: (index % 2) * 0.12,
                  }}
                  whileHover={{ y: -6 }}
                  className="group rounded-2xl border border-[#F0E1DC] bg-white p-7 shadow-[0_8px_30px_rgba(89,61,70,0.04)] transition-all duration-300 hover:border-[#D9B6B2] hover:shadow-[0_15px_35px_rgba(89,61,70,0.09)] md:p-9"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8EAE5] text-2xl text-[#A96F78] transition-all duration-300 group-hover:bg-[#704653] group-hover:text-white">
                    <Icon />
                  </div>

                  <h3 className="mb-4 font-serif text-2xl text-[#593D46]">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-8 text-[#89767A]">
                    {item.content}
                  </p>

                  <div className="mt-6 h-[2px] w-12 bg-[#D9B6B2] transition-all duration-500 group-hover:w-24" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="relative overflow-hidden bg-[#704653] px-6 py-20 text-center md:py-24">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full border border-white/10" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mx-auto max-w-2xl"
        >
          <FiMail className="mx-auto mb-5 text-4xl text-[#F5C8BD]" />

          <p className="mb-4 text-xs font-semibold tracking-[4px] text-[#F5C8BD]">
            NEED MORE INFORMATION?
          </p>

          <h2 className="font-serif text-3xl text-white md:text-5xl">
            We're Here to <span className="italic text-[#F5C8BD]">Help.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-8 text-white/75">
            Have questions about our terms or need assistance?
            Our team would love to hear from you.
          </p>

          <Link
            to="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#F5C8BD] px-8 py-4 text-sm font-semibold text-[#593D46] transition-all duration-300 hover:bg-white hover:shadow-lg"
          >
            Contact Us
            <FiArrowRight />
          </Link>
        </motion.div>
      </section>

    </main>
  );
}

export default TermsConditions;

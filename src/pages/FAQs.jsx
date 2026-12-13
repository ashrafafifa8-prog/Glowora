import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus, FiMessageCircle } from "react-icons/fi";
import { Link } from "react-router-dom";

const faqData = [
  {
    category: "ORDERS & SHOPPING",
    questions: [
      {
        q: "How can I place an order?",
        a: "Browse our collection, select your favorite products, add them to your cart and proceed to checkout. Follow the checkout steps to complete your order.",
      },
      {
        q: "Can I change or cancel my order?",
        a: "If you need to change or cancel an order, contact our support team as soon as possible. Changes may not be possible once an order has been dispatched.",
      },
      {
        q: "How can I track my order?",
        a: "Once your order has been dispatched, you can use the tracking information shared with you to follow your delivery.",
      },
    ],
  },
  {
    category: "PAYMENTS & DELIVERY",
    questions: [
      {
        q: "Which payment methods are available?",
        a: "Available payment methods will be displayed during checkout. Please select from the options supported by our store.",
      },
      {
        q: "How long does delivery take?",
        a: "Delivery time depends on your location and courier service. Estimated delivery details can be shared when your order is confirmed.",
      },
      {
        q: "Do you deliver across Pakistan?",
        a: "Delivery availability depends on the serviceable areas of our courier partners. You can confirm your delivery location during checkout.",
      },
    ],
  },
  {
    category: "PRODUCTS & BEAUTY",
    questions: [
      {
        q: "Are your beauty products suitable for every skin type?",
        a: "Every skin type is different. Please check product descriptions and ingredients before purchasing. If you have sensitive skin, consider a patch test first.",
      },
      {
        q: "How do I choose the right skincare product?",
        a: "Consider your skin type and personal skincare needs. Read the product details and ingredient information before selecting a product.",
      },
      {
        q: "Are the products authentic?",
        a: "We aim to provide quality beauty and skincare products. Please review individual product descriptions for available details.",
      },
    ],
  },
  {
    category: "RETURNS & SUPPORT",
    questions: [
      {
        q: "Can I return or exchange a product?",
        a: "Return and exchange requests are subject to the store's applicable return policy. Please contact our team with your order details for assistance.",
      },
      {
        q: "What should I do if I receive a damaged item?",
        a: "Contact our support team and share your order details along with clear photos of the damaged item and packaging.",
      },
      {
        q: "How can I contact Glowora?",
        a: "You can reach us through the Contact Us page by submitting your name, email address and message.",
      },
    ],
  },
];

function FAQs() {
  const [activeQuestion, setActiveQuestion] = useState("0-0");

  return (
    <main className="bg-[#FFFDF9] text-[#593D46]">

{/* HERO */}
<section
  className="relative flex min-h-[450px] items-center justify-center overflow-hidden bg-cover bg-center px-6 py-24 text-center md:min-h-[550px] md:py-32"
  style={{
    backgroundImage: "url('/bgimage2.jpg')",
  }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/45"></div>

  {/* Decorative Circles */}
  <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/20" />
  <div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full border border-white/20" />

  {/* Hero Text */}
  <motion.div
    initial={{ opacity: 0, y: 35 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="relative z-10"
  >
    <p className="mb-4 text-xs font-semibold tracking-[5px] text-white/90">
      WE ARE HERE TO HELP
    </p>

    <h1 className="font-serif text-5xl text-white md:text-7xl">
      Frequently Asked
      <br />
      <span className="italic text-[#F2C6C6]">Questions.</span>
    </h1>

    <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/90 md:text-base">
      Find answers to common questions about shopping, orders,
      delivery and your beauty essentials.
    </p>
  </motion.div>
</section>


      {/* FAQ CONTENT */}
      <section className="mx-auto max-w-4xl px-6 py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-xs font-semibold tracking-[4px] text-[#B57980]">
            NEED SOME HELP?
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            How Can We Help You?
          </h2>
        </motion.div>

        <div className="space-y-12">
          {faqData.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="mb-5 border-b border-[#EEDFDA] pb-4 text-xs font-bold tracking-[3px] text-[#B57980]">
                {group.category}
              </h3>

              <div className="space-y-3">
                {group.questions.map((item, questionIndex) => {
                  const questionId = `${groupIndex}-${questionIndex}`;
                  const isOpen = activeQuestion === questionId;

                  return (
                    <div
                      key={item.q}
                      className="border border-[#EEDFDA] bg-white transition duration-300 hover:border-[#B57980]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveQuestion(isOpen ? "" : questionId)
                        }
                        className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left md:px-7"
                      >
                        <span className="font-serif text-base md:text-lg">
                          {item.q}
                        </span>

                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F8EAE5] text-[#704653]">
                          {isOpen ? <FiMinus /> : <FiPlus />}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-6 text-sm leading-8 text-[#8F777A] md:px-7">
                              {item.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-[#704653] px-6 py-16 text-center text-white">
        <FiMessageCircle className="mx-auto mb-5 text-3xl text-[#E8C8C5]" />

        <h2 className="font-serif text-3xl md:text-4xl">
          Still Have Questions?
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/75">
          We would love to hear from you. Send us your questions
          and our team will be happy to help.
        </p>

        <Link
          to="/contact"
          className="mt-8 inline-block bg-white px-9 py-4 text-xs font-bold tracking-wider text-[#704653] transition hover:bg-[#E8C8C5]"
        >
          CONTACT US
        </Link>
      </section>

    </main>
  );
}

export default FAQs;

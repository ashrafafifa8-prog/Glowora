
import { motion } from "framer-motion";
import {
  FiShield,
  FiLock,
  FiUserCheck,
  FiDatabase,
  FiMail,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const policies = [
  {
    icon: FiDatabase,
    title: "Information We Collect",
    text: "When you interact with Glowora, we may collect information such as your name, email address, phone number, shipping address and order details that you provide during shopping or checkout.",
  },
  {
    icon: FiUserCheck,
    title: "How We Use Your Information",
    text: "Your information may be used to process orders, arrange deliveries, respond to customer enquiries, improve your shopping experience and communicate important order updates.",
  },
  {
    icon: FiLock,
    title: "Payment & Security",
    text: "We take reasonable steps to protect the information you provide. Payment information should be handled through secure payment services. No online system can guarantee absolute security.",
  },
  {
    icon: FiShield,
    title: "Cookies & Website Usage",
    text: "Our website may use cookies or similar technologies to improve website functionality, remember preferences and understand how visitors interact with the store.",
  },
  {
    icon: FiUserCheck,
    title: "Sharing of Information",
    text: "Information may be shared with relevant service providers, such as delivery partners or payment processors, when necessary to complete your order or provide requested services.",
  },
  {
    icon: FiMail,
    title: "Your Choices & Contact",
    text: "You may contact us to ask about your personal information or request corrections. You can also opt out of promotional emails where an unsubscribe option is provided.",
  },
];

function PrivacyPolicy() {
  return (
    <main className="bg-[#FFFDF9] text-[#593D46]">

  
{/* HERO */}
<section
  className="relative flex min-h-[450px] items-center justify-center overflow-hidden bg-cover bg-center px-6 py-24 text-center md:min-h-[550px] md:py-32"
  style={{ backgroundImage: "url('/bgimage3.jpg')" }}
>
  {/* DARK OVERLAY */}
  <div className="absolute inset-0 bg-black/45"></div>

  {/* DECORATIVE CIRCLES */}
  <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/20" />
  <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/20" />

  {/* HERO CONTENT */}
  <motion.div
    initial={{ opacity: 0, y: 35 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="relative z-10"
  >
    <FiShield className="mx-auto mb-5 text-4xl text-white" />

    <p className="mb-4 text-xs font-semibold tracking-[5px] text-white/90">
      YOUR PRIVACY MATTERS
    </p>

    <h1 className="font-serif text-5xl text-white md:text-7xl">
      Privacy <span className="italic text-[#F2C6C6]">Policy.</span>
    </h1>

    <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/90 md:text-base">
      Your trust means everything to us. Learn how Glowora
      handles and protects the information you share with us.
    </p>
  </motion.div>
</section>


      {/* INTRO */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-l-2 border-[#B57980] bg-[#FFF9F5] p-7 md:p-10"
        >
          <p className="mb-3 text-xs font-bold tracking-[3px] text-[#B57980]">
            INTRODUCTION
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            Your Privacy, Our Priority.
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#8F777A]">
            At Glowora, we respect your privacy and are committed to
            handling your personal information responsibly. This
            Privacy Policy explains what information may be collected,
            how it may be used and the choices available to you when
            using our website.
          </p>

          <p className="mt-4 text-xs text-[#A99595]">
            Last updated: November 2026
          </p>
        </motion.div>
      </section>

      {/* POLICY CARDS */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold tracking-[4px] text-[#B57980]">
            TRANSPARENCY & TRUST
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            Understanding Our Policy
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {policies.map((policy, index) => {
            const Icon = policy.icon;

            return (
              <motion.div
                key={policy.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="border border-[#EEDFDA] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg md:p-9"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EAE5] text-xl text-[#B57980]">
                  <Icon />
                </div>

                <h3 className="font-serif text-2xl">
                  {policy.title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-[#8F777A]">
                  {policy.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* POLICY FOOTER */}
      <section className="bg-[#704653] px-6 py-16 text-center text-white">
        <h2 className="font-serif text-3xl md:text-4xl">
          Have a Privacy Concern?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75">
          If you have any questions about this policy or your
          information, please get in touch with our team.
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

export default PrivacyPolicy;

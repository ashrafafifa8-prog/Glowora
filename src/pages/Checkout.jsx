
import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiLock,
  FiCheck,
  FiCreditCard,
  FiTruck,
  FiGift,
  FiTag,
  FiShield,
  FiShoppingBag,
} from "react-icons/fi";

const initialProducts = [
  {
    id: 1,
    name: "Radiance Face Serum",
    detail: "30ml · Skincare",
    price: 2800,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=300",
  },
  {
    id: 2,
    name: "Velvet Rose Cream",
    detail: "50ml · Moisturizer",
    price: 1900,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=300",
  },
];

function Checkout() {
  const [products] = useState(initialProducts);
  const [delivery, setDelivery] = useState("standard");
  const [payment, setPayment] = useState("cod");
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postal: "",
  });

  const subtotal = products.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = delivery === "express" ? 350 : 200;
  const total = subtotal + shipping - discount;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "GLOW10") {
      setDiscount(Math.round(subtotal * 0.1));
      setCouponMessage("10% discount applied successfully!");
    } else {
      setDiscount(0);
      setCouponMessage("Invalid coupon code. Try GLOW10.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (step === 1) {
      setStep(2);
      return;
    }

    setOrderPlaced(true);
  };

  const inputClass =
    "w-full border-b border-[#E7DAD5] bg-transparent py-4 text-sm text-[#593D46] outline-none transition placeholder:text-[#B4A1A0] focus:border-[#A76B79]";

  if (orderPlaced) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFF9F5] px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg text-center"
        >
          <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-[#F2E3DD] text-4xl text-[#704653]">
            <FiCheck />
          </div>

          <p className="mb-4 text-xs tracking-[5px] text-[#B57980]">
            GLOWORA BEAUTY
          </p>

          <h1 className="font-serif text-5xl text-[#593D46]">
            Thank You!
          </h1>

          <p className="mt-5 leading-8 text-[#8F777A]">
            Your demo order has been submitted.
            Thank you for choosing Glowora.
          </p>

          <Link
            to="/shop"
            className="mt-9 inline-flex items-center gap-3 bg-[#704653] px-9 py-4 text-xs tracking-[2px] text-white transition hover:bg-[#B57980]"
          >
            CONTINUE SHOPPING <FiArrowRight />
          </Link>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF9F5] text-[#593D46]">

      {/* TOP NAVBAR */}
      <header className="border-b border-[#EDE1DC] bg-[#FFFDF9] px-6 py-6 md:px-16">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            to="/"
            className="font-serif text-3xl tracking-wide"
          >
            glowora<span className="text-[#B57980]">.</span>
          </Link>

          <div className="hidden items-center gap-3 text-xs tracking-[2px] text-[#A99595] sm:flex">
            <FiLock />
            SECURE CHECKOUT
          </div>

          <Link
            to="/cart"
            className="flex items-center gap-2 text-xs tracking-wider hover:text-[#B57980]"
          >
            <FiArrowLeft />
            BACK TO BAG
          </Link>
        </div>
      </header>

      {/* PAGE INTRO */}
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-12 md:px-16">
        <div className="text-center">
          <p className="mb-4 text-[10px] font-semibold tracking-[5px] text-[#B57980]">
            YOUR BEAUTY, YOUR MOMENT
          </p>

          <h1 className="font-serif text-5xl md:text-6xl">
            Almost <span className="italic text-[#B57980]">Yours.</span>
          </h1>

          <p className="mt-4 text-sm text-[#A99595]">
            Just a few details before your Glowora treasures arrive.
          </p>
        </div>

        {/* PROGRESS */}
        <div className="mx-auto mt-12 flex max-w-lg items-center justify-center">
          {[
            { number: 1, label: "Information" },
            { number: 2, label: "Payment" },
          ].map((item, index) => (
            <div key={item.number} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm ${
                    step >= item.number
                      ? "border-[#704653] bg-[#704653] text-white"
                      : "border-[#E7DAD5] text-[#A99595]"
                  }`}
                >
                  {step > item.number ? <FiCheck /> : item.number}
                </div>

                <span className="whitespace-nowrap text-[10px] tracking-wider">
                  {item.label}
                </span>
              </div>

              {index === 0 && (
                <div className="mx-4 mb-5 h-px flex-1 bg-[#E7DAD5]" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* MAIN CHECKOUT */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-24 md:grid-cols-[1.4fr_0.8fr] md:px-16">

        {/* LEFT FORM */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          className="border border-[#EDE1DC] bg-white p-7 md:p-10"
        >
          {step === 1 ? (
            <form onSubmit={handleSubmit}>

              <div className="mb-10 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EFEB] text-xl text-[#B57980]">
                  <FiShoppingBag />
                </div>

                <div>
                  <p className="text-[10px] tracking-[3px] text-[#B57980]">
                    STEP 01
                  </p>
                  <h2 className="mt-1 font-serif text-3xl">
                    Your Details
                  </h2>
                </div>
              </div>

              <div className="mb-10">
                <h3 className="mb-5 text-xs font-bold tracking-[2px]">
                  CONTACT INFORMATION
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">
                  <input
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                    placeholder="First Name *"
                    className={inputClass}
                  />

                  <input
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Last Name *"
                    className={inputClass}
                  />

                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="Email Address *"
                    className={`${inputClass} sm:col-span-2`}
                  />

                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="Phone Number *"
                    className={`${inputClass} sm:col-span-2`}
                  />
                </div>
              </div>

              <div className="mb-10">
                <h3 className="mb-5 text-xs font-bold tracking-[2px]">
                  SHIPPING ADDRESS
                </h3>

                <div className="space-y-2">
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    placeholder="House / Street Address *"
                    className={inputClass}
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <input
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      required
                      placeholder="City *"
                      className={inputClass}
                    />

                    <input
                      name="postal"
                      value={form.postal}
                      onChange={handleChange}
                      placeholder="Postal Code"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div className="mb-10">
                <h3 className="mb-5 text-xs font-bold tracking-[2px]">
                  DELIVERY METHOD
                </h3>

                <div className="space-y-3">
                  <label className={`flex cursor-pointer items-center justify-between border p-5 transition ${
                    delivery === "standard"
                      ? "border-[#704653] bg-[#FFF9F5]"
                      : "border-[#EDE1DC]"
                  }`}>
                    <div className="flex items-center gap-4">
                      <input
                        type="radio"
                        checked={delivery === "standard"}
                        onChange={() => setDelivery("standard")}
                        className="accent-[#704653]"
                      />
                      <div>
                        <p className="text-sm font-semibold">
                          Standard Delivery
                        </p>
                        <p className="mt-1 text-xs text-[#A99595]">
                          3–5 Business Days
                        </p>
                      </div>
                    </div>
                    <span className="text-sm">Rs. 200</span>
                  </label>

                  <label className={`flex cursor-pointer items-center justify-between border p-5 transition ${
                    delivery === "express"
                      ? "border-[#704653] bg-[#FFF9F5]"
                      : "border-[#EDE1DC]"
                  }`}>
                    <div className="flex items-center gap-4">
                      <input
                        type="radio"
                        checked={delivery === "express"}
                        onChange={() => setDelivery("express")}
                        className="accent-[#704653]"
                      />
                      <div>
                        <p className="text-sm font-semibold">
                          Express Delivery
                        </p>
                        <p className="mt-1 text-xs text-[#A99595]">
                          1–2 Business Days
                        </p>
                      </div>
                    </div>
                    <span className="text-sm">Rs. 350</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 bg-[#704653] px-6 py-5 text-xs font-bold tracking-[2px] text-white transition hover:bg-[#B57980]"
              >
                CONTINUE TO PAYMENT <FiArrowRight />
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-10 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EFEB] text-xl text-[#B57980]">
                  <FiCreditCard />
                </div>

                <div>
                  <p className="text-[10px] tracking-[3px] text-[#B57980]">
                    STEP 02
                  </p>
                  <h2 className="mt-1 font-serif text-3xl">
                    Payment Method
                  </h2>
                </div>
              </div>

              <div className="mb-8 border border-[#EDE1DC] p-5">
                <p className="mb-4 text-xs font-bold tracking-[2px]">
                  PAYMENT OPTIONS
                </p>

                <div className="space-y-4">
                  {[
                    {
                      id: "cod",
                      title: "Cash on Delivery",
                      desc: "Pay when your order arrives",
                    },
                    {
                      id: "bank",
                      title: "Bank Transfer",
                      desc: "Pay directly through bank transfer",
                    },
                    {
                      id: "card",
                      title: "Credit / Debit Card",
                      desc: "Secure online card payment",
                    },
                  ].map((item) => (
                    <label
                      key={item.id}
                      className={`flex cursor-pointer items-center gap-4 border p-4 transition ${
                        payment === item.id
                          ? "border-[#704653] bg-[#FFF9F5]"
                          : "border-[#EDE1DC]"
                      }`}
                    >
                      <input
                        type="radio"
                        checked={payment === item.id}
                        onChange={() => setPayment(item.id)}
                        className="accent-[#704653]"
                      />

                      <div>
                        <p className="text-sm font-semibold">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-[#A99595]">
                          {item.desc}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-8 bg-[#FFF9F5] p-5">
                <p className="text-xs font-bold tracking-[2px]">
                  SHIPPING DETAILS
                </p>
                <p className="mt-3 text-sm">
                  {form.firstName} {form.lastName}
                </p>
                <p className="mt-1 text-sm text-[#8F777A]">
                  {form.address}, {form.city}
                </p>
                <p className="mt-1 text-sm text-[#8F777A]">
                  {form.phone}
                </p>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 bg-[#704653] px-6 py-5 text-xs font-bold tracking-[2px] text-white transition hover:bg-[#B57980]"
              >
                PLACE DEMO ORDER <FiArrowRight />
              </button>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="mt-5 flex w-full items-center justify-center gap-2 text-xs tracking-wider text-[#8F777A] hover:text-[#704653]"
              >
                <FiArrowLeft /> BACK TO INFORMATION
              </button>
            </form>
          )}

          <div className="mt-8 flex items-center justify-center gap-3 border-t border-[#EDE1DC] pt-6 text-xs text-[#A99595]">
            <FiShield className="text-[#B57980]" />
            Your information is handled securely.
          </div>
        </motion.div>

        {/* RIGHT ORDER SUMMARY */}
        <aside className="h-fit bg-[#704653] p-7 text-white md:sticky md:top-8 md:p-9">

          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-[10px] tracking-[4px] text-white/60">
                YOUR SELECTION
              </p>
              <h2 className="mt-2 font-serif text-3xl">
                Order Summary
              </h2>
            </div>

            <FiShoppingBag className="text-2xl text-[#E8C8C5]" />
          </div>

          <div className="space-y-6">
            {products.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-20 object-cover"
                  />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#E8C8C5] text-xs text-[#704653]">
                    {item.quantity}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-center">
                  <h3 className="font-serif text-lg">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-white/55">
                    {item.detail}
                  </p>
                  <p className="mt-2 text-sm">
                    Rs. {item.price.toLocaleString("en-PK")}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* COUPON */}
          <div className="my-8 border-y border-white/15 py-7">
            <p className="mb-4 flex items-center gap-2 text-xs tracking-wider">
              <FiTag /> HAVE A PROMO CODE?
            </p>

            <div className="flex gap-2">
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Enter code"
                className="min-w-0 flex-1 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40"
              />

              <button
                type="button"
                onClick={applyCoupon}
                className="bg-[#E8C8C5] px-4 text-xs font-bold text-[#704653] transition hover:bg-white"
              >
                APPLY
              </button>
            </div>

            {couponMessage && (
              <p className="mt-3 text-xs text-[#E8C8C5]">
                {couponMessage}
              </p>
            )}

            <p className="mt-3 text-[10px] text-white/50">
              Try GLOW10 for 10% off.
            </p>
          </div>

          {/* PRICE DETAILS */}
          <div className="space-y-4 text-sm">
            <div className="flex justify-between text-white/70">
              <span>Subtotal</span>
              <span>Rs. {subtotal.toLocaleString("en-PK")}</span>
            </div>

            <div className="flex justify-between text-white/70">
              <span>Delivery</span>
              <span>Rs. {shipping.toLocaleString("en-PK")}</span>
            </div>

            <div className="flex justify-between text-[#E8C8C5]">
              <span>Discount</span>
              <span>- Rs. {discount.toLocaleString("en-PK")}</span>
            </div>
          </div>

          <div className="my-7 border-t border-white/20" />

          <div className="flex items-center justify-between">
            <span className="font-serif text-xl">Total</span>
            <div className="text-right">
              <p className="font-serif text-3xl">
                Rs. {total.toLocaleString("en-PK")}
              </p>
              <p className="mt-1 text-[10px] tracking-wider text-white/50">
                PKR · INCLUDING DELIVERY
              </p>
            </div>
          </div>

          <div className="mt-9 flex items-center gap-3 border border-white/15 bg-white/5 p-4">
            <FiGift className="shrink-0 text-2xl text-[#E8C8C5]" />
            <p className="text-xs leading-6 text-white/70">
              A little beauty surprise might be waiting in your package.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-[10px] tracking-wider text-white/50">
            <FiTruck /> BEAUTY DELIVERED WITH LOVE
          </div>
        </aside>
      </section>
    </main>
  );
}

export default Checkout;

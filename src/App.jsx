
import { Routes, Route } from "react-router-dom";

// Layout
import RootLayout from "./layouts/RootLayout";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import FAQs from "./pages/FAQs";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Reviews from "./pages/Reviews";
import TermsConditions from "./pages/TermsConditions";
import AddtoCart from "./pages/AddtoCart";
import Checkout from "./pages/Checkout";
import AIRecommendations from "./pages/AIRecommendations";

function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>

        {/* Main Pages */}
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="shop" element={<Shop />} />
        <Route path="contact" element={<Contact />} />
        <Route path="services" element={<Services />} />
        <Route path="faqs" element={<FAQs />} />
        <Route path="reviews" element={<Reviews />} />

        {/* AI Recommendations */}
        <Route
          path="ai-recommendations"
          element={<AIRecommendations />}
        />

        {/* Policies */}
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms-conditions" element={<TermsConditions />} />

        {/* Shopping Pages */}
        <Route path="cart" element={<AddtoCart />} />
        <Route path="checkout" element={<Checkout />} />

      </Route>
    </Routes>
  );
}

export default App;

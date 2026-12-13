
import { Outlet } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import ScrollToTop from "../components/common/ScrollToTop";
import FloatingAI from "../components/common/FloatingAI";

function RootLayout() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />

      {/* Glowora AI Floating Chat */}
      <FloatingAI />
    </>
  );
}

export default RootLayout;

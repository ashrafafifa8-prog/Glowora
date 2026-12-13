
import React, { useState } from "react";
import { FiMessageCircle, FiX, FiArrowRight, FiStar } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const FloatingAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      {/* FLOATING BUTTON */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[100] flex h-16 w-16 items-center justify-center rounded-full bg-[#704653] text-2xl text-white shadow-xl transition duration-300 hover:scale-110 hover:bg-[#593D46]"
      >
        {isOpen ? <FiX /> : <FiMessageCircle />}
      </button>

      {/* CHAT WINDOW */}
      {isOpen && (
        <div className="fixed bottom-24 right-5 z-[100] flex h-[470px] max-h-[75vh] w-[350px] max-w-[calc(100vw-40px)] flex-col overflow-hidden rounded-2xl border border-[#EADBD5] bg-[#FFFDF9] shadow-2xl">

          {/* HEADER */}
          <div className="flex items-center justify-between bg-[#704653] p-5 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-xl">
                <FiStar />
              </div>

              <div>
                <h3 className="font-serif text-lg">Glowora AI</h3>
                <p className="text-xs text-white/70">
                  Beauty Shopping Assistant
                </p>
              </div>
            </div>

            <button onClick={() => setIsOpen(false)}>
              <FiX size={20} />
            </button>
          </div>

          {/* CHAT BODY */}
          <div className="flex-1 overflow-y-auto p-5">
            <div className="max-w-[90%] rounded-2xl rounded-tl-none bg-[#F8EFEB] p-4">
              <p className="text-sm leading-6 text-[#593D46]">
                Hello! Welcome to Glowora.
                How can I help you discover your perfect beauty products?
              </p>
            </div>

            <div className="mt-5 space-y-3">
              <p className="text-xs font-semibold text-[#8F777A]">
                QUICK QUESTIONS
              </p>

              {[
                "Find products for dry skin",
                "Show me skincare products",
                "Suggest products under Rs. 3000"
              ].map((question, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsOpen(false);
                    navigate("/ai-recommendations");
                  }}
                  className="block w-full rounded-xl border border-[#EADBD5] bg-white p-3 text-left text-xs text-[#704653] transition hover:bg-[#F8EFEB]"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* FOOTER */}
          <div className="border-t border-[#EADBD5] p-4">
            <button
              onClick={() => {
                setIsOpen(false);
                navigate("/ai-recommendations");
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#704653] py-3 text-sm font-semibold text-white transition hover:bg-[#593D46]"
            >
              Get Product Recommendations
              <FiArrowRight />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingAI;

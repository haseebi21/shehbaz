// src/app/page.tsx

"use client";
import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center justify-center px-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mt-10">
        <h1 className="text-4xl md:text-6xl font-bold text-pink-900 mb-6">
          Welcome to GlowCare Company
        </h1>
        <p className="text-lg md:text-xl text-pink-700 leading-relaxed">
          We specialize in skincare and beauty creams designed to nourish,
          protect, and enhance your natural glow. Our mission is to bring safe,
          effective, and dermatologically tested creams to everyone.
        </p>
      </section>

      {/* Info Section */}
      <section className="mt-12 grid md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-pink-800 mb-3">
            Moisturizing Creams
          </h2>
          <p className="text-pink-700">
            Keep your skin hydrated and soft with our daily moisturizing
            formulas.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-pink-800 mb-3">
            Whitening Solutions
          </h2>
          <p className="text-pink-700">
            Brighten and even out your skin tone with safe and effective
            whitening creams.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-pink-800 mb-3">
            Anti-Aging Creams
          </h2>
          <p className="text-pink-700">
            Reduce wrinkles, fine lines, and restore youthful skin with our
            anti-aging range.
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-pink-800 mb-3">
            Sun Protection
          </h2>
          <p className="text-pink-700">
            Protect your skin from harmful UV rays with our SPF-based creams.
          </p>
        </div>

        {/* Card 5 */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-pink-800 mb-3">
            Herbal Products
          </h2>
          <p className="text-pink-700">
            Natural and herbal-based creams that are gentle and skin-friendly.
          </p>
        </div>

        {/* Card 6 */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-pink-800 mb-3">
            Dermatologist Tested
          </h2>
          <p className="text-pink-700">
            All our creams are tested and recommended by skincare experts for
            safety.
          </p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const onboardingData = [
  {
    title: "Discover Food Inspiration",
    description: "Temukan inspirasi kuliner baru setiap hari dan jelajahi berbagai resep dari seluruh dunia dengan Platefull.",
    image: "/onboarding-1.jpg",
    gradient: "from-black/40 via-pink-500/50 to-pink-600/80",
  },
  {
    title: "Learn with Ease",
    description: "Mulai dari langkah sederhana hingga teknik baru - Platefull memudahkan siapa pun untuk berkembang di dunia masak.",
    image: "/onboarding-2.jpg",
    gradient: "from-black/40 via-purple-500/50 to-purple-600/80",
  },
  {
    title: "Create & Share",
    description: "Unggah kreasi masakanmu, bagikan resep favorit, dan tunjukkan gaya unikmu di dapur.",
    image: "/onboarding-3.jpg",
    gradient: "from-black/40 via-orange-500/50 to-orange-600/80",
  },
];

export default function Onboarding() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < onboardingData.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Slide Content */}
      <div className="relative h-screen">
        {onboardingData.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className={`absolute inset-0 bg-gradient-to-b ${slide.gradient}`} />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-end px-6 pb-20">
              <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  {slide.title}
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  {slide.description}
                </p>

                {/* Progress Dots */}
                <div className="flex justify-center space-x-2 mb-6">
                  {onboardingData.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === currentSlide
                          ? "w-8 bg-pink-500"
                          : "w-2 bg-gray-400"
                      }`}
                    />
                  ))}
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between items-center">
                  {currentSlide > 0 ? (
                    <button
                      onClick={prevSlide}
                      className="text-gray-700 font-semibold hover:text-gray-900"
                    >
                      Previous
                    </button>
                  ) : (
                    <Link href="/" className="text-gray-700 font-semibold hover:text-gray-900">
                      Skip
                    </Link>
                  )}

                  {currentSlide < onboardingData.length - 1 ? (
                    <button
                      onClick={nextSlide}
                      className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-xl font-semibold transition-colors shadow-lg"
                    >
                      Next
                    </button>
                  ) : (
                    <Link href="/register">
                      <button className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-xl font-semibold transition-colors shadow-lg">
                        Get Started
                      </button>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

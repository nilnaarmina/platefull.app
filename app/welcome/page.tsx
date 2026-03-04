import Link from "next/link";
import Image from "next/image";

export default function Welcome() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/food-bg.jpg"
          alt="Food background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/40 to-pink-600/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-between min-h-screen px-6 py-12">
        {/* Logo and Title */}
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-32 h-32 bg-teal-800 rounded-full flex items-center justify-center mb-6 shadow-xl">
            <svg
              className="w-16 h-16 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.2-1.1-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z" />
            </svg>
          </div>
          
          <h1 className="text-5xl font-bold text-white mb-2 tracking-wide">
            Platefull
          </h1>
          <p className="text-white/90 text-lg">
            Taste, Share, and Inspire
          </p>
        </div>

        {/* Buttons */}
        <div className="w-full max-w-sm space-y-4">
          <Link href="/register">
            <button className="w-full bg-white text-gray-800 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-gray-50 transition-all">
              Create account
            </button>
          </Link>
          
          <Link href="/login">
            <button className="w-full bg-transparent border-2 border-white text-white py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all">
              Log In
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

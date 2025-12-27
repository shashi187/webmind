"use client";
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
export const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <>
      <nav className="relative top-10 z-50 max-w-208 mx-auto rounded-xl bg-white border-b border-gray-100">
        <div className="px-4 text-black sm:px-6 lg:px-2">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <img src="svgs/Logo/Logo.svg" alt="webmind logo" />
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-sm hover:text-gray-600">
                Home
              </a>
              <a href="#services" className="text-sm hover:text-gray-600 flex gap-1 items-center justify-center">
                Services
                <span className='border-blue-400 border p-0.5 rounded text-blue-400'>New</span>
              </a>
              <a href="#pricing" className="text-sm hover:text-gray-600">
                Pricing
              </a>
              <a href="#about" className="text-sm hover:text-gray-600">
                About
              </a>
              <a href="#contact" className="text-sm hover:text-gray-600">
                Contact
              </a>
            </div>

            <button className="hidden md:block px-2 py-2 bg-blue-400 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition">
              Get Started Free
            </button>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} className=''/>}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <a
                href="#home"
                className="block text-sm py-2 hover:text-gray-600"
              >
                Home
              </a>
              <a
                href="#services"
                className="block text-sm py-2 hover:text-gray-600"
              >
                Services
              </a>
              <a
                href="#pricing"
                className="block text-sm py-2 hover:text-gray-600"
              >
                Pricing
              </a>
              <a href="#about" className="block text-sm py-2 hover:text-gray-600">
                About
              </a>
              <a
                href="#contact"
                className="block text-sm py-2 hover:text-gray-600"
              >
                Contact
              </a>
              <button className="w-full mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">
                Get Started Free
              </button>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

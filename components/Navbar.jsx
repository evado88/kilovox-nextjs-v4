"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react"; // optional: install lucide-react for icons

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", url: "/" },
    { name: "Product", url: "/product" },
    { name: "Industry", url: "/industry" },
    { name: "Business", url: "/business" },
    { name: "Awards / Future Outlook", url: "/awards" },
    { name: "Why Choose Us", url: "/competitive-comparison" },
    { name: "Demo", url: "/demo" },
    { name: "Contact", url: "/contact" },
  ];

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            {/* Replace /logo.png with your logo path */}
            <Image
              src="/logo-k.jpg"
              alt="Logo"
              width={164}
              height={64}
              className="rounded"
            />
            <span className="ml-2 font-semibold text-lg">Kilovox</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => {
              return (
                <Link
                  key={item.name}
                  href={`${item.url}`}
                  className="hover:text-blue-400 transition"
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => {
              return (
                <Link
                  key={item.name}
                  href={`${item.url}`}
                  className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}

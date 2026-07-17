"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "Company reviews", href: "/reviews" },
    { name: "Find salaries", href: "/salaries" },
    { name: "Employers", href: "/get-started?role=employer" },
    { name: "Help", href: "/help" },
  ];

  return (
    <header className="w-full py-4 px-6 flex items-center justify-between bg-[#FFF8F0] border-b border-gray-200 font-sans">
      <Link href="/" className="text-2xl font-display font-bold text-emerald-600">QuickHire</Link>

      <div className="flex items-center gap-4">
        <Link
          href="/get-started"
          className="btn-wobble hidden md:inline-flex px-6 py-2 bg-[#86EFAC] hover:bg-[#6EE7B7] text-gray-800 rounded-full font-medium transition-colors"
        >
          Sign In
        </Link>
        <button 
          onClick={() => setIsOpen(true)} 
          className="btn-wobble p-2 hover:bg-emerald-50 rounded-lg transition-colors"
        >
          <Menu className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-[#FFF8F0]/60 backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed top-0 right-0 h-full w-72 bg-white shadow-2xl z-50 p-6 flex flex-col">
            <div className="flex justify-between items-center mb-8 border-b pb-4">
              <span className="font-display font-bold text-xl">Menu</span>
              <button onClick={() => setIsOpen(false)} className="btn-wobble p-2 hover:bg-gray-100 rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-4">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="btn-wobble text-lg text-gray-800 hover:text-emerald-600 border-b border-gray-50 pb-2 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/get-started"
                className="btn-wobble mt-4 bg-[#86EFAC] hover:bg-[#6EE7B7] text-gray-800 py-3 rounded-xl text-center font-bold transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Sign In
              </Link>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}

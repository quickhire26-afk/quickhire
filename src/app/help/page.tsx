"use client";

import Link from "next/link";
import { 
  Search, 
  User, 
  Briefcase, 
  Settings, 
  MessageCircle, 
  ArrowLeft,
  ExternalLink 
} from "lucide-react";

export default function HelpPage() {
  const categories = [
    {
      title: "For Job Seekers",
      icon: <User className="w-6 h-6 text-emerald-600" />,
      links: [
        { name: "How to apply for jobs", href: "#" },
        { name: "Uploading your resume to Cloudinary", href: "#" },
        { name: "Optimizing your profile score", href: "#" },
      ],
    },
    {
      title: "For Employers",
      icon: <Briefcase className="w-6 h-6 text-emerald-600" />,
      links: [
        { name: "Posting your first job", href: "#" },
        { name: "Managing premium boosts", href: "#" },
        { name: "Reviewing applications", href: "#" },
      ],
    },
    {
      title: "Technical Support",
      icon: <Settings className="w-6 h-6 text-emerald-600" />,
      links: [
        { name: "Troubleshooting Login errors", href: "#" },
        { name: "Installing the PWA on your home screen", href: "#" },
        { name: "Cloudflare troubleshooting", href: "/help/cloudflare" },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFF8F0] text-gray-900 font-sans">
      {/* Sticky Header */}
      <div className="sticky top-0 bg-[#FFF8F0]/80 backdrop-blur-md border-b border-gray-200 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-emerald-600 font-semibold">
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </Link>
          <h1 className="font-display text-xl font-bold">Help Center</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Search Bar Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold mb-4">How can we help?</h2>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search help articles..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {categories.map((cat) => (
            <div key={cat.title} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <div className="mb-4 bg-emerald-50 w-12 h-12 rounded-2xl flex items-center justify-center">
                {cat.icon}
              </div>
              <h3 className="font-display font-bold text-lg mb-4">{cat.title}</h3>
              <ul className="space-y-3">
                {cat.links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-600 hover:text-emerald-600 text-sm flex items-center gap-1">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Chatbot & Discord Promo */}
        <div className="bg-emerald-600 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-display font-bold mb-2">Need immediate assistance?</h3>
            <p className="opacity-90">Our AI assistant and human support team are ready to help.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <button className="btn-wobble bg-white text-emerald-700 px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Ask Assistant
            </button>
            <Link 
              href="https://discord.com" 
              className="btn-wobble bg-emerald-700 border border-emerald-500 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-5 h-5" />
              Discord Support
            </Link>
          </div>
        </div>

        <div className="mt-12 text-center text-sm text-gray-500">
          <p>© 2026 QuickHire. Built for high-performance talent matching.</p>
        </div>
      </div>
    </main>
  );
}

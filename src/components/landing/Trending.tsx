"use client";

import { useState } from "react";

export default function Trending() {
  const [open, setOpen] = useState(true);

  const searches = [
    "Anguilla, Vi", "Aurora, Co 80018", "Applewood, Co", "Remote Dallas, Tx",
    "City Of Atlanta, Ga", "Remote Florida", "Alsea, Or", "Ashford, Al",
    "Remote Knoxville, Tn", "Alamogordo, Nm", "Abrams, Wi", "Adams, Mn",
    "Aloha, Or", "Ainsworth, Ne", "Arlington Heights, Oh", "Work From Home St. Louis, Mo"
  ];

  const jobs = [
    "Receptionist Lincoln Park, Il", "Part Time New York, Ny", "Remote Work From Home",
    "Houston, Tx", "Hiring Immediately City Of Chicago, Il", "Part Time Kearny Mesa, Ca",
    "Part Time San Marcos, Tx", "Part Time Summerlin, Nv", "Part Time Bellingham, Wa",
    "Part Time Eugene, Or", "Part Time Aurora, Co", "Part Time Springfield, Mo",
    "Part Time Washington, Dc", "Part Time Manhattan, Nv", "Part Time City Of New York, Ny",
    "Server Denver, Co"
  ];

  const locations = [
    "Rochester, Ny", "San Francisco, Ca", "Clarksville, Tn", "Charlotte, Nc",
    "Houston, Tx", "Anywhere", "Phoenix, Az", "Philadelphia, Pa",
    "Baltimore, Md", "Yuma, Az", "Denver, Co", "New Jersey",
    "Greenville, Sc", "Boston, Ma", "Nashville, Tn", "Columbia, Sc"
  ];

  const companies = [
    "Goodwill", "Verizon", "Labcorp Courier", "Walmart", "Ymca", "Microsoft",
    "Humana", "United Healthcare Remote", "Optum", "Ge", "Honeywell",
    "Anthem Remote", "Burger King", "Lowes", "AT&T", "Marriott"
  ];

  return (
    <div className="max-w-7xl mx-auto mt-20 px-6">
      {/* Toggle header */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-center gap-2 text-gray-600 mb-8 mx-auto no-wobble"
      >
        <span className="text-xl font-medium">What&apos;s trending on QuickHire</span>
        <svg
          className={`w-5 h-5 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Grid of columns */}
      {open && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Trending Searches */}
          <div>
            <h3 className="font-semibold text-emerald-500 mb-3">Trending Searches</h3>
            <ul className="space-y-1 text-sm text-blue-700">
              {searches.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Trending Jobs */}
          <div>
            <h3 className="font-semibold text-emerald-500 mb-3">Trending Jobs</h3>
            <ul className="space-y-1 text-sm text-blue-700">
              {jobs.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Trending Locations */}
          <div>
            <h3 className="font-semibold text-emerald-500 mb-3">Trending Locations</h3>
            <ul className="space-y-1 text-sm text-blue-700">
              {locations.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Trending Companies */}
          <div>
            <h3 className="font-semibold text-emerald-500 mb-3">Trending Companies</h3>
            <ul className="space-y-1 text-sm text-blue-700">
              {companies.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

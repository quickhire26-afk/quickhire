"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";

export default function SearchBar() {
  const supabase = createClient();

  const [jobQuery, setJobQuery] = useState("");
  const [locQuery, setLocQuery] = useState("St. Louis, MO");
  const [jobSuggestions, setJobSuggestions] = useState<{ title: string }[]>([]);
  const [showJobDropdown, setShowJobDropdown] = useState(false);

  useEffect(() => {
    if (jobQuery.length < 2) {
      setJobSuggestions([]);
      setShowJobDropdown(false);
      return;
    }

    const timer = setTimeout(async () => {
      const { data } = await supabase.rpc("suggest_titles", { query: jobQuery });
      setJobSuggestions(data || []);
      setShowJobDropdown(true);
    }, 300);

    return () => clearTimeout(timer);
  }, [jobQuery, supabase]);

  const handleSearch = () => {
    console.log("Search for:", jobQuery, "in", locQuery);
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 px-4 sm:px-6">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-2 flex flex-row flex-nowrap items-center h-14 sm:h-16">
        {/* Job Title Input */}
        <div className="flex-1 flex items-center px-2 sm:px-6 h-full border-r border-gray-200 relative min-w-0">
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 mr-1 sm:mr-3 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Job title..."
            className="flex-1 outline-none text-sm sm:text-lg placeholder-gray-400 h-full min-w-0"
            value={jobQuery}
            onChange={(e) => setJobQuery(e.target.value)}
            onFocus={() => { if (jobSuggestions.length > 0) setShowJobDropdown(true); }}
            onBlur={() => setTimeout(() => setShowJobDropdown(false), 150)}
          />

          {showJobDropdown && jobSuggestions.length > 0 && (
            <ul className="absolute z-20 top-full left-0 w-full bg-white border border-gray-100 mt-2 rounded-2xl shadow-xl overflow-hidden">
              {jobSuggestions.map((item, i) => (
                <li
                  key={i}
                  className="px-4 sm:px-6 py-3 hover:bg-emerald-50 cursor-pointer text-gray-700 text-sm sm:text-base"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setJobQuery(item.title);
                    setShowJobDropdown(false);
                  }}
                >
                  {item.title}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Location Input */}
        <div className="flex-1 flex items-center px-2 sm:px-6 h-full min-w-0">
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 mr-1 sm:mr-3 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <input
            type="text"
            value={locQuery}
            onChange={(e) => setLocQuery(e.target.value)}
            className="flex-1 outline-none text-sm sm:text-lg h-full min-w-0"
          />
        </div>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="flex-shrink-0 bg-[#86EFAC] hover:bg-[#6EE7B7] px-4 sm:px-8 h-full rounded-2xl sm:rounded-3xl font-semibold text-sm sm:text-lg text-gray-800 transition-all"
        >
          Search
        </button>
      </div>
    </div>
  );
}

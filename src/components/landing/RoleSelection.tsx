"use client";

import { useRouter } from "next/navigation";

export default function RoleSelection() {
  const router = useRouter();

  const handleRoleSelection = (role: 'jobseeker' | 'employer') => {
    console.log(`User selected: ${role}`);
    router.push(`/login?role=${role}`);
  };

  return (
    <div className="max-w-2xl w-full mx-auto py-12 px-6">
      {/* Logo */}
      <div className="flex justify-center mb-8">
        <span className="text-5xl font-bold tracking-tighter text-emerald-600">QuickHire</span>
      </div>

      <div className="text-center mb-10">
        <h1 className="text-4xl font-semibold mb-3">What brings you to QuickHire?</h1>
        <p className="text-gray-600 text-lg">Choose your role to get started</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Job Seeker Card (button) */}
        <button
          onClick={() => handleRoleSelection('jobseeker')}
          className="bg-white border-2 border-transparent hover:border-emerald-300 rounded-3xl p-8 cursor-pointer text-center transition-all hover:-translate-y-2 shadow-sm hover:shadow-lg"
        >
          <div className="text-6xl mb-6">👤</div>
          <h2 className="text-2xl font-semibold mb-2">Job Seeker</h2>
          <p className="text-gray-600 mb-6">I&apos;m looking for my next opportunity</p>
          <div className="bg-[#86EFAC] w-full py-4 rounded-3xl font-semibold text-lg">
            Continue as Job Seeker
          </div>
        </button>

        {/* Employer Card (button) */}
        <button
          onClick={() => handleRoleSelection('employer')}
          className="bg-white border-2 border-transparent hover:border-emerald-300 rounded-3xl p-8 cursor-pointer text-center transition-all hover:-translate-y-2 shadow-sm hover:shadow-lg"
        >
          <div className="text-6xl mb-6">🏢</div>
          <h2 className="text-2xl font-semibold mb-2">Employer</h2>
          <p className="text-gray-600 mb-6">I&apos;m hiring talented people</p>
          <div className="bg-[#86EFAC] w-full py-4 rounded-3xl font-semibold text-lg">
            Continue as Employer
          </div>
        </button>
      </div>

      {/* Back Link */}
      <div className="text-center mt-10">
        <button
          onClick={() => router.back()}
          className="text-gray-500 hover:text-emerald-600 flex items-center justify-center gap-2"
        >
          <span>← Back</span>
        </button>
      </div>
    </div>
  );
}

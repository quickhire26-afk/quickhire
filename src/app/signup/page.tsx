import { Suspense } from "react";
import SignupForm from "@/components/SignupForm";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-[#FFF8F0] flex items-center justify-center py-12">
      <Suspense fallback={<div className="text-gray-500">Loading...</div>}>
        <SignupForm />
      </Suspense>
    </main>
  );
}

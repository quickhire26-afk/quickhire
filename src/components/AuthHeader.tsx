import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface Props {
  showBack?: boolean;
}

export default function AuthHeader({ showBack = false }: Props) {
  return (
    <header className="flex items-center justify-between p-6">
      {showBack ? (
        <Link href="/get-started" className="flex items-center gap-2 text-gray-600 hover:text-emerald-600 transition-colors">
          <ChevronLeft className="w-5 h-5" /> Back
        </Link>
      ) : (
        <div />
      )}
      <Link href="/" className="text-2xl font-bold text-emerald-600">QuickHire</Link>
      <div className="w-20" /> {/* spacer for centering */}
    </header>
  );
}

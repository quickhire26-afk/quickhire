import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 text-sm">
          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-600">
              <li><Link href="#" className="hover:text-emerald-600">About</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">Hiring Lab</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">Work at QuickHire</Link></li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-semibold mb-4">Explore</h4>
            <ul className="space-y-2 text-gray-600">
              <li><Link href="#" className="hover:text-emerald-600">Browse Jobs</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">Browse Companies</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">Salaries</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">Career Advice</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-600">
              <li><Link href="#" className="hover:text-emerald-600">Help</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">Post a Job</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">QuickHire Events</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-600">
              <li><Link href="#" className="hover:text-emerald-600">Privacy Center</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">Accessibility</Link></li>
              <li><Link href="#" className="hover:text-emerald-600">Terms</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between text-xs text-gray-500">
          <div>© 2026 QuickHire • All rights reserved</div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-emerald-600">Your Privacy Choices</Link>
            <Link href="#" className="hover:text-emerald-600">Accessibility</Link>
            <Link href="#" className="hover:text-emerald-600">Privacy Center</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

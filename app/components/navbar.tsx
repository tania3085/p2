// app/components/Navbar.jsx
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="inset-x-0 top-0 z-50 border-b border-gray-200/60 dark:border-blue-800/60 bg-white/80 dark:bg-blue-950/80 backdrop-blur-lg">
      <nav className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white"
          >
            Tania<span className="text-indigo-600">.</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
            {[
              ["Home", "/"],
              ["About", "/about"],
              ["Services", "/services"],
              ["Courses", "/courses"],
              ["Blog", "/blog"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <li key={label}>
                <Link
                  href={href}
                  className="relative text-white-700 dark:text-white-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-indigo-600 after:transition-all hover:after:w-full"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-4">

            {/* CTA */}
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 hover:shadow-md transition"
            >
              Work With Me
            </Link>

            {/* Mobile Toggle */}
            <label
              htmlFor="menu-toggle"
              className="md:hidden cursor-pointer rounded-lg p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </label>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <input type="checkbox" id="menu-toggle" className="peer hidden" />
      <div className="md:hidden hidden peer-checked:block border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <ul className="space-y-4 px-6 py-6 text-sm font-medium">
          {[
            ["Home", "/"],
            ["About", "/about"],
            ["Services", "/services"],
            ["Courses", "/courses"],
            ["Blog", "/blog"],
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <li key={label}>
              <Link
                href={href}
                className="block rounded-lg px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                {label}
              </Link>
            </li>
          ))}

          <li>
            <Link
              href="/contact"
              className="block rounded-xl bg-indigo-600 px-4 py-2 text-center font-semibold text-white hover:bg-indigo-700 transition"
            >
              Work With Me
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}

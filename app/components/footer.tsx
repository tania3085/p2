import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6 py-16">

        {/* Top */}
        <div className="grid gap-12 md:grid-cols-4">

          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white"
            >
              Tania<span className="text-indigo-600">.</span>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Tech educator and full-stack developer helping people build,
              grow, and scale with modern web technologies.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900 dark:text-white">
              Pages
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link href="/" className="text-gray-600 hover:text-indigo-600 dark:text-gray-400">Home</Link></li>
              <li><Link href="/about" className="text-gray-600 hover:text-indigo-600 dark:text-gray-400">About</Link></li>
              <li><Link href="/services" className="text-gray-600 hover:text-indigo-600 dark:text-gray-400">Services</Link></li>
              <li><Link href="/courses" className="text-gray-600 hover:text-indigo-600 dark:text-gray-400">Courses</Link></li>
              <li><Link href="/blog" className="text-gray-600 hover:text-indigo-600 dark:text-gray-400">Blog</Link></li>
              <li><Link href="/contact" className="text-gray-600 hover:text-indigo-600 dark:text-gray-400">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900 dark:text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li>Full-Stack Development</li>
              <li>Tech Education</li>
              <li>Digital Marketing</li>
              <li>Mentorship</li>
              <li>SaaS Consulting</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900 dark:text-white">
              Get in touch
            </h3>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              Questions or ideas? Let’s talk.
            </p>

            <a
              href="mailto:hello@tania.dev"
              className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:underline"
            >
              hello@tania.dev
            </a>

            <div className="mt-6 flex gap-4 text-sm">
              <Link href="#" className="text-gray-600 hover:text-indigo-600 dark:text-gray-400">
                LinkedIn
              </Link>
              <Link href="#" className="text-gray-600 hover:text-indigo-600 dark:text-gray-400">
                GitHub
              </Link>
              <Link href="#" className="text-gray-600 hover:text-indigo-600 dark:text-gray-400">
                Twitter / X
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col gap-4 border-t border-gray-200 dark:border-gray-800 pt-8 sm:flex-row sm:items-center sm:justify-between text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} Tania. All rights reserved.
          </p>
          <p>
            Built with Next.js & Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
}

import Link from "next/link";
const page = () => {
  return (


    <main className="pt-28 pb-24 bg-white dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6">

        {/* Hero */}
        <section className="max-w-3xl">
          <p className="mb-3 inline-block rounded-full bg-indigo-50 px-4 py-1 text-sm font-medium text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            Contact
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Let’s talk about what you want to build
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            Whether you’re interested in working together, enrolling in a course,
            or just have a question — feel free to reach out. I read every message.
          </p>
        </section>

        {/* Content */}
        <section className="mt-20 grid gap-16 lg:grid-cols-2 items-start">

          {/* Contact Form */}
          <div className="rounded-3xl border border-gray-200 dark:border-gray-800 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Send a message
            </h2>

            <form className="mt-8 space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-gray-300"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-gray-300"
                />
              </div>

              {/* Reason */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  What are you reaching out about?
                </label>
                <select
                  className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-gray-300"
                >
                  <option>Project / Consulting</option>
                  <option>Courses / Training</option>
                  <option>Mentorship</option>
                  <option>Speaking / Workshop</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell me a bit about your goals or questions..."
                  className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-gray-300"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Info / Trust */}
          <div className="space-y-10">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                What happens next?
              </h3>
              <ul className="mt-4 space-y-3 text-gray-600 dark:text-gray-400">
                <li>• I’ll review your message personally</li>
                <li>• You’ll get a response within 24–48 hours</li>
                <li>• If it’s a good fit, we’ll discuss next steps</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Prefer email?
              </h3>
              <p className="mt-3 text-gray-600 dark:text-gray-400">
                You can also reach me directly at
                <br />
                <a
                  href="mailto:hello@tania.dev"
                  className="font-medium text-indigo-600 hover:underline"
                >
                  hello@tania.dev
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Connect online
              </h3>
              <div className="mt-4 flex gap-4">
                <Link
                  href="#"
                  className="text-gray-600 hover:text-indigo-600 dark:text-gray-400"
                >
                  LinkedIn
                </Link>
                <Link
                  href="#"
                  className="text-gray-600 hover:text-indigo-600 dark:text-gray-400"
                >
                  GitHub
                </Link>
                <Link
                  href="#"
                  className="text-gray-600 hover:text-indigo-600 dark:text-gray-400"
                >
                  Twitter / X
                </Link>
              </div>
            </div>
          </div>

        </section>

      </div>
    </main>
  );
}


export default page
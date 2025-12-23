import Link from "next/link";
const page = () => {
  return (
    <main className="pt-28 pb-24 bg-white dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6">

        {/* Hero */}
        <section className="max-w-3xl">
          <p className="mb-3 inline-block rounded-full bg-indigo-50 px-4 py-1 text-sm font-medium text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            Blog
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Writing about building, teaching, and growing with tech
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            I share practical insights on full-stack development, Next.js,
            Django, and digital marketing — focused on real-world usage,
            clarity, and long-term understanding.
          </p>
        </section>

        {/* Featured Post */}
        <section className="mt-20">
          <Link
            href="/blog/how-to-think-like-a-full-stack-developer"
            className="group block rounded-3xl border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-lg transition"
          >
            <div className="grid md:grid-cols-2">
              <div className="p-8">
                <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                  Featured
                </span>

                <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 transition">
                  How to Think Like a Full-Stack Developer
                </h2>

                <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                  Beyond frameworks and tools, full-stack development is about
                  decision-making, trade-offs, and understanding the whole system.
                </p>

                <p className="mt-6 text-sm text-gray-500">
                  8 min read · Full-Stack
                </p>
              </div>

              <div className="hidden md:block bg-gradient-to-br from-indigo-500/20 to-purple-500/20" />
            </div>
          </Link>
        </section>

        {/* Posts Grid */}
        <section className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Next.js App Router Explained Simply",
              category: "Next.js",
              read: "6 min read",
              link: "/blog/nextjs-app-router-explained",
            },
            {
              title: "Django vs Next.js: When to Use What",
              category: "Backend",
              read: "7 min read",
              link: "/blog/django-vs-nextjs",
            },
            {
              title: "Why Developers Should Learn Marketing",
              category: "Career",
              read: "5 min read",
              link: "/blog/developers-and-marketing",
            },
            {
              title: "Building a SaaS MVP the Right Way",
              category: "SaaS",
              read: "9 min read",
              link: "/blog/saas-mvp-guide",
            },
            {
              title: "Clean Code vs Shipping Fast",
              category: "Engineering",
              read: "6 min read",
              link: "/blog/clean-code-vs-speed",
            },
            {
              title: "Teaching Tech: What Actually Works",
              category: "Education",
              read: "4 min read",
              link: "/blog/teaching-tech-effectively",
            },
          ].map((post) => (
            <Link
              key={post.title}
              href={post.link}
              className="group block rounded-2xl border border-gray-200 dark:border-gray-800 p-6 hover:border-indigo-500 transition"
            >
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                {post.category}
              </p>

              <h3 className="mt-2 text-lg font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 transition">
                {post.title}
              </h3>

              <p className="mt-4 text-sm text-gray-500">
                {post.read}
              </p>
            </Link>
          ))}
        </section>

        {/* Newsletter */}
        <section className="mt-32 rounded-3xl bg-gray-100 dark:bg-gray-900 px-8 py-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Get new posts in your inbox
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-400">
            Short, practical insights on development, teaching, and growth.
            No spam — only useful content.
          </p>

          <form className="mx-auto mt-8 flex max-w-md gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-gray-300"
            />
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition"
            >
              Subscribe
            </button>
          </form>
        </section>

      </div>
    </main>
  );
}



export default page
import Image from "next/image";
  import Link from "next/link";
export default function Home() {
  return (
    <main className="bg-white dark:bg-gray-950">

      {/* HERO */}
      <section className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 grid gap-14 md:grid-cols-2 items-center">

          {/* Left */}
          <div>
            <p className="mb-4 inline-block rounded-full bg-indigo-50 px-4 py-1 text-sm font-medium text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              Tech Educator • Full-Stack Developer
            </p>

            <h1 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
              Building skills,
              <br />
              products & confidence
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
              I’m <span className="font-semibold text-gray-900 dark:text-white">Tania</span> —
              a tech educator and full-stack developer specializing in
              <strong> Next.js</strong>, <strong>Django</strong>, and
              digital marketing. I help people learn, build, and scale real-world products.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/courses"
                className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition"
              >
                Explore Courses
              </Link>

              <Link
                href="/services"
                className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 transition"
              >
                View Services
              </Link>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center">
            <div className="relative h-[420px] w-[340px] rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900">
              <Image
                src="/tania.jpg"
                alt="Tania – Tech Educator and Full-Stack Developer"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Decorative Glow */}
            <div className="absolute -z-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
          </div>

        </div>
      </section>

   

    

      {/* TRUST / STACK */}
      <section className="py-20 border-t border-gray-200 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center text-sm font-medium text-gray-500">
            Technologies & Focus Areas
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {["Next.js", "Django", "Tailwind CSS", "PostgreSQL", "APIs", "SEO", "SaaS"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            How I Can Help
          </h2>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Tech Education",
                desc: "Courses and mentoring focused on clarity, confidence, and real-world skills.",
              },
              {
                title: "Full-Stack Development",
                desc: "Building scalable applications using modern tools and best practices.",
              },
              {
                title: "Digital Marketing",
                desc: "Helping products grow through SEO, analytics, and strategy.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-200 dark:border-gray-800 p-8 hover:border-indigo-500 transition"
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-gray-600 dark:text-gray-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/services"
            className="mt-12 inline-block text-sm font-semibold text-indigo-600 hover:underline"
          >
            View all services →
          </Link>
        </div>
      </section>

      {/* COURSES PREVIEW */}
      <section className="py-28 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Learn with Confidence
          </h2>

          <p className="mt-4 max-w-2xl text-gray-600 dark:text-gray-400">
            Courses designed to help you actually build things — not just watch videos.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Full-Stack Web Development",
              "Next.js for Production",
              "Django for Real Projects",
            ].map((course) => (
              <div
                key={course}
                className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-6"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {course}
                </h3>
              </div>
            ))}
          </div>

          <Link
            href="/courses"
            className="mt-12 inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition"
          >
            Explore Courses
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
            Ready to move forward?
          </h2>

          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Whether you want to learn, build, or grow — I’m here to help.
          </p>

          <Link
            href="/contact"
            className="mt-10 inline-block rounded-xl bg-indigo-600 px-8 py-4 text-sm font-semibold text-white hover:bg-indigo-700 transition"
          >
            Get in Touch
          </Link>
        </div>
      </section>

    </main>
  );
}

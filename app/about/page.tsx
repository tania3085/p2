import Link from "next/link";
const page = () => {
  return (


    <main className="pt-28 pb-20 bg-white dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6">

        {/* Hero */}
        <section className="grid gap-12 md:grid-cols-2 items-center">
          <div>
            <p className="mb-3 inline-block rounded-full bg-indigo-50 px-4 py-1 text-sm font-medium text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              About Me
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              I help people build, grow, and scale with technology
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
              I’m <span className="font-semibold text-gray-900 dark:text-white">Tania</span>,
              a tech educator and full-stack developer with a strong foundation in
              digital marketing. I specialize in building real-world products and
              teaching practical skills using <span className="font-medium">Next.js</span>,
              <span className="font-medium"> Django</span>, and modern growth strategies.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                href="/contact"
                className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition"
              >
                Work With Me
              </Link>

              <Link
                href="/courses"
                className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 transition"
              >
                View Courses
              </Link>
            </div>
          </div>

          {/* Profile Card */}
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-8">
            <ul className="space-y-4 text-gray-700 dark:text-gray-300">
              <li><span className="font-medium">Role:</span> Tech Educator & Full-Stack Developer</li>
              <li><span className="font-medium">Expertise:</span> Digital Marketing, Web Apps, SaaS</li>
              <li><span className="font-medium">Stack:</span> Next.js, Django, Tailwind, PostgreSQL</li>
              <li><span className="font-medium">Focus:</span> Practical learning & real-world impact</li>
            </ul>
          </div>
        </section>

        {/* Divider */}
        <div className="my-20 h-px bg-gray-200 dark:bg-gray-800" />

        {/* Mission */}
        <section className="grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              My Mission
            </h2>
          </div>

          <div className="md:col-span-2 space-y-6 text-gray-600 dark:text-gray-400 leading-relaxed">
            <p>
              My mission is to make technology accessible, practical, and empowering.
              I believe learning should lead directly to building — whether that’s
              launching a product, improving a business, or advancing a career.
            </p>

            <p>
              By combining <strong>engineering</strong> with <strong>marketing strategy</strong>,
              I help individuals and teams not only build applications, but also
              understand how to position, grow, and scale them.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section className="mt-24">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            What I Do
          </h2>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Tech Education",
                desc: "Teaching modern full-stack development with a focus on real projects and clarity.",
              },
              {
                title: "Full-Stack Development",
                desc: "Building scalable applications using Next.js, Django, APIs, and databases.",
              },
              {
                title: "Digital Marketing",
                desc: "Applying SEO, funnels, and analytics to ensure products actually grow.",
              },
              {
                title: "Mentorship",
                desc: "Guiding learners and developers through career and project challenges.",
              },
              {
                title: "SaaS & Product Building",
                desc: "From idea to launch with performance, UX, and growth in mind.",
              },
              {
                title: "Consulting",
                desc: "Helping teams improve architecture, strategy, and delivery.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6 hover:shadow-md dark:hover:shadow-none transition"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-gray-600 dark:text-gray-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-28 rounded-3xl bg-indigo-600 px-8 py-16 text-center text-white">
          <h2 className="text-3xl font-bold">
            Let’s build something meaningful
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-indigo-100">
            Whether you’re learning, building, or scaling — I’d love to help you move forward with confidence.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 transition"
          >
            Get in Touch
          </Link>
        </section>

      </div>
    </main>
  );
}

 

export default page
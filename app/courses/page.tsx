import Link from "next/link";
const page = () => {
  return (
    <main className="pt-28 pb-24 bg-white dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6">

        {/* Hero */}
        <section className="max-w-3xl">
          <p className="mb-3 inline-block rounded-full bg-indigo-50 px-4 py-1 text-sm font-medium text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            Courses
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Learn skills that actually get used in the real world
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            My courses are designed to help you move from theory to practice.
            You’ll build real projects, understand real workflows, and gain
            confidence using modern tools like <strong>Next.js</strong> and
            <strong> Django</strong>.
          </p>
        </section>

        {/* Courses Grid */}
        <section className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Full-Stack Web Development",
              level: "Beginner → Advanced",
              desc: "A complete roadmap to building modern, scalable web applications from scratch.",
              stack: ["Next.js", "Django", "PostgreSQL", "APIs"],
              link: "/courses/full-stack",
            },
            {
              title: "Next.js for Production",
              level: "Intermediate",
              desc: "Learn how to build fast, SEO-friendly, and production-ready apps with Next.js.",
              stack: ["App Router", "Auth", "Performance", "Deployment"],
              link: "/courses/nextjs",
            },
            {
              title: "Django for Real Projects",
              level: "Intermediate",
              desc: "Go beyond tutorials and build real-world Django applications with confidence.",
              stack: ["REST APIs", "Auth", "ORM", "Best Practices"],
              link: "/courses/django",
            },
            {
              title: "Digital Marketing for Developers",
              level: "Beginner",
              desc: "Understand how SEO, funnels, and analytics work so your projects actually grow.",
              stack: ["SEO", "Analytics", "Funnels", "Content"],
              link: "/courses/marketing",
            },
            {
              title: "SaaS Building Bootcamp",
              level: "Advanced",
              desc: "From idea to launch — build, validate, and scale your own SaaS product.",
              stack: ["MVP", "UX", "Growth", "Monetization"],
              link: "/courses/saas",
            },
            {
              title: "1:1 Mentorship Program",
              level: "Personalized",
              desc: "Work directly with me to accelerate your learning or career growth.",
              stack: ["Career", "Code Review", "Projects", "Strategy"],
              link: "/courses/mentorship",
            },
          ].map((course) => (
            <div
              key={course.title}
              className="group rounded-2xl border border-gray-200 dark:border-gray-800 p-8 hover:border-indigo-500 transition"
            >
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                {course.level}
              </p>

              <h3 className="mt-2 text-xl font-semibold text-gray-900 dark:text-white">
                {course.title}
              </h3>

              <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                {course.desc}
              </p>

              {/* Stack */}
              <div className="mt-6 flex flex-wrap gap-2">
                {course.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <Link
                href={course.link}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition"
              >
                View Course
                <span aria-hidden>→</span>
              </Link>
            </div>
          ))}
        </section>

        {/* Learning Approach */}
        <section className="mt-28 grid gap-12 md:grid-cols-2 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              How You’ll Learn
            </h2>

            <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              I focus on teaching skills that matter in real jobs and real
              projects. Every course emphasizes clarity, practice, and
              long-term understanding — not just shortcuts.
            </p>

            <ul className="mt-6 space-y-3 text-gray-600 dark:text-gray-400">
              <li>• Real-world projects and case studies</li>
              <li>• Clear explanations without unnecessary complexity</li>
              <li>• Industry-relevant tools and workflows</li>
              <li>• Guidance on best practices and trade-offs</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-8">
            <ul className="space-y-4 text-gray-700 dark:text-gray-300">
              <li><strong>Format:</strong> Video + Projects</li>
              <li><strong>Level:</strong> Beginner to Advanced</li>
              <li><strong>Support:</strong> Community & Mentorship</li>
              <li><strong>Outcome:</strong> Real portfolio projects</li>
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-32 rounded-3xl bg-indigo-600 px-8 py-16 text-center text-white">
          <h2 className="text-3xl font-bold">
            Start learning with confidence
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-indigo-100">
            Whether you’re starting from scratch or leveling up,
            there’s a course designed to help you move forward.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 transition"
          >
            Ask About Courses
          </Link>
        </section>

      </div>
    </main>
  );
}


export default page
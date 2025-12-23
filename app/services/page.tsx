import Link from "next/link";

const page = () => {
  return (
    <main className="pt-28 pb-24 bg-white dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6">

        {/* Hero */}
        <section className="max-w-3xl">
          <p className="mb-3 inline-block rounded-full bg-indigo-50 px-4 py-1 text-sm font-medium text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            Services
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Practical services that drive real results
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            I work with individuals, startups, and teams to design, build,
            and grow digital products. My approach combines strong engineering
            with clear strategy and measurable outcomes.
          </p>
        </section>

        {/* Services Grid */}
        <section className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Full-Stack Development",
              desc: "End-to-end development of modern web applications using Next.js, Django, APIs, and databases.",
              points: ["Web apps", "APIs", "Authentication", "Scalable architecture"],
            },
            {
              title: "Tech Education & Training",
              desc: "Hands-on teaching designed to help learners build real projects and gain confidence fast.",
              points: ["Workshops", "Bootcamps", "1:1 mentoring", "Curriculum design"],
            },
            {
              title: "Digital Marketing Strategy",
              desc: "Marketing systems that support growth — from acquisition to conversion and retention.",
              points: ["SEO", "Funnels", "Analytics", "Content strategy"],
            },
            {
              title: "Product & SaaS Consulting",
              desc: "Strategic guidance to improve product decisions, architecture, and long-term scalability.",
              points: ["MVP planning", "Tech audits", "Growth roadmap", "UX review"],
            },
            {
              title: "Mentorship & Career Coaching",
              desc: "Personalized guidance for developers and marketers navigating careers and projects.",
              points: ["Career paths", "Code reviews", "Portfolio feedback", "Interview prep"],
            },
            {
              title: "Team Enablement",
              desc: "Helping teams adopt better workflows, tools, and engineering best practices.",
              points: ["Code quality", "Dev workflows", "Best practices", "Documentation"],
            },
          ].map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-gray-200 dark:border-gray-800 p-8 hover:border-indigo-500 dark:hover:border-indigo-500 transition"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                {service.title}
              </h3>

              <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                {service.desc}
              </p>

              <ul className="mt-6 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                {service.points.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Process */}
        <section className="mt-28">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            How I Work
          </h2>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Discover", "Understand goals, challenges, and constraints."],
              ["Plan", "Define scope, strategy, and clear milestones."],
              ["Build", "Execute with quality, speed, and transparency."],
              ["Improve", "Iterate based on feedback and data."],
            ].map(([title, desc], index) => (
              <div
                key={title}
                className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6"
              >
                <p className="mb-2 text-sm font-medium text-indigo-600">
                  0{index + 1}
                </p>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {title}
                </h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-32 rounded-3xl bg-gray-900 px-8 py-16 text-center text-white dark:bg-gray-800">
          <h2 className="text-3xl font-bold">
            Ready to work together?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-300">
            If you’re looking for practical guidance, solid execution,
            and long-term value — let’s start a conversation.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition"
          >
            Start a Project
          </Link>
        </section>

      </div>
    </main>
  );
}
export default page
 
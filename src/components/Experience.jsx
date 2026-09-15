const experience = [
  {
    company: "ParadigmDrift Solutions",
    role: "Software Developer Intern",
    duration: "Nov 2025 – Jul 2026",
    location: "Mohali, India",

    achievements: [
      <>
        Developed production-ready web and mobile applications using{" "}
        <span className="font-semibold text-[#E8B04B]">React.js</span>,{" "}
        <span className="font-semibold text-[#E8B04B]">React Native</span>, and{" "}
        <span className="font-semibold text-[#E8B04B]">TypeScript</span>.
      </>,

      <>
        Built scalable and reusable UI components for both{" "}
        <span className="font-semibold text-[#E8B04B]">Web</span> and{" "}
        <span className="font-semibold text-[#E8B04B]">Mobile</span> platforms.
      </>,

      <>
        Integrated{" "}
        <span className="font-semibold text-[#E8B04B]">15+ REST APIs</span> with
        robust error handling, loading states, and optimistic UI updates.
      </>,

      <>
        Implemented centralized state management using{" "}
        <span className="font-semibold text-[#E8B04B]">Redux Toolkit</span> and{" "}
        <span className="font-semibold text-[#E8B04B]">Redux Thunk</span>.
      </>,

      <>
        Developed secure authentication systems including{" "}
        <span className="font-semibold text-[#E8B04B]">
          Email/Password Authentication
        </span>
        ,{" "}
        <span className="font-semibold text-[#E8B04B]">
          Firebase Authentication
        </span>
        , and <span className="font-semibold text-[#E8B04B]">Social Login</span>
        .
      </>,

      <>
        Integrated{" "}
        <span className="font-semibold text-[#E8B04B]">
          Firebase Cloud Messaging (FCM)
        </span>{" "}
        for real-time push notifications across Android and iOS applications.
      </>,

      <>
        Deployed backend applications on{" "}
        <span className="font-semibold text-[#E8B04B]">AWS EC2</span> and
        managed file storage using{" "}
        <span className="font-semibold text-[#E8B04B]">AWS S3</span>.
      </>,

      <>
        Optimized application performance using{" "}
        <span className="font-semibold text-[#E8B04B]">FlashList</span>,{" "}
        <span className="font-semibold text-[#E8B04B]">FlatList</span>,{" "}
        <span className="font-semibold text-[#E8B04B]">Pagination</span>, and{" "}
        <span className="font-semibold text-[#E8B04B]">Memoization</span>.
      </>,

      <>
        Developed business modules including{" "}
        <span className="font-semibold text-[#E8B04B]">CRM</span>,{" "}
        {/* <span className="font-semibold text-[#E8B04B]">SalesHub</span>,{" "} */}
        <span className="font-semibold text-[#E8B04B]">Dashboards</span>,{" "}
        <span className="font-semibold text-[#E8B04B]">Invoice Management</span>
        ,{" "}
        <span className="font-semibold text-[#E8B04B]">Payment Workflows</span>,
        and <span className="font-semibold text-[#E8B04B]">PDF Generation</span>
        .
      </>,

      <>
        Collaborated with{" "}
        <span className="font-semibold text-[#E8B04B]">Backend Developers</span>{" "}
        and{" "}
        <span className="font-semibold text-[#E8B04B]">UI/UX Designers</span> in
        an <span className="font-semibold text-[#E8B04B]">Agile</span>{" "}
        environment, participating in{" "}
        {/* <span className="font-semibold text-[#E8B04B]">Code Reviews</span>,{" "} */}
        <span className="font-semibold text-[#E8B04B]">Debugging</span>,{" "}
        <span className="font-semibold text-[#E8B04B]">Testing</span>, and{" "}
        <span className="font-semibold text-[#E8B04B]">
          Production Releases
        </span>
        .
      </>,
    ],
  },
];

export default function Experience() {
  return (
    <section className="bg-[#0B0F19] py-20 text-white">
      <div className="mx-auto max-w-5xl px-4">
        {/* Section label — matches Projects and About Me */}
        <div className="mb-14 flex items-center gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8B04B]">
            Experience
          </span>
          <div className="h-px flex-1 bg-[#20283c]" />
        </div>

        {experience.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-[#20283c] bg-[#111827] p-8"
          >
            <div className="mb-6 flex flex-col md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-2xl font-bold text-[#F3F5F9]">
                  {item.company}
                </h3>
                <p className="mt-1 text-lg text-[#E8B04B]">{item.role}</p>
                <p className="mt-1 text-[#8B93A7]">{item.location}</p>
              </div>

              <div className="mt-4 md:mt-0">
                <span className="rounded-full border border-[#2A3348] px-4 py-2 text-sm text-[#9AA3B8]">
                  {item.duration}
                </span>
              </div>
            </div>

            <ul className="space-y-3">
              {item.achievements.map((achievement, i) => (
                <li key={i} className="flex items-start gap-3 text-[#C7CCD9]">
                  <span className="mt-[6px] h-1 w-1 flex-none rounded-full bg-[#E8B04B]" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

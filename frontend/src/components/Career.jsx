import { useState } from "react";

function Career() {
  const [selectedPosition, setSelectedPosition] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const jobs = [
    {
      id: 1,
      title: "Tax Associate",
      department: "Tax & Advisory",
      type: "Full Time",
      location: "Kathmandu, Nepal",
      description:
        "Assist clients with tax compliance, tax planning, research, and advisory assignments.",
    },

    {
      id: 2,
      title: "Audit Associate",
      department: "Audit & Assurance",
      type: "Full Time",
      location: "Kathmandu, Nepal",
      description:
        "Support audit engagements, financial statement reviews, documentation, and client assignments.",
    },

    {
      id: 3,
      title: "Accountant",
      department: "Accounting & Finance",
      type: "Full Time",
      location: "Kathmandu, Nepal",
      description:
        "Handle accounting records, bookkeeping, reconciliations, reporting, and financial documentation.",
    },

    {
      id: 4,
      title: "Business Advisory Consultant",
      department: "Business Advisory",
      type: "Full Time",
      location: "Kathmandu, Nepal",
      description:
        "Work with clients on business planning, financial analysis, strategy, and advisory projects.",
    },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleApply = (position) => {
    setSelectedPosition(position);

    setFormData((prev) => ({
      ...prev,
      position,
    }));

    setTimeout(() => {
      document
        .getElementById("career-application")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 100);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Career Application:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      position: "",
      experience: "",
      message: "",
    });

    setSelectedPosition("");
  };

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* ================= HEADER ================= */}
        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
            Join GFA
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Build Your Career With Us
          </h1>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Join a professional team focused on delivering meaningful
            financial, tax, accounting, and advisory solutions to
            businesses and organizations.
          </p>

        </div>

        {/* ================= WHY GFA ================= */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl bg-white p-7 shadow-md transition hover:-translate-y-1 hover:shadow-xl">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-600">
              📈
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900">
              Professional Growth
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Develop your professional knowledge and gain practical
              experience through meaningful client assignments.
            </p>

          </div>

          <div className="rounded-2xl bg-white p-7 shadow-md transition hover:-translate-y-1 hover:shadow-xl">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-2xl text-green-600">
              🤝
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900">
              Collaborative Culture
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Work with a supportive team where collaboration,
              knowledge sharing, and professional development matter.
            </p>

          </div>

          <div className="rounded-2xl bg-white p-7 shadow-md transition hover:-translate-y-1 hover:shadow-xl">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-2xl text-orange-500">
              🎯
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900">
              Meaningful Work
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Help businesses make better financial decisions and
              achieve their long-term goals.
            </p>

          </div>

        </div>

        {/* ================= JOB OPENINGS ================= */}
        <div className="mt-16">

          <div className="mb-7">

            <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
              Opportunities
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Current Openings
            </h2>

          </div>

          <div className="grid gap-6 lg:grid-cols-2">

            {jobs.map((job) => (

              <div
                key={job.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-7"
              >

                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">

                  <div>

                    <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {job.department}
                    </span>

                    <h3 className="mt-4 text-xl font-bold text-slate-900">
                      {job.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-2">

                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                        {job.type}
                      </span>

                      <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-600">
                        📍 {job.location}
                      </span>

                    </div>

                  </div>

                  <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl sm:flex">
                    💼
                  </div>

                </div>

                <p className="mt-5 text-sm leading-6 text-slate-600">
                  {job.description}
                </p>

                <button
                  type="button"
                  onClick={() => handleApply(job.title)}
                  className="mt-6 w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
                >
                  Apply Now
                </button>

              </div>

            ))}

          </div>
        </div>

        {/* ================= APPLICATION FORM ================= */}
        <div
          id="career-application"
          className="mt-16 rounded-2xl bg-white p-6 shadow-xl sm:p-9"
        >

          <div className="border-b border-slate-200 pb-6">

            <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
              Work With Us
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Submit Your Application
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Interested in joining our team? Send us your details
              and we'll review your application.
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-7 space-y-6"
          >

            {/* Name + Email */}
            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label
                  htmlFor="career-name"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Full Name *
                </label>

                <input
                  id="career-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="career-email"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Email Address *
                </label>

                <input
                  id="career-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

            </div>

            {/* Phone + Position */}
            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label
                  htmlFor="career-phone"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Phone Number *
                </label>

                <input
                  id="career-phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="career-position"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Position *
                </label>

                <select
                  id="career-position"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                >

                  <option value="">
                    Select a position
                  </option>

                  {jobs.map((job) => (
                    <option
                      key={job.id}
                      value={job.title}
                    >
                      {job.title}
                    </option>
                  ))}

                </select>
              </div>

            </div>

            {/* Experience */}
            <div>

              <label
                htmlFor="career-experience"
                className="block text-sm font-semibold text-slate-700"
              >
                Experience Level *
              </label>

              <select
                id="career-experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              >

                <option value="">
                  Select experience level
                </option>

                <option value="fresher">
                  Fresher / Entry Level
                </option>

                <option value="1-2">
                  1–2 Years
                </option>

                <option value="3-5">
                  3–5 Years
                </option>

                <option value="5+">
                  5+ Years
                </option>

              </select>

            </div>

            {/* Message */}
            <div>

              <label
                htmlFor="career-message"
                className="block text-sm font-semibold text-slate-700"
              >
                Cover Message *
              </label>

              <textarea
                id="career-message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your qualifications, skills, and why you would like to join GFA..."
                required
                className="mt-2 w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />

            </div>

            {/* Selected position indicator */}
            {selectedPosition && (
              <div className="rounded-lg border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-orange-700">
                Applying for:{" "}
                <span className="font-semibold">
                  {selectedPosition}
                </span>
              </div>
            )}

            {/* Success */}
            {submitted && (
              <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-4 text-sm font-medium text-green-700">
                Thank you for your application. Our team will
                review your information and contact you if your
                profile matches an available opportunity.
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() => {
                  setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    position: "",
                    experience: "",
                    message: "",
                  });

                  setSelectedPosition("");
                  setSubmitted(false);
                }}
                className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Clear Form
              </button>

              <button
                type="submit"
                className="rounded-lg bg-green-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
              >
                Submit Application
              </button>

            </div>

          </form>
        </div>

      </div>
    </section>
  );
}

export default Career;
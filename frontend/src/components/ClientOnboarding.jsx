import { useState } from "react";

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  businessType: "",
  message: "",
};

function ClientOnboarding() {
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitted(false);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSubmitted(false);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/client-onboarding",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to submit onboarding"
        );
      }

      setSubmitted(true);
      setFormData(initialFormData);
    } catch (error) {
      console.error(error);

      setError(
        error.message ||
          "Unable to submit your information. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setFormData(initialFormData);
    setSubmitted(false);
    setError("");
  };

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
            Start With GFA
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Client Onboarding
          </h1>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Tell us about yourself or your business. Our team will
            review your information and help you identify the right
            financial, tax, accounting, and advisory solutions.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="mt-12 grid gap-8 lg:grid-cols-3">

          {/* SIDEBAR */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 via-blue-600 to-green-600 p-7 text-white shadow-xl sm:p-9">

            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-orange-400/20" />

            <div className="relative">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl">
                ✓
              </div>

              <h2 className="mt-6 text-2xl font-bold">
                Let's Get Started
              </h2>

              <p className="mt-4 leading-7 text-blue-50">
                We make the onboarding process simple, transparent,
                and focused on understanding your unique business
                requirements.
              </p>

              <div className="mt-8 space-y-7">

                <div className="flex gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold">
                    1
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Share Your Details
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-blue-100">
                      Tell us about yourself and your organization.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold">
                    2
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Select Your Service
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-blue-100">
                      Choose the area where you need professional
                      assistance.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold">
                    3
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Connect With Our Team
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-blue-100">
                      We'll contact you to discuss the next steps.
                    </p>
                  </div>
                </div>

              </div>

              <div className="mt-10 border-t border-white/20 pt-6">
                <p className="text-sm text-blue-100">
                  Need immediate assistance?
                </p>

                <p className="mt-2 font-semibold">
                  Contact our advisory team
                </p>
              </div>

            </div>
          </div>

          {/* FORM */}
          <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-9 lg:col-span-2">

            <div className="border-b border-slate-200 pb-6">
              <h2 className="text-2xl font-bold text-slate-900">
                Your Information
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Please provide the following information so we can
                better understand your requirements.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-7 space-y-6"
            >

              {/* NAME + EMAIL */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Full Name *
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Email Address *
                  </label>

                  <input
                    id="email"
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

              {/* PHONE + COMPANY */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Phone Number *
                  </label>

                  <input
                    id="phone"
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
                    htmlFor="company"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Company / Organization
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Company name"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

              </div>

              {/* BUSINESS TYPE + SERVICE */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="businessType"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Business Type *
                  </label>

                  <select
                    id="businessType"
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">
                      Select business type
                    </option>

                    <option value="individual">
                      Individual
                    </option>

                    <option value="startup">
                      Startup
                    </option>

                    <option value="small-business">
                      Small Business
                    </option>

                    <option value="medium-business">
                      Medium Business
                    </option>

                    <option value="corporate">
                      Corporate
                    </option>

                    <option value="non-profit">
                      Non-Profit Organization
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Required Service *
                  </label>

                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">
                      Select a service
                    </option>

                    <option value="accounting">
                      Accounting & Bookkeeping
                    </option>

                    <option value="tax">
                      Tax Advisory
                    </option>

                    <option value="audit">
                      Audit & Assurance
                    </option>

                    <option value="business-advisory">
                      Business Advisory
                    </option>

                    <option value="financial-advisory">
                      Financial Advisory
                    </option>

                    <option value="consulting">
                      Business Consulting
                    </option>
                  </select>
                </div>

              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Tell Us About Your Requirements
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your business, requirements, or any questions you have..."
                  className="mt-2 w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* ERROR */}
              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-4 text-sm font-medium text-red-700">
                  {error}
                </div>
              )}

              {/* SUCCESS */}
              {submitted && (
                <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-4 text-sm font-medium text-green-700">
                  Your onboarding request has been submitted
                  successfully. Our team will contact you soon.
                </div>
              )}

              {/* BUTTONS */}
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={handleClear}
                  disabled={loading}
                  className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Clear Form
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-lg bg-blue-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading
                    ? "Submitting..."
                    : "Submit Onboarding"}
                </button>

              </div>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default ClientOnboarding;
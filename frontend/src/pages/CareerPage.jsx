import { useState } from "react";

function CareerPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6">
      {/* Page heading */}
      <section className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-extrabold text-blue-900 sm:text-4xl">
          Careers
        </h1>

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          We welcome applications from professionals who share our commitment
          to quality offshore financial and taxation services. Complete the
          form below and attach your CV — our team will review your application
          by email.
        </p>
      </section>

      {/* Application form */}
      <section className="mx-auto mt-6 max-w-[520px]">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-md sm:p-6">
          <h2 className="text-lg font-bold text-blue-900">
            Apply Now
          </h2>

          <p className="mt-1 text-[11px] text-slate-500">
            Fill the form below and upload your CV.
          </p>

          {submitted && (
            <div className="mt-4 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-700">
              Your application has been submitted successfully.
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="mt-4 space-y-3"
          >
            {/* Full Name */}
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                Full Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                name="fullName"
                required
                className="h-8 w-full rounded border border-slate-300 bg-white px-2 text-xs outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
              />
            </div>

            {/* Email + Mobile */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                  Email <span className="text-red-500">*</span>
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  className="h-8 w-full rounded border border-slate-300 px-2 text-xs outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                  Mobile <span className="text-red-500">*</span>
                </label>

                <input
                  type="tel"
                  name="mobile"
                  required
                  placeholder="+977 9845917220"
                  className="h-8 w-full rounded border border-slate-300 px-2 text-xs outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
                />
              </div>
            </div>

            {/* Country */}
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                Country <span className="text-red-500">*</span>
              </label>

              <select
                name="country"
                required
                defaultValue=""
                className="h-8 w-full rounded border border-slate-300 bg-white px-2 text-xs outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
              >
                <option value="" disabled>
                  Select Country
                </option>
                <option value="Nepal">Nepal</option>
                <option value="India">India</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="United States">United States</option>
                <option value="Australia">Australia</option>
                <option value="Canada">Canada</option>
              </select>
            </div>

            {/* Position */}
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                Position <span className="text-red-500">*</span>
              </label>

              <select
                name="position"
                required
                defaultValue=""
                className="h-8 w-full rounded border border-slate-300 bg-white px-2 text-xs outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
              >
                <option value="" disabled>
                  Select Position
                </option>
                <option value="Tax Advisor">Tax Advisor</option>
                <option value="Accountant">Accountant</option>
                <option value="Financial Advisor">
                  Financial Advisor
                </option>
                <option value="Business Advisor">
                  Business Advisor
                </option>
                <option value="Finance Officer">
                  Finance Officer
                </option>
                <option value="Intern">Intern</option>
              </select>
            </div>

            {/* Experience */}
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                Experience <span className="text-red-500">*</span>
              </label>

              <select
                name="experience"
                required
                defaultValue=""
                className="h-8 w-full rounded border border-slate-300 bg-white px-2 text-xs outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
              >
                <option value="" disabled>
                  Select Experience
                </option>
                <option value="Fresher">Fresher</option>
                <option value="1-2 Years">1-2 Years</option>
                <option value="3-5 Years">3-5 Years</option>
                <option value="5-10 Years">5-10 Years</option>
                <option value="10+ Years">10+ Years</option>
              </select>
            </div>

            {/* LinkedIn */}
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                LinkedIn <span className="font-normal text-slate-400">(optional)</span>
              </label>

              <input
                type="url"
                name="linkedin"
                placeholder="https://linkedin.com/in/..."
                className="h-8 w-full rounded border border-slate-300 px-2 text-xs outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
              />
            </div>

            {/* Cover Letter */}
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                Cover Letter <span className="text-red-500">*</span>
              </label>

              <textarea
                name="coverLetter"
                required
                rows="5"
                placeholder="Tell us about your skills and why you want to join GFA..."
                className="w-full resize-none rounded border border-slate-300 px-2 py-2 text-xs outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
              />
            </div>

            {/* CV */}
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                Upload CV <span className="text-red-500">*</span>
              </label>

              <input
                type="file"
                name="cv"
                required
                accept=".pdf,.doc,.docx"
                className="block h-8 w-full cursor-pointer rounded border border-slate-300 bg-white text-[10px] text-slate-500 file:mr-2 file:border-0 file:bg-slate-100 file:px-2 file:py-1 file:text-[10px] file:font-medium"
              />
            </div>

            {/* Submit */}
            <div className="pt-1">
              <button
                type="submit"
                className="rounded-md bg-orange-500 px-5 py-2 text-xs font-bold text-white transition hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-300"
              >
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default CareerPage;

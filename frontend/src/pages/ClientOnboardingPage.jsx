import { useRef, useState } from "react";

function ClientOnboardingPage() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ctx = canvas.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(x, y);

    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ctx = canvas.getContext("2d");

    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#1e3a8a";

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-slate-100 pb-12">

      {/* ================= PAGE HEADER ================= */}
      <section className="bg-gradient-to-b from-blue-800 to-blue-700 px-4 pb-8 pt-3 text-center text-white">

        <p className="text-[8px] font-semibold uppercase tracking-wider text-blue-200">
          GLOZON FINTAX ADVISORY
        </p>

        <h1 className="mt-1 text-2xl font-bold">
          Tax Authority Form
        </h1>

        <p className="mt-1 text-[9px] text-blue-100">
          Complete the form below.
        </p>

      </section>

      {/* ================= BREADCRUMB ================= */}
      <div className="relative mx-auto -mt-4 max-w-[700px] px-4">
        <div className="inline-flex rounded-sm border border-slate-200 bg-white px-2 py-1 text-[8px] shadow-sm">
          <span className="text-slate-500">
            Home
          </span>

          <span className="mx-2 text-slate-300">
            ›
          </span>

          <span className="font-semibold text-slate-700">
            Client onboarding
          </span>
        </div>
      </div>

      {/* ================= FORM CARD ================= */}
      <section className="mx-auto mt-2 max-w-[700px] px-4">

        <div className="bg-white p-5 shadow-md sm:p-6">

          <form onSubmit={handleSubmit}>

            {/* ================= YOUR INFORMATION ================= */}
            <div>
              <h2 className="border-b-2 border-blue-600 pb-1 text-[11px] font-bold text-blue-900">
                Your information
              </h2>

              <div className="mt-3 overflow-hidden border border-slate-300">

                {/* First Name */}
                <div className="grid grid-cols-[95px_1fr_14px] border-b border-slate-200">
                  <label className="bg-slate-50 p-2 text-[8px] text-slate-700">
                    First name
                  </label>

                  <input
                    type="text"
                    required
                    className="m-1 h-7 rounded-sm border border-slate-300 px-2 text-[9px] outline-none focus:border-blue-500"
                  />

                  <span className="flex items-center justify-center text-[10px] text-red-500">
                    *
                  </span>
                </div>

                {/* Last Name */}
                <div className="grid grid-cols-[95px_1fr_14px] border-b border-slate-200">
                  <label className="bg-slate-50 p-2 text-[8px] text-slate-700">
                    Last name
                  </label>

                  <input
                    type="text"
                    required
                    className="m-1 h-7 rounded-sm border border-slate-300 px-2 text-[9px] outline-none focus:border-blue-500"
                  />

                  <span className="flex items-center justify-center text-[10px] text-red-500">
                    *
                  </span>
                </div>

                {/* Email */}
                <div className="grid grid-cols-[95px_1fr_14px] border-b border-slate-200">
                  <label className="bg-slate-50 p-2 text-[8px] text-slate-700">
                    Email
                  </label>

                  <input
                    type="email"
                    required
                    className="m-1 h-7 rounded-sm border border-slate-300 px-2 text-[9px] outline-none focus:border-blue-500"
                  />

                  <span className="flex items-center justify-center text-[10px] text-red-500">
                    *
                  </span>
                </div>

                {/* Contact */}
                <div className="grid grid-cols-[95px_1fr_14px] border-b border-slate-200">
                  <label className="bg-slate-50 p-2 text-[8px] text-slate-700">
                    Contact no.
                  </label>

                  <input
                    type="tel"
                    required
                    className="m-1 h-7 rounded-sm border border-slate-300 px-2 text-[9px] outline-none focus:border-blue-500"
                  />

                  <span className="flex items-center justify-center text-[10px] text-red-500">
                    *
                  </span>
                </div>

                {/* Address */}
                <div className="grid grid-cols-[95px_1fr_14px] border-b border-slate-200">
                  <label className="bg-slate-50 p-2 text-[8px] text-slate-700">
                    Residential address
                  </label>

                  <input
                    type="text"
                    required
                    className="m-1 h-7 rounded-sm border border-slate-300 px-2 text-[9px] outline-none focus:border-blue-500"
                  />

                  <span className="flex items-center justify-center text-[10px] text-red-500">
                    *
                  </span>
                </div>

                {/* Country */}
                <div className="grid grid-cols-[95px_1fr_14px] border-b border-slate-200">
                  <label className="bg-slate-50 p-2 text-[8px] text-slate-700">
                    Country
                  </label>

                  <select
                    required
                    defaultValue=""
                    className="m-1 h-7 rounded-sm border border-slate-300 bg-white px-2 text-[9px] outline-none focus:border-blue-500"
                  >
                    <option value="" disabled>
                      Select Country
                    </option>
                    <option>Nepal</option>
                    <option>India</option>
                    <option>United Kingdom</option>
                    <option>United States</option>
                    <option>Australia</option>
                    <option>Canada</option>
                  </select>

                  <span className="flex items-center justify-center text-[10px] text-red-500">
                    *
                  </span>
                </div>

                {/* Marital Status */}
                <div className="grid grid-cols-[95px_1fr_14px]">
                  <label className="bg-slate-50 p-2 text-[8px] text-slate-700">
                    Marital status
                  </label>

                  <select
                    required
                    defaultValue=""
                    className="m-1 h-7 rounded-sm border border-slate-300 bg-white px-2 text-[9px] outline-none focus:border-blue-500"
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    <option>Single</option>
                    <option>Married</option>
                    <option>Divorced</option>
                    <option>Widowed</option>
                  </select>

                  <span className="flex items-center justify-center text-[10px] text-red-500">
                    *
                  </span>
                </div>

              </div>
            </div>

            {/* ================= TYPE OF BUSINESS ================= */}
            <div className="mt-6">

              <h2 className="border-b-2 border-blue-600 pb-1 text-[11px] font-bold text-blue-900">
                Type of business
              </h2>

              <div className="mt-3 space-y-2 text-[9px] text-slate-700">

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="businessType"
                    value="individual"
                    defaultChecked
                  />
                  Individual
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="businessType"
                    value="company"
                  />
                  Company
                </label>

              </div>
            </div>

            {/* ================= TAX INFORMATION ================= */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

              <div>
                <label className="mb-1 block text-[9px] font-semibold text-slate-700">
                  TIN / PAN / Tax ID *
                </label>

                <input
                  type="text"
                  required
                  className="h-8 w-full rounded-sm border border-slate-300 px-2 text-[9px] outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-[9px] font-semibold text-slate-700">
                  Date of birth *
                </label>

                <input
                  type="date"
                  required
                  className="h-8 w-full rounded-sm border border-slate-300 px-2 text-[9px] outline-none focus:border-blue-500"
                />
              </div>

            </div>

            {/* ================= DECLARATION ================= */}
            <div className="mt-5">

              <h2 className="border-b-2 border-blue-600 pb-1 text-[11px] font-bold text-blue-900">
                Declaration
              </h2>

              <div className="mt-3 rounded-sm border border-slate-300 bg-slate-50 p-3 text-[8px] leading-5 text-slate-600">

                <p>
                  I declare that the information provided above is true and
                  correct to the best of my knowledge and belief.
                </p>

                <p className="mt-2">
                  I authorize Glozon Fintax Advisory Pvt. Ltd. to act on my
                  behalf in relation to my taxation and accounting affairs.
                </p>

              </div>

            </div>

            {/* ================= SIGN ================= */}
            <div className="mt-5">

              <h2 className="border-b-2 border-blue-600 pb-1 text-[11px] font-bold text-blue-900">
                Sign
              </h2>

              <p className="mt-3 text-[8px] text-slate-700">
                Signature box (mouse or touch)
              </p>

              <div className="mt-1 overflow-hidden rounded-sm border border-dashed border-slate-300 bg-slate-50">

                <canvas
                  ref={canvasRef}
                  width={600}
                  height={100}
                  onPointerDown={startDrawing}
                  onPointerMove={draw}
                  onPointerUp={stopDrawing}
                  onPointerLeave={stopDrawing}
                  className="h-[100px] w-full touch-none cursor-crosshair"
                />

              </div>

              <button
                type="button"
                onClick={clearSignature}
                className="mt-1 text-[8px] text-blue-600 underline"
              >
                Clear signature
              </button>

            </div>

            {/* ================= NAME + DATE ================= */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">

              <div>
                <label className="mb-1 block text-[9px] font-semibold text-slate-700">
                  Name *
                </label>

                <input
                  type="text"
                  required
                  className="h-8 w-full rounded-sm border border-slate-300 px-2 text-[9px] outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-[9px] font-semibold text-slate-700">
                  Date *
                </label>

                <input
                  type="date"
                  required
                  className="h-8 w-full rounded-sm border border-slate-300 px-2 text-[9px] outline-none focus:border-blue-500"
                />
              </div>

            </div>

            {/* ================= SUBMIT ================= */}
            <div className="mt-5">

              <button
                type="submit"
                className="rounded-sm bg-orange-500 px-5 py-2 text-[9px] font-bold text-white shadow-sm transition hover:bg-orange-600"
              >
                SUBMIT FORM
              </button>

            </div>

            {/* Success */}
            {submitted && (
              <div className="mt-4 rounded-sm border border-green-200 bg-green-50 px-3 py-2 text-[9px] text-green-700">
                Form submitted successfully.
              </div>
            )}

          </form>
        </div>
      </section>
    </main>
  );
}

export default ClientOnboardingPage;

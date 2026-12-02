function Contact() {
  return (
    <div className="min-h-screen bg-white">

      {/* Title */}
      <section className="pt-10 text-center">
        <h1 className="text-3xl font-bold text-orange-500">
          CONTACT US
        </h1>
      </section>

      {/* Main content */}
      <section className="mx-auto mt-10 max-w-5xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="flex flex-col items-center justify-center space-y-10">

            {/* Address */}
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border-2 border-red-400 text-red-400">
                📍
              </div>

              <h3 className="font-bold text-red-400">
                Address
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Gaushala, Kathmandu, Nepal
              </p>
            </div>

            {/* Phone */}
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border-2 border-green-400 text-green-400">
                📞
              </div>

              <h3 className="font-bold text-green-400">
                Phone
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                +977 9845917228
              </p>
            </div>

            {/* Email */}
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border-2 border-yellow-400 text-yellow-400">
                ✉
              </div>

              <h3 className="font-bold text-yellow-400">
                Email
              </h3>

              <p className="mt-1 text-sm text-blue-500">
                info@glozonfintax.com.np
              </p>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div>
            <h2 className="text-2xl font-bold text-blue-600">
              GET IN TOUCH
            </h2>

            <p className="mb-6 mt-2 text-sm text-gray-500">
              Fill out the form below and we will get back to you soon.
            </p>

            <form className="space-y-4">

              {/* Name */}
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-600">
                  Full Name <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-600">
                  Email Address <span className="text-red-500">*</span>
                </label>

                <input
                  type="email"
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Country */}
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-600">
                  Country <span className="text-red-500">*</span>
                </label>

                <select
                  className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select country
                  </option>
                  <option>Nepal</option>
                  <option>India</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Australia</option>
                  <option>Canada</option>
                </select>
              </div>

              {/* Mobile */}
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-600">
                  Mobile Number
                </label>

                <input
                  type="tel"
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-600">
                  Subject
                </label>

                <input
                  type="text"
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-600">
                  Message <span className="text-red-500">*</span>
                </label>

                <textarea
                  rows="5"
                  className="w-full resize-none rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="rounded bg-orange-500 px-6 py-2 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                SEND MESSAGE
              </button>

            </form>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Contact;

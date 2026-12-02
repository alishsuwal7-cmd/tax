import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-r from-[#142557] via-[#203b87] to-[#15275c]"
    >

      {/* Background decoration */}
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-[580px] max-w-7xl items-center px-5 py-20 lg:px-8">

        <div className="max-w-3xl">

          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">

            <span className="text-green-600">
              Glozon
            </span>{" "}

            <span className="text-blue-600">
              FinTax
            </span>{" "}

            <span className="text-white">
              &
            </span>{" "}

            <span className="text-amber-400">
              Advisory
            </span>

          </h1>

          <p className="mt-7 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">

            Glozon FinTax & Advisory (GFA) is a premier
            financial and taxation consultancy firm
            headquartered in Lalitpur, Nepal. We specialize
            in providing comprehensive offshore and
            outsourced services tailored specifically for
            firms and clients in Australia, India, Dubai
            and Nepal.

          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">

            <Link
              to="/contact"
              className="rounded-md bg-pink-600 px-7 py-3 text-center font-bold text-white shadow-lg hover:bg-pink-700"
            >
              Get Started Today
            </Link>

            <Link
              to="/contact"
              className="rounded-md border-2 border-white px-7 py-3 text-center font-bold text-white hover:bg-white hover:text-blue-900"
            >
              Contact Us
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
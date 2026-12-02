function AboutPage() {
  return (
    <main className="bg-white">

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-5 py-24 text-white">

        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-400">
            About GFA
          </p>

          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            About Our Company
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-blue-100">
            Professional finance, taxation and advisory
            solutions for modern businesses.
          </p>

        </div>

      </section>

      <section className="px-5 py-20 lg:px-8">

        <div className="mx-auto max-w-4xl">

          <h2 className="text-3xl font-bold text-slate-900">
            Who We Are
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Glozon FinTax & Advisory is a professional
            consultancy focused on finance, accounting,
            taxation and business advisory services.
          </p>

          <p className="mt-5 leading-8 text-slate-600">
            Our goal is to provide dependable and practical
            solutions that help businesses improve their
            financial operations and achieve sustainable
            growth.
          </p>

        </div>

      </section>

    </main>
  );
}

export default AboutPage;
import Services from "../components/Services";

function ServicesPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-400">
            What We Do
          </p>

          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            Our Services
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Professional accounting, taxation, financial and business
            advisory solutions designed to help your organization grow.
          </p>

        </div>
      </section>

      {/* Services Component */}
      <Services />
    </main>
  );
}

export default ServicesPage;

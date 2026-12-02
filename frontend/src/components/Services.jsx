const services = [
  {
    title: "Tax Advisory",
    description:
      "Professional taxation support and advisory services for businesses and individuals.",
  },
  {
    title: "Accounting",
    description:
      "Accurate accounting and financial reporting solutions to support better decisions.",
  },
  {
    title: "Financial Advisory",
    description:
      "Strategic financial guidance designed around your business objectives.",
  },
  {
    title: "Outsourcing",
    description:
      "Reliable outsourced finance and accounting services for growing organizations.",
  },
  {
    title: "Business Advisory",
    description:
      "Practical business solutions to help organizations improve performance and efficiency.",
  },
  {
    title: "Compliance",
    description:
      "Professional compliance support to help businesses meet their regulatory requirements.",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="bg-slate-50 px-5 py-20 lg:px-8"
    >

      <div className="mx-auto max-w-7xl">

        <div className="mx-auto max-w-2xl text-center">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Our Services
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Solutions designed for your business
          </h2>

          <p className="mt-4 text-slate-600">
            From accounting and taxation to strategic
            advisory, we provide services that help your
            organization grow.
          </p>

        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl font-bold text-blue-600">
                ✓
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {service.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {service.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;
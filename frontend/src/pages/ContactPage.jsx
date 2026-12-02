import Contact from "../components/Contact";

function ContactPage() {
  return (
    <main>

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-5 py-20 text-white">

        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-400">
            Get In Touch
          </p>

          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            Contact Us
          </h1>

        </div>

      </section>

      <Contact />

    </main>
  );
}

export default ContactPage;
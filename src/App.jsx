import React from "react";

export default function CarpentreeHomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white to-gray-100 text-gray-800">
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-green-700">Carpentree</h1>
          <nav className="space-x-6 text-sm font-medium text-gray-600">
            <a href="#services" className="hover:text-green-700 transition">Services</a>
            <a href="#about" className="hover:text-green-700 transition">About</a>
            <a href="#contact" className="hover:text-green-700 transition">Contact</a>
          </nav>
        </div>
      </header>

      <section className="bg-green-700 text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">Expert Home Services in Puducherry</h2>
        <p className="text-lg max-w-xl mx-auto mb-8">
          Reliable carpentry, AC repair, plumbing, and more — quality professionals at your doorstep.
        </p>
        <a
          href="#contact"
          className="inline-block bg-white text-green-700 font-semibold px-6 py-3 rounded-full shadow-md hover:shadow-lg hover:bg-gray-100"
        >
          Book a Service
        </a>
      </section>

      <section id="services" className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-8">Our Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Carpentry', desc: 'Woodwork, shelves, doors, custom furniture.' },
              { title: 'AC Services', desc: 'Installation, repair, and gas refilling.' },
              { title: 'Plumbing', desc: 'Leaky taps, pipe fitting, and bathroom repair.' },
              { title: 'Housekeeping', desc: 'One-time deep cleaning & monthly plans.' },
              { title: 'Electrical', desc: 'Wiring, fan installation, and appliance repair.' },
              { title: 'Painting', desc: 'Room painting and touch-ups with neat finishing.' },
            ].map((s, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                <h4 className="text-xl font-semibold text-green-700 mb-2">{s.title}</h4>
                <p className="text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-4 text-center bg-white">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">Why Carpentree?</h3>
          <p className="text-gray-600 text-lg">
            Carpentree is Puducherry's own trusted home services startup. We work with verified local professionals
            and ensure quality, punctuality, and transparent pricing. No hidden charges. No compromises.
          </p>
        </div>
      </section>

      <section id="contact" className="py-16 px-4 bg-gray-100">
        <div className="max-w-xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">Book Your Service</h3>
          <p className="text-gray-600 mb-4">
            WhatsApp or call us at <span className="font-semibold">+91-98765-43210</span>
          </p>
          <a
            href="https://wa.me/919876543210"
            className="inline-block bg-green-700 text-white font-semibold px-6 py-3 rounded-full shadow-md hover:bg-green-800"
          >
            Message on WhatsApp
          </a>
        </div>
      </section>

      <footer className="bg-green-700 text-white py-6 text-center">
        <p className="text-sm">© 2025 Carpentree. All rights reserved.</p>
      </footer>
    </main>
  );
}

import React from 'react';

const cards = [
  {
    title: 'Startup',
    price: '₹15,000',
    features: [
      'Theme‑based (HTML, WordPress)',
      'Wireframe discussion',
      'Testimonials & Gallery',
      'Chat, Social links, Click‑to‑Call',
      'SEO friendly & mobile responsive',
      'Delivery in 10 days'
    ],
  },
  {
    title: 'Small Business',
    price: '₹20,000',
    features: [
      'Theme‑based (HTML, WordPress)',
      'Wireframe discussion',
      'Testimonials & Gallery',
      'Chat, Social links, Click‑to‑Call',
      'SEO friendly & mobile responsive',
      'Delivery in 15 days'
    ],
  },
  {
    title: 'E‑Commerce',
    price: '₹25,000',
    features: [
      'Theme-based (WordPress, Shopify)',
      'Prototype wireframe',
      'SEO friendly',
      'WhatsApp chat',
      'Social media integration',
      'Payment gateway',
      // 'Delivery in 25 days'
    ],
  }
];

export default function InfoCards() {
  return (
    <section id="packages" className="py-16 bg-white">
      <div className="container mx-auto text-center mb-8">
        <h2 className="text-3xl font-bold">Best Affordable Website Development Packages</h2>
      </div>
      <div className="container mx-auto grid md:grid-cols-3 gap-8">
        {cards.map((card) => (
          <div key={card.title} className="border rounded-lg p-6 shadow hover:shadow-md transition">
            <h3 className="text-2xl font-semibold">{card.title}</h3>
            <p className="text-3xl font-bold my-4">{card.price}</p>
            <ul className="text-left list-disc list-inside space-y-1 mb-6">
              {card.features.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
import { Link, NavLink } from 'react-router';
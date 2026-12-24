
'use client';

import React, { useState, useEffect } from 'react';

const testimonials = [
  {
    name: 'Masiata Tamanate',
    role: 'Cliente',
    comment: "Comment vous dire que c'est le meilleur salon beauté de Dakar que j'ai pu faire de toute ma vie. L'endroit est propre, les filles sont serviables, accueillantes, souriantes et surtout à l'écoute. Ne quittez pas Dakar sans aller dans ce centre, je recommande à 1000000 %. Merci encore à toute l'équipe !",
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=250',
  },
  {
    name: 'Aïssé Djoumassi',
    role: 'Cliente',
    comment: "J’ai passé un magnifique moment de détente, j’ai opté pour un massage bien-être, l’esthéticienne a été aux petits soins. Je me sentais comme sur un nuage. Le lieu est très propre et super cocooning. Je recommande les yeux fermés ! Encore merci !",
    image: '/t3.jpeg',
  },
  {
    name: 'Aissata Sow',
    role: 'Cliente',
    comment: "Magnifique lieu, très cocooning. Le personnel est très accueillant, professionnel et minutieux. Rien à redire : j’ai passé un agréable moment et le massage était exceptionnel. Je recommande à 100 %, 10/10 !",
    image: '/t4.jpg',
  },
  {
    name: 'Ndeye Fatou NDIAYE',
    role: 'Cliente',
    comment: "Salon très agréable et propre. On y trouve un très bon accueil avec un service et des produits de très bonne qualité.",
    image: '/t5.jpg',
  },
  {
    name: 'Adja',
    role: 'Cliente',
    comment: "Je trouve l'institut toujours aussi bien : l'hygiène, l'accueil, le sens de l'organisation et le professionnalisme sont toujours au rendez-vous.",
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=250',
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  // Défilement automatique toutes les 5 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const testimonial = testimonials[current];

  return (
    <section className="w-full bg-white text-[#2b2320] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">

        {/* Image d'ambiance */}
        <div className="relative min-h-[350px] lg:min-h-full order-first lg:order-last">
          <img
            src="/t2.jpeg"
            alt="Ambiance Spa et Soins"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </div>

        {/* Témoignages */}
        <div className="flex flex-col items-center justify-center text-center px-8 py-16 lg:px-16 lg:py-24 order-last lg:order-first">

          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#b58055] mb-3">
            TÉMOIGNAGES
          </span>

          <h2 className="text-3xl md:text-5xl font-serif text-[#2b2320] mb-6">
            Ce que disent nos clients
          </h2>

          {/* Guillemets */}
          <div className="text-[#b58055] mb-4">
            <svg className="w-8 h-8 mx-auto fill-current" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          {/* Contenu dynamique */}
          <div
            key={current}
            className="w-full max-w-md animate-testimonial-fade"
          >
            <p className="text-sm md:text-base text-gray-600 font-light leading-relaxed mb-8 min-h-[100px]">
              {testimonial.comment}
            </p>

            {/* Photo */}
            <div className="w-16 h-16 rounded-full overflow-hidden mb-3 mx-auto border-2 border-[#b58055]/30">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Nom */}
            <div className="mb-8">
              <h4 className="text-sm font-semibold text-[#2b2320] tracking-wide">
                {testimonial.name}
              </h4>
              <p className="text-xs text-gray-500 mt-1">
                {testimonial.role}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center space-x-3">
            {testimonials.map((item, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                aria-label={`Voir le témoignage de ${item.name}`}
                aria-current={current === index ? 'true' : undefined}
                className={`rounded-full transition-all duration-300 ${
                  current === index
                    ? 'w-7 h-2 bg-[#b58055]'
                    : 'w-2 h-2 bg-gray-300 hover:bg-[#b58055]/60'
                }`}
              />
            ))}
          </div>

        </div>
      </div>

      {/* Animation */}
      <style jsx>{`
        @keyframes testimonialFade {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-testimonial-fade {
          animation: testimonialFade 0.7s ease-in-out;
        }
      `}</style>
    </section>
  );
}

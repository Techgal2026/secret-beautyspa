
"use client";

import React, { useEffect, useRef, useState } from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

// ==========================================
// CARROUSEL D'IMAGES
// ==========================================

function AboutCarousel() {
  const images = [
    {
      src: "/a7.jpeg",
      alt: "Cadre apaisant de Secret Beauty & Spa",
    },
    {
      src: "/a.jpg",
      alt: "Cadre apaisant de Secret Beauty & Spa",
    },
    {
      src: "/a4.jpg",
      alt: "Les soins de Secret Beauty & Spa",
    },
    {
      src: "/a2.jpg",
      alt: "Cadre apaisant de Secret Beauty & Spa",
    },
    {
      src: "/a3.jpg",
      alt: "Les soins de Secret Beauty & Spa",
    },
    {
      src: "/a5.jpeg",
      alt: "Univers élégant de Secret Beauty & Spa",
    },
    {
      src: "/a6.jpeg",
      alt: "Soins esthétiques et bien-être",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-[420px] sm:h-[520px] overflow-hidden rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.08)] group">

      {/* IMAGES DU CARROUSEL */}
      {images.map((image, index) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          loading={index === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
            currentIndex === index
              ? "opacity-100 scale-100"
              : "opacity-0 scale-105"
          }`}
        />
      ))}

      {/* VOILE LÉGER */}
      <div className="absolute inset-0 bg-black/5 pointer-events-none" />

      {/* INDICATEURS */}
      <div className="absolute bottom-5 left-0 right-0 flex justify-center items-center gap-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Afficher l'image ${index + 1}`}
            aria-current={currentIndex === index ? "true" : undefined}
            className={`h-[3px] rounded-full transition-all duration-500 ${
              currentIndex === index
                ? "w-9 bg-white"
                : "w-4 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>

      {/* NUMÉRO DE L'IMAGE */}
      <div className="absolute top-5 right-5 z-10 bg-white/80 backdrop-blur-sm px-4 py-2 text-xs tracking-widest text-[#544B45] font-sans">
        0{currentIndex + 1} / 0{images.length}
      </div>
    </div>
  );
}

// ==========================================
// PAGE À PROPOS
// ==========================================

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    const currentSection = sectionRef.current;

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-white text-[#2A2421] font-['Playfair_Display',Georgia,serif]">

      <Navbar />

      {/* ====================================== */}
      {/* BANNIÈRE D'EN-TÊTE */}
      {/* ====================================== */}

      <section
        className="bg-[#ead5ca] bg-cover bg-center text-center text-[#4A3B32] px-5 py-[70px] md:pt-[90px] md:pb-[70px] border-b border-[#d9bfb0]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(234, 213, 202, 0.88), rgba(234, 213, 202, 0.88)), url('/ab.jpg')",
        }}
      >
        <div className="max-w-[800px] mx-auto">

          <span className="block text-[13px] tracking-[2px] uppercase text-[#6C534E] font-semibold mb-3 font-sans">
            SECRET BEAUTY & SPA • DAKAR
          </span>

          <h1 className="text-[36px] md:text-[46px] font-semibold text-[#4A3B32] mb-4 leading-tight">
            Notre Histoire
          </h1>

          <p className="text-base leading-[1.7] text-[#5E4B40] font-sans">
            Un havre de paix et d&apos;élégance né d&apos;une passion pour le
            bien-être et le soin de soi.
          </p>

        </div>
      </section>

      {/* ====================================== */}
      {/* SECTION HISTOIRE DU SPA */}
      {/* ====================================== */}

      <section
        ref={sectionRef}
        className="px-5 py-[60px] md:py-[80px] lg:pb-[100px] overflow-hidden"
      >
        <div className="max-w-[1140px] mx-auto flex flex-col lg:flex-row items-center gap-[60px] lg:gap-[50px]">

          {/* ================================== */}
          {/* COLONNE GAUCHE : CARROUSEL */}
          {/* ================================== */}

          <div
            className={`w-full lg:w-1/2 transition-all duration-[800ms] ease-out ${
              isVisible
                ? "opacity-100 translate-y-0 delay-200"
                : "opacity-0 translate-y-[30px]"
            }`}
          >
            <AboutCarousel />
          </div>

          {/* ================================== */}
          {/* COLONNE DROITE : HISTOIRE */}
          {/* ================================== */}

          <div
            className={`w-full lg:w-1/2 lg:pl-5 box-border transition-all duration-[800ms] ease-out ${
              isVisible
                ? "opacity-100 translate-y-0 delay-400"
                : "opacity-0 translate-y-[30px]"
            }`}
          >

            {/* SOUS-TITRE */}

            <div className="flex items-center gap-[10px] mb-2">
              <span className="text-sm font-bold text-[#6C534E] tracking-[1px] uppercase font-sans">
                À propos de Secret Beauty &amp; Spa
              </span>
            </div>

            {/* TITRE */}

            <h2 className="text-[32px] md:text-[40px] font-semibold leading-[1.25] text-[#544B45] my-2 mb-4 tracking-[-0.5px]">
              Une histoire dédiée à la beauté et au bien-être.
            </h2>

            {/* SÉPARATEUR DÉCORATIF */}

            <div className="flex items-center gap-2 mb-[22px]">

              <span className="text-[#C19A90] text-xs tracking-[2px]">
                - - - - -
              </span>

              <svg
                width="26"
                height="20"
                viewBox="0 0 24 20"
                fill="#6C534E"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M12 0C9.5 6 9.5 14 12 20C14.5 14 14.5 6 12 0Z" />
                <path d="M11 6C6 2 2 4 1 11C6 11 10 9 11.5 6Z" />
                <path d="M13 6C18 2 22 4 23 11C18 11 14 9 12.5 6Z" />
              </svg>

              <span className="text-[#C19A90] text-xs tracking-[2px]">
                - - - - -
              </span>

            </div>

            {/* PARAGRAPHE 1 */}

            <p className="text-[15px] leading-[1.8] text-[#776E65] font-sans mb-5">
              Secret Beauty &amp; Spa est né du désir d’offrir un véritable
              refuge d’apaisement au cœur de Dakar. C’est l’histoire d’une
              passion profonde pour l’art du soin, la beauté holistique et
              l’épanouissement personnel.
            </p>

            {/* CITATION */}

            {/* CITATION ET MOT DE LA CEO */}

<div className="flex flex-col sm:flex-row gap-5 mb-[25px]">

  {/* CITATION */}
  <blockquote className="flex-1 border-l-2 border-[#544B45] pl-5 text-[15px] italic leading-[1.8] text-[#544B45]">
    « La véritable beauté commence lorsque l'on prend le temps
    de prendre soin de soi. Offrez-vous un instant de détente, de
    douceur et de bien-être. »
  </blockquote>

  {/* SIGNATURE CEO */}
  <div className="sm:w-[180px] sm:border-l sm:border-[#d9bfb0] sm:pl-5 flex flex-col justify-center">
    <span className="text-[10px] uppercase tracking-[2px] text-[#C19A90] font-sans mb-2">
      Un mot de la CEO
    </span>

    <p className="text-[15px] font-semibold text-[#544B45] font-sans">
      Madame THIANE FALL
    </p>

    <span className="text-[12px] text-[#776E65] font-sans mt-1">
      CEO – Secret Beauty & Spa
    </span>
  </div>

</div>

            {/* PARAGRAPHE 2 */}

            <p className="text-[15px] leading-[1.8] text-[#776E65] font-sans mb-5">
              Au fil des années, nous avons pensé chaque détail de notre
              institut pour en faire un sanctuaire intime et raffiné. Des soins
              esthétiques aux rituels de relaxation les plus enveloppants,
              chaque visite est une invitation au lâcher-prise dans un cadre
              chaleureux, moderne et apaisant.
            </p>

            {/* PARAGRAPHE 3 */}

            <p className="text-[15px] leading-[1.8] text-[#776E65] font-sans mb-5">
              Aujourd&apos;hui, Secret Beauty &amp; Spa continue
              d&apos;accompagner chaque cliente avec une attention sur-mesure,
              en révélant la beauté naturelle de chacune au travers
              d&apos;expériences uniques.
            </p>

          </div>
        </div>
      </section>

      {/* FOOTER */}

      <Footer />

    </main>
  );
}

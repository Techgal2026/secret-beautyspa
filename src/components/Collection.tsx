
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

import { serviceCategories } from "../app/data/services";

interface ServiceCard {
  id: string;
  number: string;
  image: string;
  category: string;
  title: string;
  description: string;
  href: string;
}

function getServiceImage(categoryTitle: string): string {
  const category = categoryTitle
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (category.includes("hammam")) {
    return "/a4.jpg";
  }

  if (category.includes("massage") || category.includes("relax")) {
    return "/massages.jpeg";
  }

  if (category.includes("laser")) {
    return "/laserr.jpeg";
  }

  if (category.includes("gommages")) {
    return "/gommages.jpeg";
  }

  if (category.includes("enveloppements")) {
    return "/enveloppements.jpeg";
  }

  if (category.includes("cire") || category.includes("cyre")) {
    return "/cyree.jpeg";
  }

  if (category.includes("cil") || category.includes("regard")) {
    return "/cilss.jpeg";
  }

  if (category.includes("maquillage") || category.includes("tattouage")) {
    return "/s777.jpeg";
  }

  if (category.includes("make up")) {
    return "/s77.jpeg";
  }

  if (category.includes("onglerie") || category.includes("ongle")) {
    return "/ongles.jpeg";
  }

  if (category.includes("pedicure manicure homme") ) {
    return "/pedimanii.jpeg";
  }
  if (category.includes("Pedicure Manicure Femme") || category.includes("pedicure")) {
    return "/pedimaniii.jpeg";
  }

  if (category.includes("visage")) {
    return "/soinn.jpeg";
  }

  if (category.includes("blanchissement")) {
    return "/blanchissements.jpeg";
  }

  if (category.includes("soin")) {
    return "/soiniii.jpeg";
  }

  if (category.includes("electrolyse")) {
    return "/elec.jpeg";
  }

  return "/forfait.jpeg";
}


const cards: ServiceCard[] = serviceCategories.map((category, index) => ({
  id: `category-${index}`,
  number: String(index + 1).padStart(2, "0"),
  image: getServiceImage(category.title),
  category: "Secret Beauty & Spa",
  title: category.title,
  description: `Découvrez nos prestations de ${category.title.toLowerCase()} et profitez de nos soins dédiés à votre beauté et votre bien-être.`,
  href: `/soins`,
}));


const ServicesSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const positionRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const [paused, setPaused] = useState(false);

  const duplicatedCards = [...cards, ...cards];

  useEffect(() => {
    const track = trackRef.current;
    if (!track || cards.length === 0) return;

    let animationFrame: number;

    const speed = 35; // Vitesse en pixels par seconde

    const animate = (time: number) => {
      if (lastTimeRef.current !== null && !paused) {
        const delta = Math.min(time - lastTimeRef.current, 40);

        positionRef.current += (speed * delta) / 1000;

        const halfWidth = track.scrollWidth / 2;

        if (halfWidth > 0 && positionRef.current >= halfWidth) {
          positionRef.current -= halfWidth;
        }

        track.style.transform = `translate3d(-${positionRef.current}px, 0, 0)`;
      }

      lastTimeRef.current = time;
      animationFrame = requestAnimationFrame(animate);
      animationRef.current = animationFrame;
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      animationRef.current = null;
      lastTimeRef.current = null;
    };
  }, [paused]);

  const moveCarousel = (direction: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.querySelector(".service-card") as HTMLElement;
    if (!firstCard) return;

    const step = firstCard.offsetWidth + 25;
    const halfWidth = track.scrollWidth / 2;

    positionRef.current =
      direction === "right"
        ? positionRef.current + step
        : positionRef.current - step;

    if (positionRef.current >= halfWidth) {
      positionRef.current -= halfWidth;
    }

    if (positionRef.current < 0) {
      positionRef.current += halfWidth;
    }

    track.style.transform = `translate3d(-${positionRef.current}px, 0, 0)`;
  };

  return (
    <>
      <style>{`
        .services-section {
          width: 100%;
          padding: 80px 24px 90px;
          box-sizing: border-box;
          background: #ffffff;
          color: #2b2b2b;
          font-family: Arial, Helvetica, sans-serif;
          overflow: hidden;
        }

        .services-inner {
          max-width: 1400px;
          margin: 0 auto;
        }

        .services-header {
          text-align: center;
          margin-bottom: 45px;
        }

        .services-eyebrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #7d6b63;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }

        .services-eyebrow-line {
          width: 3px;
          height: 14px;
          background: #ead5ca;
          border-radius: 1px;
        }

        .services-heading {
          margin: 0;
          color: #1a1a1a;
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(32px, 4vw, 44px);
          font-weight: 600;
          letter-spacing: -0.5px;
          line-height: 1.2;
        }

        .services-intro {
          max-width: 600px;
          margin: 16px auto 0;
          color: #666;
          font-size: 14px;
          line-height: 1.7;
        }

        .services-count {
          margin-top: 18px;
          color: #8c7b73;
          font-size: 12px;
          letter-spacing: 0.5px;
        }

        /* Navigation du carrousel */

        .services-carousel-controls {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-bottom: 20px;
        }

        .carousel-arrow {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #ead5ca;
          background: #fff;
          color: #66534a;
          cursor: pointer;
          transition: all 0.25s ease;
          border-radius: 50%;
        }

        .carousel-arrow:hover {
          background: #ead5ca;
          color: #2c201b;
        }

        /* Piste horizontale */

        .services-carousel {
          width: 100%;
          overflow: hidden;
          position: relative;
          padding: 10px 0 30px;
          touch-action: pan-y;
        }

        .services-track {
          display: flex;
          flex-wrap: nowrap;
          align-items: stretch;
          gap: 25px;
          width: max-content;
          will-change: transform;
        }

        /* Cartes */

        .service-card {
          position: relative;
          display: flex;
          flex-direction: column;
          flex: 0 0 calc((1400px - 50px) / 3);
          width: calc((1400px - 50px) / 3);
          min-width: 0;
          background: #fff;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          transition: box-shadow 0.3s ease;
        }

        .service-card:hover {
          box-shadow: 0 12px 30px rgba(0,0,0,0.10);
        }

        .service-image-wrapper {
          position: relative;
          width: 100%;
          height: 280px;
          overflow: hidden;
          background: #f5f5f5;
        }

        .service-image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.5s ease;
        }

        .service-card:hover .service-image {
          transform: scale(1.04);
        }

        .service-number {
          position: absolute;
          top: 15px;
          right: 15px;
          background: rgba(255,255,255,0.85);
          color: #555;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 8px;
          letter-spacing: 1px;
          backdrop-filter: blur(4px);
        }

        .service-info-overlay {
          position: relative;
          margin-top: -55px;
          margin-right: 20px;
          background: #fff;
          padding: 18px 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.07);
          z-index: 2;
          display: flex;
          align-items: center;
          border-right: 4px solid #ead5ca;
          min-height: 75px;
        }

        .service-info-content {
          flex: 1;
          min-width: 0;
        }

        .service-title {
          margin: 0 0 7px;
          color: #1a1a1a;
          font-family: "Playfair Display", Georgia, serif;
          font-size: 19px;
          font-weight: 600;
          line-height: 1.3;
        }

        .service-category {
          margin: 0;
          color: #8c7b73;
          font-size: 12px;
          font-style: italic;
          font-family: Georgia, serif;
          line-height: 1.5;
        }

        .service-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
          background: #fff;
        }

        .service-description {
          color: #666;
          font-size: 13px;
          line-height: 1.7;
          margin: 0 0 20px;
          flex: 1;
        }

        .service-button {
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 12px 18px;
          box-sizing: border-box;
          background: #ead5ca;
          color: #4a3b34;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.25s ease;
          border-radius: 2px;
        }

        .service-button:hover {
          background: #dfc3b5;
          color: #2c201b;
        }

        .service-button svg {
          transition: transform 0.25s ease;
        }

        .service-button:hover svg {
          transform: translate(2px, -2px);
        }

        /* Tablette */

        @media (max-width: 992px) {
          .service-card {
            flex-basis: 340px;
            width: 340px;
          }

          .service-image-wrapper {
            height: 260px;
          }
        }

        /* Mobile */

        @media (max-width: 640px) {
          .services-section {
            padding: 50px 16px 60px;
          }

          .services-header {
            margin-bottom: 30px;
          }

          .services-intro {
            font-size: 13px;
          }

          .services-carousel-controls {
            margin-bottom: 10px;
          }

          .services-track {
            gap: 16px;
          }

          .service-card {
            flex-basis: min(82vw, 330px);
            width: min(82vw, 330px);
          }

          .service-image-wrapper {
            height: 250px;
          }

          .service-info-overlay {
            margin-right: 15px;
            padding: 16px 18px;
          }

          .service-title {
            font-size: 18px;
          }

          .service-body {
            padding: 17px;
          }

          .carousel-arrow {
            width: 38px;
            height: 38px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .service-image,
          .service-button,
          .carousel-arrow {
            transition: none;
          }
        }
      `}</style>

      <section className="services-section" id="services">
        <div className="services-inner">

          {/* En-tête */}

          <header className="services-header">
            <div className="services-eyebrow">
              <span className="services-eyebrow-line" />
              <span>Nos Prestations</span>
            </div>

            <h2 className="services-heading">
              Secret Beauty & Spa
            </h2>

            <p className="services-intro">
              Découvrez nos soins d&apos;exception conçus pour
              sublimer votre beauté naturelle et vous offrir
              une expérience d&apos;évasion unique.
            </p>

            <p className="services-count">
              {cards.length} prestations disponibles
            </p>
          </header>

          {/* Commandes */}

          <div className="services-carousel-controls">
            <button
              type="button"
              className="carousel-arrow"
              aria-label="Prestation précédente"
              onClick={() => moveCarousel("left")}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              className="carousel-arrow"
              aria-label="Prestation suivante"
              onClick={() => moveCarousel("right")}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Carrousel automatique */}

          <div
            className="services-carousel"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
          >
            <div className="services-track" ref={trackRef}>
              {duplicatedCards.map((card, index) => (
                <article
                  className="service-card"
                  key={`${card.id}-${index}`}
                >
                  <div className="service-image-wrapper">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="service-image"
                      loading={index < 4 ? "eager" : "lazy"}
                    />

                    <span className="service-number">
                      {card.number}
                    </span>
                  </div>

                  <div className="service-info-overlay">
                    <div className="service-info-content">
                      <h3 className="service-title">
                        {card.title}
                      </h3>

                      <p className="service-category">
                        {card.category}
                      </p>
                    </div>
                  </div>

                  <div className="service-body">
                    <p className="service-description">
                      {card.description}
                    </p>

                    <Link
                      href={card.href}
                      className="service-button"
                      aria-label={`Découvrir ${card.title}`}
                    >
                      <span>Découvrir</span>
                      <ArrowUpRight size={16} strokeWidth={2} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default ServicesSection;

"use client";

import React, { useState, useRef, useEffect } from "react";
import Nav from "@/components/Navbar";

// IMPORTANT : adapte ce chemin si data.ts se trouve dans un autre dossier.
import {
  WHATSAPP_NUMBER,
  serviceCategories,
  type Service,
} from "../data/services";

const PAYMENT_PHONE_DISPLAY = "+221 78 634 63 77";
const DEPOSIT_AMOUNT = "5 000 FCFA";

type SelectedService = {
  id: string;
  category: string;
  group: string;
  service: Service;
};

function getAvailableServices(): SelectedService[] {
  return serviceCategories.flatMap((category) =>
    category.groups.flatMap((group) =>
      group.services.map((service) => ({
        id: `${category.title}::${group.title}::${service.name}`,
        category: category.title,
        group: group.title,
        service,
      }))
    )
  );
}

const allAvailableServices = getAvailableServices();

function formatAppointmentDate(value: string): string {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "full",
    timeStyle: "short",
  }).format(date);
}

function buildWhatsAppMessage(params: {
  fullName: string;
  phone: string;
  selected: SelectedService;
  appointment: string;
}): string {
  const { selected } = params;
  const service = selected.service;

  const formattedDate = formatAppointmentDate(params.appointment);

  return [
    "Bonjour *Secret Beauty & Spa*, je souhaite effectuer une réservation :",
    "",
    `• *Nom complet :* ${params.fullName.trim()}`,
    `• *Téléphone :* ${params.phone.trim()}`,
    "",
    `• *Catégorie :* ${selected.category}`,
    `• *Sous-catégorie :* ${selected.group}`,
    `• *Prestation :* ${service.name}`,
    `• *Prix :* ${service.price}`,
    ...(service.description
      ? [`• *Détails :* ${service.description}`]
      : []),
    "",
    `• *Date et heure souhaitées :* ${formattedDate}`,
    `• *Acompte requis :* ${DEPOSIT_AMOUNT} (Wave ou Orange Money) sur le ${PAYMENT_PHONE_DISPLAY}`,
  ].join("\n");
}

export default function ReservationPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [appointment, setAppointment] = useState("");

  const [selectedServiceId, setSelectedServiceId] = useState("");

  const [isOpen, setIsOpen] = useState(false);

  const [search, setSearch] = useState("");

  const [selectionError, setSelectionError] = useState("");

  const [whatsappUrl, setWhatsappUrl] = useState("");

  const [copiedPhone, setCopiedPhone] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Retrouver automatiquement la prestation sélectionnée
  const selected = allAvailableServices.find(
    (item) => item.id === selectedServiceId
  );

  // Recherche parmi toutes les prestations
  const filteredCategories = serviceCategories
    .map((category) => ({
      ...category,
      groups: category.groups
        .map((group) => ({
          ...group,
          services: group.services.filter((service) => {
            const searchText = search.toLowerCase().trim();

            return (
              !searchText ||
              service.name.toLowerCase().includes(searchText) ||
              service.price.toLowerCase().includes(searchText) ||
              (service.description || "")
                .toLowerCase()
                .includes(searchText)
            );
          }),
        }))
        .filter((group) => group.services.length > 0),
    }))
    .filter((category) => category.groups.length > 0);

  // Fermer le menu en cliquant à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Sélectionner une prestation
  const handleSelectService = (id: string) => {
    setSelectedServiceId(id);
    setSelectionError("");
    setIsOpen(false);
    setSearch("");
    setWhatsappUrl("");
    setCopiedPhone(false);
  };

  // Copier le numéro Wave / Orange Money
  const handleCopyPhoneNumber = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_PHONE_DISPLAY);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      setCopiedPhone(false);
    }
  };

  // Envoyer la réservation sur WhatsApp
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selected) {
      setSelectionError("Veuillez sélectionner une prestation.");
      return;
    }

    const message = buildWhatsAppMessage({
      fullName,
      phone,
      selected,
      appointment,
    });

    const encodedText = encodeURIComponent(message);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;

    setWhatsappUrl(url);

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="reservation-page">
      <Nav />

      <div className="reservation-container">
        <div className="reservation-card">

          <div className="brand-label">
            SECRET BEAUTY & SPA
          </div>

          <div className="reservation-heading">
            <span className="eyebrow">
              VOTRE MOMENT DE BIEN-ÊTRE
            </span>

            <h1>Réservation de Soin</h1>

            <div className="heading-line" />

            <p>
              Planifiez votre moment de détente et de bien-être chez Secret
              Beauty & Spa. Votre demande sera transmise via WhatsApp.
            </p>
          </div>

          {/* BLOC D'ACOMPTE AFFICHÉ DÈS L'OUVERTURE DE LA PAGE */}
          <div className="deposit-notice">
            <div className="deposit-badges">
              <span className="deposit-tag">ACOMPTE OBLIGATOIRE</span>
              <span className="method-pill wave-pill">Wave</span>
              <span className="method-pill om-pill">Orange Money</span>
            </div>

            <p className="deposit-message">
              Pour que votre réservation soit retenue, vous devez verser un
              acompte de <strong>{DEPOSIT_AMOUNT}</strong> sur le numéro
              affiché ci-dessous via <strong>Wave</strong> ou{" "}
              <strong>Orange Money</strong>.
            </p>

            <div className="payment-number-row">
              <strong className="payment-number">
                {PAYMENT_PHONE_DISPLAY}
              </strong>

              <button
                type="button"
                onClick={handleCopyPhoneNumber}
                className="copy-number-btn"
              >
                {copiedPhone ? "Numéro copié ✓" : "Copier le numéro"}
              </button>
            </div>
          </div>

          <form
            className="reservation-form"
            onSubmit={handleSubmit}
          >

            {/* NOM COMPLET */}
            <div className="input-group">
              <label htmlFor="fullname">
                Nom complet
              </label>

              <input
                id="fullname"
                type="text"
                placeholder="Ex : Fatou Ndiaye"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            {/* TÉLÉPHONE */}
            <div className="input-group">
              <label htmlFor="phone">
                Numéro de téléphone
              </label>

              <input
                id="phone"
                type="tel"
                placeholder="Ex : +221 77 000 00 00"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            {/* SÉLECTION DES PRESTATIONS */}
            <div
              className="input-group service-group"
              ref={dropdownRef}
            >
              <label>
                Catégorie et soin souhaité
              </label>

              <button
                type="button"
                className={`service-trigger ${
                  isOpen ? "active" : ""
                }`}
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
              >
                <span
                  className={
                    selected ? "selected-text" : "placeholder"
                  }
                >
                  {selected
                    ? `${selected.service.name} — ${selected.service.price}`
                    : "Sélectionnez une prestation..."}
                </span>

                <svg
                  className={`chevron ${
                    isOpen ? "rotated" : ""
                  }`}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {isOpen && (
                <div className="service-dropdown">

                  {/* RECHERCHE */}
                  <div className="service-search">
                    <input
                      type="search"
                      placeholder="Rechercher une prestation..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>

                  {/* CATÉGORIES */}
                  {filteredCategories.length > 0 ? (
                    filteredCategories.map((category) => (
                      <div
                        className="service-category"
                        key={category.title}
                      >

                        <div className="category-title">
                          {category.title}
                        </div>

                        {/* SOUS-CATÉGORIES */}
                        {category.groups.map((group) => (
                          <div
                            className="service-subcategory"
                            key={`${category.title}-${group.title}`}
                          >

                            <div className="subcategory-title">
                              {group.title}
                            </div>

                            {/* PRESTATIONS */}
                            {group.services.map((service) => {
                              const id = `${category.title}::${group.title}::${service.name}`;

                              return (
                                <button
                                  type="button"
                                  key={id}
                                  className={`service-option ${
                                    selectedServiceId === id
                                      ? "chosen"
                                      : ""
                                  }`}
                                  onClick={() =>
                                    handleSelectService(id)
                                  }
                                >
                                  <span className="service-info">
                                    <span className="service-name">
                                      {service.name}
                                    </span>

                                    {service.description && (
                                      <span className="service-description">
                                        {service.description}
                                      </span>
                                    )}
                                  </span>

                                  <span className="service-price">
                                    {service.price}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    ))
                  ) : (
                    <div className="no-service">
                      Aucune prestation trouvée.
                    </div>
                  )}
                </div>
              )}

              {selectionError && (
                <p className="selection-error">
                  {selectionError}
                </p>
              )}

              {/* RÉCAPITULATIF */}
              {selected && (
                <div className="selected-service-summary">
                  <div>
                    <span className="summary-label">
                      PRESTATION SÉLECTIONNÉE
                    </span>

                    <strong>
                      {selected.service.name}
                    </strong>

                    <small>
                      {selected.category} / {selected.group}
                    </small>

                    {selected.service.description && (
                      <small>
                        {selected.service.description}
                      </small>
                    )}

                    <small className="summary-deposit">
                      Acompte à verser pour retenir le créneau :{" "}
                      <strong>{DEPOSIT_AMOUNT}</strong> sur{" "}
                      <strong>{PAYMENT_PHONE_DISPLAY}</strong> (Wave / Orange Money)
                    </small>
                  </div>

                  <span className="summary-price">
                    {selected.service.price}
                  </span>
                </div>
              )}
            </div>

            {/* DATE ET HEURE */}
            <div className="input-group">
              <label htmlFor="appointment">
                Date et heure souhaitées
              </label>

              <input
                id="appointment"
                type="datetime-local"
                value={appointment}
                onChange={(e) => setAppointment(e.target.value)}
                required
              />
            </div>

            {/* BOUTON WHATSAPP */}
            <button
              type="submit"
              className="submit-button"
            >
              <span>Envoyer sur WhatsApp</span>

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>

            {/* LIEN DE SECOURS WHATSAPP */}
            {whatsappUrl && (
              <div className="whatsapp-actions">
                <p>
                  Si WhatsApp ne s&apos;est pas ouvert automatiquement,
                  cliquez sur le bouton ci-dessous.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-link-btn"
                >
                  Ouvrir WhatsApp
                </a>
              </div>
            )}

          </form>

          <div className="reservation-footer">
            <span>✦</span>
            <p>Votre beauté, notre passion.</p>
            <span>✦</span>
          </div>

        </div>
      </div>

      <style jsx global>{`
        *,
        *::before,
        *::after {
          box-sizing: border-box;
        }

        .reservation-page {
          min-height: 100vh;
          background: #FAF7F5;
          color: #2A2421;
          padding-bottom: 50px;
        }

        .reservation-container {
          width: 100%;
          max-width: 800px;
          margin: 0 auto;
          padding: 140px 20px 60px;
        }

        .reservation-card {
          background: #FFFFFF;
          border: 1px solid #EAE3DE;
          border-radius: 24px;
          padding: 45px;
          box-shadow: 0 12px 40px rgba(80, 55, 42, 0.06);
        }

        .brand-label {
          text-align: center;
          color: #A9856C;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 3px;
          margin-bottom: 28px;
        }

        .reservation-heading {
          text-align: center;
          margin-bottom: 28px;
        }

        .eyebrow {
          display: block;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 2px;
          color: #B08D75;
          margin-bottom: 12px;
        }

        .reservation-heading h1 {
          font-family: "Playfair Display", "Times New Roman", serif;
          font-size: 32px;
          font-weight: 600;
          color: #2A2421;
          margin: 0 0 15px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .heading-line {
          width: 45px;
          height: 2px;
          background: #ead5ca;
          margin: 0 auto 16px;
        }

        .reservation-heading p {
          color: #8C776B;
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
        }

        /* BLOC ACOMPTE WAVE / ORANGE MONEY */

        .deposit-notice {
          margin-bottom: 28px;
          padding: 18px 20px;
          border-radius: 16px;
          background: #FAF7F5;
          border: 1px solid #ead5ca;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .deposit-badges {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .deposit-tag {
          padding: 4px 10px;
          border-radius: 999px;
          background: #ead5ca;
          color: #2A2421;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
        }

        .method-pill {
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
        }

        .wave-pill {
          background: #E4F7FF;
          color: #0B4F6C;
          border: 1px solid #BAE8FC;
        }

        .om-pill {
          background: #FFF1E6;
          color: #9C4200;
          border: 1px solid #FFD8B8;
        }

        .deposit-message {
          margin: 0;
          font-size: 13px;
          line-height: 1.6;
          color: #2A2421;
        }

        .payment-number-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          padding: 12px 14px;
          border-radius: 12px;
          background: #FFFFFF;
          border: 1px solid #ead5ca;
        }

        .payment-number {
          font-size: 16px;
          color: #2A2421;
          letter-spacing: 0.5px;
        }

        .copy-number-btn {
          padding: 9px 16px;
          border-radius: 999px;
          border: none;
          background: #ead5ca;
          color: #2A2421;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .copy-number-btn:hover {
          background: #dfc3b4;
        }

        .reservation-form {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 9px;
          min-width: 0;
        }

        .input-group label {
          font-size: 11px;
          font-weight: 600;
          color: #514138;
          letter-spacing: 0.8px;
          text-transform: uppercase;
        }

        .input-group input:not(.service-search input) {
          width: 100%;
          min-width: 0;
          height: 50px;
          padding: 0 16px;
          border-radius: 12px;
          border: 1px solid #EAE3DE;
          background: #FAF7F5;
          color: #2A2421;
          font-size: 14px;
          font-family: inherit;
          outline: none;
          transition: all 0.25s ease;
          accent-color: #ead5ca;
        }

        .input-group input::placeholder {
          color: #B4A79F;
        }

        .input-group input:focus {
          border-color: #ead5ca;
          background: #FFFFFF;
          box-shadow: 0 0 0 3px rgba(234, 213, 202, 0.35);
        }

        /* MENU PERSONNALISÉ */

        .service-group {
          position: relative;
        }

        .service-trigger {
          width: 100%;
          min-height: 52px;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          border-radius: 12px;
          border: 1px solid #EAE3DE;
          background: #FAF7F5;
          color: #2A2421;
          font-family: inherit;
          font-size: 14px;
          text-align: left;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .service-trigger:hover,
        .service-trigger.active {
          border-color: #ead5ca;
          background: #FFFFFF;
        }

        .placeholder {
          color: #B4A79F;
        }

        .selected-text {
          color: #2A2421;
          font-weight: 500;
        }

        .chevron {
          flex-shrink: 0;
          color: #A9856C;
          transition: transform 0.25s ease;
        }

        .chevron.rotated {
          transform: rotate(180deg);
        }

        .service-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          right: 0;
          z-index: 50;
          max-height: 390px;
          overflow-y: auto;
          overscroll-behavior: contain;
          padding: 8px;
          background: #FFFFFF;
          border: 1px solid #EAE3DE;
          border-radius: 14px;
          box-shadow: 0 12px 35px rgba(80, 55, 42, 0.12);
          scrollbar-width: thin;
          scrollbar-color: #ead5ca #FAF7F5;
        }

        .service-dropdown::-webkit-scrollbar {
          width: 6px;
        }

        .service-dropdown::-webkit-scrollbar-track {
          background: #FAF7F5;
          border-radius: 10px;
        }

        .service-dropdown::-webkit-scrollbar-thumb {
          background: #ead5ca;
          border-radius: 10px;
        }

        /* RECHERCHE */

        .service-search {
          position: sticky;
          top: -8px;
          z-index: 10;
          padding: 8px;
          background: #FFFFFF;
        }

        .service-search input {
          width: 100%;
          height: 42px;
          padding: 0 13px;
          border-radius: 9px;
          border: 1px solid #EAE3DE;
          background: #FAF7F5;
          color: #44352D;
          font-size: 13px;
          outline: none;
        }

        .service-search input:focus {
          border-color: #ead5ca;
          background: #FFFFFF;
        }

        /* CATÉGORIES */

        .service-category {
          margin-bottom: 12px;
        }

        .category-title {
          position: sticky;
          top: 58px;
          z-index: 5;
          padding: 12px 10px;
          background: #ead5ca;
          color: #2A2421;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          border-radius: 7px;
        }

        /* SOUS-CATÉGORIES */

        .service-subcategory {
          margin-top: 8px;
        }

        .subcategory-title {
          padding: 10px 10px 7px;
          color: #98745B;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.6px;
          text-transform: uppercase;
        }

        /* PRESTATIONS */

        .service-option {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 10px;
          border: none;
          border-bottom: 1px solid #F3EEEA;
          background: #FFFFFF;
          color: #514138;
          text-align: left;
          cursor: pointer;
          font-family: inherit;
          transition: background 0.2s ease;
        }

        .service-option:hover,
        .service-option:focus-visible {
          background: #F8F2ED;
          outline: none;
        }

        .service-option.chosen {
          background: #F3EAE3;
        }

        .service-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
        }

        .service-name {
          font-size: 13px;
          font-weight: 500;
          color: #44352D;
        }

        .service-description {
          font-size: 11px;
          color: #9B887C;
          line-height: 1.4;
        }

        .service-price {
          flex-shrink: 0;
          color: #98745B;
          font-size: 11px;
          font-weight: 600;
          white-space: nowrap;
        }

        .no-service {
          padding: 25px 10px;
          text-align: center;
          color: #9B887C;
          font-size: 13px;
        }

        .selection-error {
          color: #C0392B;
          font-size: 12px;
          margin: 5px 0 0;
        }

        /* RÉCAPITULATIF */

        .selected-service-summary {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          padding: 16px;
          margin-top: 12px;
          background: #F8F2ED;
          border: 1px solid #ead5ca;
          border-radius: 12px;
        }

        .selected-service-summary > div {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 0;
        }

        .summary-label {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1px;
          color: #A9856C;
        }

        .selected-service-summary strong {
          font-size: 13px;
          color: #44352D;
        }

        .selected-service-summary small {
          font-size: 11px;
          line-height: 1.5;
          color: #9B887C;
        }

        .summary-deposit {
          color: #2A2421 !important;
          margin-top: 2px;
        }

        .summary-price {
          flex-shrink: 0;
          color: #2A2421;
          font-size: 13px;
          font-weight: 700;
        }

        /* BOUTON */

        .submit-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          width: 100%;
          min-height: 54px;
          margin-top: 8px;
          padding: 14px 20px;
          border: none;
          border-radius: 30px;
          background: #ead5ca;
          color: #2A2421;
          font-family: inherit;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .submit-button:hover {
          background: #dfc3b4;
          transform: translateY(-2px);
          box-shadow: 0 7px 18px rgba(234, 213, 202, 0.45);
        }

        .submit-button svg {
          transition: transform 0.3s ease;
        }

        .submit-button:hover svg {
          transform: translateX(4px);
        }

        /* WHATSAPP */

        .whatsapp-actions {
          padding: 16px;
          border-radius: 14px;
          background: #FAF7F5;
          border: 1px solid #EAE3DE;
          text-align: center;
        }

        .whatsapp-actions p {
          margin: 0 0 12px;
          font-size: 12px;
          color: #2A2421;
        }

        .whatsapp-link-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 11px 20px;
          border-radius: 20px;
          background: #25D366;
          color: #FFFFFF;
          font-size: 12px;
          font-weight: 600;
          text-decoration: none;
          transition: opacity 0.2s ease;
        }

        .whatsapp-link-btn:hover {
          opacity: 0.9;
        }

        /* PIED DE PAGE */

        .reservation-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 30px;
          color: #B08D75;
        }

        .reservation-footer span {
          font-size: 12px;
        }

        .reservation-footer p {
          font-family: "Playfair Display", Georgia, serif;
          font-size: 13px;
          font-style: italic;
          margin: 0;
          color: #987D6C;
        }

        /* RESPONSIVE */

        @media (max-width: 600px) {
          .reservation-container {
            padding: 110px 14px 35px;
          }

          .reservation-card {
            padding: 28px 18px;
            border-radius: 19px;
          }

          .reservation-heading {
            margin-bottom: 24px;
          }

          .reservation-heading h1 {
            font-size: 25px;
          }

          .reservation-heading p {
            font-size: 12px;
          }

          .reservation-form {
            gap: 20px;
          }

          .service-dropdown {
            max-height: 300px;
          }

          .service-option {
            padding: 12px 8px;
          }

          .service-name {
            font-size: 12px;
          }

          .service-price {
            font-size: 10px;
          }

          .submit-button {
            font-size: 11px;
          }

          .selected-service-summary {
            flex-direction: column;
          }

          .summary-price {
            font-size: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .reservation-page *,
          .reservation-page *::before,
          .reservation-page *::after {
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
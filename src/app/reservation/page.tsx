"use client";

import React, { useState, useRef, useEffect } from "react";
import Nav from "@/components/Navbar";

// IMPORTANT : adapte ce chemin si data.ts se trouve dans un autre dossier.
import {
  WHATSAPP_NUMBER,
  WHATSAPP_NUMBER2,
  serviceCategories,
  type Service,
} from "../data/services";

const PAYMENT_PHONE_DISPLAY = "+221 78 634 63 77";
const DEPOSIT_AMOUNT = "10 000 FCFA";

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

function WaveLogo() {
  return (
    <img
      src="/wave.webp"
      alt=""
      aria-hidden="true"
      className="h-4 w-4 shrink-0 object-contain"
    />
  );
}

function OrangeMoneyLogo() {
  return (
    <img
      src="/om.png"
      alt=""
      aria-hidden="true"
      className="h-4 w-4 shrink-0 object-contain"
    />
  );
}

export default function ReservationPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [appointment, setAppointment] = useState("");

  const [selectedServiceId, setSelectedServiceId] = useState("");

  const [isOpen, setIsOpen] = useState(false);

  const [search, setSearch] = useState("");

  const [selectionError, setSelectionError] = useState("");

  const [whatsappUrls, setWhatsappUrls] = useState<{ number: string; url: string }[]>([]);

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
    setWhatsappUrls([]);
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

    const urls = [
      {
        number: WHATSAPP_NUMBER,
        url: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`,
      },
      {
        number: WHATSAPP_NUMBER2,
        url: `https://wa.me/${WHATSAPP_NUMBER2}?text=${encodedText}`,
      },
    ];

    setWhatsappUrls(urls);

    // Ouvre la première conversation. Le client pourra ensuite ouvrir
    // la deuxième depuis le lien affiché sur la page.
    window.open(urls[0].url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen bg-[#FAF7F5] pb-12 text-[#2A2421]">
      <Nav />

      <div className="mx-auto w-full max-w-[800px] px-3.5 pt-[110px] pb-[35px] sm:px-5 sm:pt-[140px] sm:pb-[60px]">
        <div className="rounded-[19px] border border-[#EAE3DE] bg-white px-[18px] py-[28px] shadow-[0_12px_40px_rgba(80,55,42,0.06)] sm:rounded-[24px] sm:p-[45px]">
          <div className="mb-7 text-center text-[10px] font-semibold tracking-[3px] text-[#A9856C]">
            SECRET BEAUTY & SPA
          </div>

          <div className="mb-6 text-center sm:mb-7">
            <span className="mb-3 block text-[10px] font-semibold tracking-[2px] text-[#B08D75]">
              VOTRE MOMENT DE BIEN-ÊTRE
            </span>

            <h1
              className="m-0 mb-[15px] text-[25px] font-semibold tracking-[1px] text-[#2A2421] uppercase sm:text-[32px]"
              style={{ fontFamily: '"Playfair Display", "Times New Roman", serif' }}
            >
              Réservation de Soin
            </h1>

            <div className="mx-auto mb-4 h-[2px] w-[45px] bg-[#ead5ca]" />

            <p className="m-0 text-[12px] leading-[1.7] text-[#8C776B] sm:text-[13px]">
              Planifiez votre moment de détente et de bien-être chez Secret
              Beauty & Spa. Votre demande sera transmise via WhatsApp.
            </p>
          </div>

          {/* BLOC D'ACOMPTE AFFICHÉ DÈS L'OUVERTURE DE LA PAGE */}
          <div className="mb-7 flex flex-col gap-3 rounded-[16px] border border-[#ead5ca] bg-[#FAF7F5] px-4 py-4 sm:px-5 sm:py-[18px]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#ead5ca] px-2.5 py-1 text-[10px] font-bold tracking-[0.8px] text-[#2A2421] uppercase">
                ACOMPTE OBLIGATOIRE
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE8FC] bg-[#E4F7FF] px-2.5 py-1 text-[11px] font-bold text-[#0B4F6C]">
                <WaveLogo />
                <span>Wave</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD8B8] bg-[#FFF1E6] px-2.5 py-1 text-[11px] font-bold text-[#9C4200]">
                <OrangeMoneyLogo />
                <span>Orange Money</span>
              </span>
            </div>

            <p className="m-0 text-[13px] leading-[1.6] text-[#2A2421]">
              Pour que votre réservation soit retenue, vous devez verser un
              acompte de <strong>{DEPOSIT_AMOUNT}</strong> sur le numéro
              affiché ci-dessous via{" "}
              <span className="inline-flex items-center gap-1 align-middle font-bold">
                <WaveLogo />
                <span>Wave</span>
              </span>{" "}
              ou{" "}
              <span className="inline-flex items-center gap-1 align-middle font-bold">
                <OrangeMoneyLogo />
                <span>Orange Money</span>
              </span>
              .
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#ead5ca] bg-white px-3.5 py-3">
              <strong className="text-[16px] tracking-[0.5px] text-[#2A2421]">
                {PAYMENT_PHONE_DISPLAY}
              </strong>

              <button
                type="button"
                onClick={handleCopyPhoneNumber}
                className="cursor-pointer rounded-full border-none bg-[#ead5ca] px-4 py-[9px] text-[12px] font-bold text-[#2A2421] transition-colors duration-200 hover:bg-[#dfc3b4] motion-reduce:transition-none"
              >
                {copiedPhone ? "Numéro copié ✓" : "Copier le numéro"}
              </button>
            </div>
          </div>

          <form className="flex flex-col gap-5 sm:gap-6" onSubmit={handleSubmit}>
            {/* NOM COMPLET */}
            <div className="flex min-w-0 flex-col gap-[9px]">
              <label
                htmlFor="fullname"
                className="text-[11px] font-semibold tracking-[0.8px] text-[#514138] uppercase"
              >
                Nom complet
              </label>

              <input
                id="fullname"
                type="text"
                placeholder="Ex : Fatou Ndiaye"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="h-[50px] w-full min-w-0 rounded-[12px] border border-[#EAE3DE] bg-[#FAF7F5] px-4 text-[14px] text-[#2A2421] accent-[#ead5ca] transition-all duration-200 outline-none placeholder:text-[#B4A79F] focus:border-[#ead5ca] focus:bg-white focus:shadow-[0_0_0_3px_rgba(234,213,202,0.35)] motion-reduce:transition-none"
              />
            </div>

            {/* TÉLÉPHONE */}
            <div className="flex min-w-0 flex-col gap-[9px]">
              <label
                htmlFor="phone"
                className="text-[11px] font-semibold tracking-[0.8px] text-[#514138] uppercase"
              >
                Numéro de téléphone
              </label>

              <input
                id="phone"
                type="tel"
                placeholder="Ex : +221 77 000 00 00"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="h-[50px] w-full min-w-0 rounded-[12px] border border-[#EAE3DE] bg-[#FAF7F5] px-4 text-[14px] text-[#2A2421] accent-[#ead5ca] transition-all duration-200 outline-none placeholder:text-[#B4A79F] focus:border-[#ead5ca] focus:bg-white focus:shadow-[0_0_0_3px_rgba(234,213,202,0.35)] motion-reduce:transition-none"
              />
            </div>

            {/* SÉLECTION DES PRESTATIONS */}
            <div
              className="relative flex min-w-0 flex-col gap-[9px]"
              ref={dropdownRef}
            >
              <label className="text-[11px] font-semibold tracking-[0.8px] text-[#514138] uppercase">
                Catégorie et soin souhaité
              </label>

              <button
                type="button"
                className={`flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 rounded-[12px] border px-4 py-3 text-left text-[14px] text-[#2A2421] transition-all duration-200 motion-reduce:transition-none ${
                  isOpen
                    ? "border-[#ead5ca] bg-white"
                    : "border-[#EAE3DE] bg-[#FAF7F5] hover:border-[#ead5ca] hover:bg-white"
                }`}
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
              >
                <span
                  className={
                    selected ? "font-medium text-[#2A2421]" : "text-[#B4A79F]"
                  }
                >
                  {selected
                    ? `${selected.service.name} — ${selected.service.price}`
                    : "Sélectionnez une prestation..."}
                </span>

                <svg
                  className={`shrink-0 text-[#A9856C] transition-transform duration-200 motion-reduce:transition-none ${
                    isOpen ? "rotate-180" : ""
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
                <div className="absolute top-[calc(100%+8px)] right-0 left-0 z-50 max-h-[300px] overflow-y-auto overscroll-contain rounded-[14px] border border-[#EAE3DE] bg-white p-2 shadow-[0_12px_35px_rgba(80,55,42,0.12)] [scrollbar-color:#ead5ca_#FAF7F5] [scrollbar-width:thin] sm:max-h-[390px]">
                  {/* RECHERCHE */}
                  <div className="sticky -top-2 z-10 bg-white p-2">
                    <input
                      type="search"
                      placeholder="Rechercher une prestation..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="h-[42px] w-full rounded-[9px] border border-[#EAE3DE] bg-[#FAF7F5] px-[13px] text-[13px] text-[#44352D] outline-none placeholder:text-[#B4A79F] focus:border-[#ead5ca] focus:bg-white"
                    />
                  </div>

                  {/* CATÉGORIES */}
                  {filteredCategories.length > 0 ? (
                    filteredCategories.map((category) => (
                      <div className="mb-3" key={category.title}>
                        <div className="sticky top-[58px] z-[5] rounded-[7px] bg-[#ead5ca] px-[10px] py-3 text-[11px] font-bold tracking-[1px] text-[#2A2421] uppercase">
                          {category.title}
                        </div>

                        {/* SOUS-CATÉGORIES */}
                        {category.groups.map((group) => (
                          <div
                            className="mt-2"
                            key={`${category.title}-${group.title}`}
                          >
                            <div className="px-[10px] pt-[10px] pb-[7px] text-[11px] font-bold tracking-[0.6px] text-[#98745B] uppercase">
                              {group.title}
                            </div>

                            {/* PRESTATIONS */}
                            {group.services.map((service) => {
                              const id = `${category.title}::${group.title}::${service.name}`;

                              return (
                                <button
                                  type="button"
                                  key={id}
                                  className={`flex w-full cursor-pointer items-center justify-between gap-3 border-none border-b border-b-[#F3EEEA] px-2 py-3 text-left text-[#514138] transition-colors duration-200 hover:bg-[#F8F2ED] focus-visible:bg-[#F8F2ED] focus-visible:outline-none motion-reduce:transition-none sm:px-[10px] ${
                                    selectedServiceId === id
                                      ? "bg-[#F3EAE3]"
                                      : "bg-white"
                                  }`}
                                  onClick={() => handleSelectService(id)}
                                >
                                  <span className="flex min-w-0 flex-col gap-1">
                                    <span className="text-[12px] font-medium text-[#44352D] sm:text-[13px]">
                                      {service.name}
                                    </span>

                                    {service.description && (
                                      <span className="text-[11px] leading-[1.4] text-[#9B887C]">
                                        {service.description}
                                      </span>
                                    )}
                                  </span>

                                  <span className="shrink-0 text-[10px] font-semibold whitespace-nowrap text-[#98745B] sm:text-[11px]">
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
                    <div className="px-[10px] py-[25px] text-center text-[13px] text-[#9B887C]">
                      Aucune prestation trouvée.
                    </div>
                  )}
                </div>
              )}

              {selectionError && (
                <p className="mt-[5px] mb-0 text-[12px] text-[#C0392B]">
                  {selectionError}
                </p>
              )}

              {/* RÉCAPITULATIF */}
              {selected && (
                <div className="mt-3 flex flex-col items-start justify-between gap-[15px] rounded-[12px] border border-[#ead5ca] bg-[#F8F2ED] p-4 sm:flex-row">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <span className="text-[9px] font-bold tracking-[1px] text-[#A9856C]">
                      PRESTATION SÉLECTIONNÉE
                    </span>

                    <strong className="text-[13px] text-[#44352D]">
                      {selected.service.name}
                    </strong>

                    <small className="text-[11px] leading-[1.5] text-[#9B887C]">
                      {selected.category} / {selected.group}
                    </small>

                    {selected.service.description && (
                      <small className="text-[11px] leading-[1.5] text-[#9B887C]">
                        {selected.service.description}
                      </small>
                    )}

                    <small className="mt-0.5 text-[11px] leading-[1.5] text-[#2A2421]">
                      Acompte à verser pour retenir le créneau :{" "}
                      <strong>{DEPOSIT_AMOUNT}</strong> sur{" "}
                      <strong>{PAYMENT_PHONE_DISPLAY}</strong> (
                      <span className="inline-flex items-center gap-1 align-middle font-semibold">
                        <WaveLogo />
                        <span>Wave</span>
                      </span>{" "}
                      /{" "}
                      <span className="inline-flex items-center gap-1 align-middle font-semibold">
                        <OrangeMoneyLogo />
                        <span>Orange Money</span>
                      </span>
                      )
                    </small>
                  </div>

                  <span className="shrink-0 text-[14px] font-bold text-[#2A2421] sm:text-[13px]">
                    {selected.service.price}
                  </span>
                </div>
              )}
            </div>

            {/* DATE ET HEURE */}
            <div className="flex min-w-0 flex-col gap-[9px]">
              <label
                htmlFor="appointment"
                className="text-[11px] font-semibold tracking-[0.8px] text-[#514138] uppercase"
              >
                Date et heure souhaitées
              </label>

              <input
                id="appointment"
                type="datetime-local"
                value={appointment}
                onChange={(e) => setAppointment(e.target.value)}
                required
                className="h-[50px] w-full min-w-0 rounded-[12px] border border-[#EAE3DE] bg-[#FAF7F5] px-4 text-[14px] text-[#2A2421] accent-[#ead5ca] transition-all duration-200 outline-none placeholder:text-[#B4A79F] focus:border-[#ead5ca] focus:bg-white focus:shadow-[0_0_0_3px_rgba(234,213,202,0.35)] motion-reduce:transition-none"
              />
            </div>

            {/* BOUTON WHATSAPP */}
            <button
              type="submit"
              className="group mt-2 flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-3 rounded-[30px] border-none bg-[#ead5ca] px-5 py-[14px] text-[11px] font-bold tracking-[1px] text-[#2A2421] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#dfc3b4] hover:shadow-[0_7px_18px_rgba(234,213,202,0.45)] sm:text-[12px] motion-reduce:transition-none"
            >
              <span>Envoyer sur WhatsApp</span>

              <svg
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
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
            {whatsappUrls.length > 0 && (
              <div className="rounded-[14px] border border-[#EAE3DE] bg-[#FAF7F5] p-4 text-center">
                <p className="m-0 mb-3 text-[12px] leading-[1.6] text-[#2A2421]">
                  La réservation est prête. Après avoir envoyé le message au
                  premier contact, revenez ici pour l&apos;envoyer au deuxième.
                  Vous pouvez aussi utiliser ces liens si WhatsApp ne s&apos;est
                  pas ouvert automatiquement.
                </p>

                <div className="flex flex-col gap-2">
                  {whatsappUrls.map((item, index) => (
                    <a
                      key={item.number}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-[20px] bg-[#25D366] px-5 py-[11px] text-[12px] font-semibold text-white no-underline transition-opacity duration-200 hover:opacity-90 motion-reduce:transition-none"
                    >
                      Envoyer au {index === 0 ? "1er" : "2e"} WhatsApp
                    </a>
                  ))}
                </div>
              </div>
            )}
          </form>

          <div className="mt-[30px] flex items-center justify-center gap-3 text-[#B08D75]">
            <span className="text-[12px]">✦</span>
            <p
              className="m-0 text-[13px] italic text-[#987D6C]"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              Votre beauté, notre passion.
            </p>
            <span className="text-[12px]">✦</span>
          </div>
        </div>
      </div>
    </main>
  );
}
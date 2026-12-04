"use client";

import React from "react";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const whatsappLink =
    "https://wa.me/221776913230?text=" +
    encodeURIComponent(
      "Bonjour Secret Beauty & Spa, je souhaite obtenir des informations sur vos prestations."
    );

  const navigation = [
    { name: "Accueil", href: "#top" },
    { name: "À propos", href: "#about" },
    { name: "Nos prestations", href: "#services" },
    { name: "Nos tarifs", href: "#tarifs" },
    { name: "Avis clients", href: "#avis" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer
      id="footer"
      className="relative isolate w-full overflow-hidden bg-[#ead5ca] px-[23px] font-[Arial,Helvetica,sans-serif] text-black sm:px-[6%] [&_*]:motion-reduce:!animate-none [&_*]:motion-reduce:!transition-none"
    >
      {/* Cercle décoratif (remplace le ::before) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[250px] -top-[300px] -z-10 h-[500px] w-[500px] rounded-full border border-[#c7a47f]/25 shadow-[0_0_0_35px_rgba(199,164,127,0.05),0_0_0_70px_rgba(199,164,127,0.03)]"
      />

      <div className="mx-auto max-w-[1320px]">
        {/* MAIN */}
        <div className="grid grid-cols-1 gap-[43px] pb-[45px] pt-[55px] sm:grid-cols-2 sm:gap-x-[45px] sm:gap-y-[55px] sm:pb-[65px] sm:pt-[78px] min-[951px]:grid-cols-[1.3fr_0.7fr_1.1fr] min-[951px]:gap-[85px]">
          
          {/* BRAND ET INFORMATIONS */}
          <div className="min-w-0 max-w-full sm:max-w-[390px]">
            <a href="/" className="inline-flex items-center">
              <img
                src="/logoss.jpeg"
                alt="Secret Beauty & Spa"
                className="h-[75px] w-auto max-w-[190px] object-contain brightness-[1.08]"
              />
            </a>

            <div className="mt-[20px] font-[var(--font-playfair),Georgia,serif] text-[16px] font-medium tracking-[3px] text-black">
              SECRET BEAUTY <span className="italic text-[#bd806f]">&</span> SPA
            </div>

            <div className="my-[19px] h-[2px] w-[42px] bg-[#bd806f]" />

            <p className="m-0 max-w-full text-[12px] leading-[2] text-black sm:max-w-[340px]">
              Un univers dédié à votre beauté, votre bien-être et votre
              épanouissement. Prenez le temps de vous retrouver dans un cadre
              pensé pour votre détente.
            </p>

            <a
              href="https://www.instagram.com/secret_beauty__spa_?srtk=MWcwNzZwMG9sdzVocg=="
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[26px] inline-flex items-center gap-[11px] text-[11px] text-black no-underline transition-all duration-300 ease-in-out hover:translate-x-[4px] hover:text-[#bd806f]"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-[19px] w-[19px]">
                <rect
                  x="2"
                  y="2"
                  width="20"
                  height="20"
                  rx="5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <span>Suivez-nous sur Instagram</span>
            </a>
          </div>

          {/* NAVIGATION */}
          <div className="min-w-0 pt-0 sm:pt-[12px]">
            <h3 className="m-0 font-[var(--font-playfair),Georgia,serif] text-[22px] font-normal text-black sm:text-[23px]">
              Explorer
            </h3>
            <span className="mb-[28px] mt-[20px] block h-[2px] w-[35px] bg-[#bd806f]" />

            <nav className="flex flex-col items-start gap-[19px]">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="group flex w-full max-w-full items-center justify-between text-[12px] text-black no-underline transition-all duration-200 ease-in-out hover:pl-[5px] hover:text-[#bd806f] sm:max-w-[190px]"
                >
                  {item.name}
                  <span className="-translate-x-[5px] translate-y-[5px] text-[#bd806f] opacity-0 transition-all duration-200 ease-in-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100">
                    ↗
                  </span>
                </a>
              ))}
            </nav>
          </div>

          {/* CONTACT */}
          <div className="min-w-0 pt-0 sm:col-span-full sm:pt-[12px] min-[951px]:col-span-1">
            <h3 className="m-0 font-[var(--font-playfair),Georgia,serif] text-[22px] font-normal text-black sm:text-[23px]">
              Nos coordonnées
            </h3>
            <span className="mb-[28px] mt-[20px] block h-[2px] w-[35px] bg-[#bd806f]" />

            <div className="flex flex-col gap-[23px]">
              {/* WhatsApp / Téléphone */}
              <a
                href="tel:+221786346377"
                className="group flex min-w-0 items-center gap-[15px] text-black no-underline transition-all duration-300 ease-in-out"
              >
                <span className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full border border-black/15 bg-[#bd806f] text-white transition-all duration-300 ease-in-out group-hover:border-black group-hover:bg-black group-hover:text-[#ead5ca]">
                  <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
                    <path
                      d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a15 15 0 0 1-8-8l3-2-2-5Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="min-w-0">
                  <small className="mb-[6px] block text-[10px] text-black">
                    WhatsApp / Téléphone
                  </small>
                  <strong className="block break-words text-[12px] font-normal leading-[1.7] text-black">
                    +221 78 634 63 77
                  </strong>
                </span>
              </a>

              {/* Téléphone fixe */}
              <a
                href="tel:+221338210404"
                className="group flex min-w-0 items-center gap-[15px] text-black no-underline transition-all duration-300 ease-in-out"
              >
                <span className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full border border-black/15 bg-[#bd806f] text-white transition-all duration-300 ease-in-out group-hover:border-black group-hover:bg-black group-hover:text-[#ead5ca]">
                  <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
                    <path
                      d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a15 15 0 0 1-8-8l3-2-2-5Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="min-w-0">
                  <small className="mb-[6px] block text-[10px] text-black">
                    Téléphone fixe
                  </small>
                  <strong className="block break-words text-[12px] font-normal leading-[1.7] text-black">
                    +221 33 821 04 04
                  </strong>
                </span>
              </a>

              {/* Email */}
              <a
                href="mailto:secretbeautyspa136@gmail.com"
                className="group flex min-w-0 items-center gap-[15px] text-black no-underline transition-all duration-300 ease-in-out"
              >
                <span className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full border border-black/15 bg-[#bd806f] text-white transition-all duration-300 ease-in-out group-hover:border-black group-hover:bg-black group-hover:text-[#ead5ca]">
                  <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
                    <rect
                      x="3"
                      y="5"
                      width="18"
                      height="14"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="m4 7 8 6 8-6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="min-w-0">
                  <small className="mb-[6px] block text-[10px] text-black">
                    Adresse e-mail
                  </small>
                  <strong className="block [overflow-wrap:anywhere] text-[12px] font-normal leading-[1.7] text-black">
                    secretbeautyspa136@gmail.com
                  </strong>
                </span>
              </a>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[25px] inline-flex items-center gap-[10px] text-[10px] text-black no-underline transition-colors duration-300 ease-in-out hover:text-[#bd806f]"
            >
              <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#91a879] shadow-[0_0_0_4px_rgba(145,168,121,0.2)]" />
              Nous contacter pour une réservation
            </a>
          </div>
        </div>

        {/* SIGNATURE */}
        <div className="border-y border-black/15 py-[23px] text-center">
          <span className="font-[var(--font-playfair),Georgia,serif] text-[9px] tracking-[3px] text-[#bd806f] sm:text-[11px] sm:tracking-[5px]">
            BEAUTÉ · SÉRÉNITÉ · ÉLÉGANCE
          </span>
        </div>

        {/* COPYRIGHT */}
        <div className="flex flex-col items-start justify-between gap-[17px] py-[24px] text-[10px] text-black sm:flex-row sm:flex-wrap sm:items-center sm:gap-[18px] sm:py-[25px]">
          <p className="m-0 leading-[1.8]">
            © {year} <strong className="font-medium text-black">Secret Beauty & Spa</strong>.
            Tous droits réservés.
          </p>

          <a
            href="/politique-confidentialite"
            className="text-black no-underline transition-colors duration-200 hover:text-[#bd806f]"
          >
            Politique de confidentialité
          </a>

          <a
            href="#top"
            className="whitespace-nowrap text-black no-underline transition-colors duration-200 hover:text-[#bd806f]"
          >
            Retour en haut ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
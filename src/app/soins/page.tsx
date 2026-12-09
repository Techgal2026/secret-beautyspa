
"use client";

import React, { useState } from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import ReservationModal, {
  ServiceItem,
} from "../../components/ReservationModal";
import Link from "next/link";

import {
  WHATSAPP_NUMBER,
  serviceCategories,
} from "../data/services";

interface ServiceCategory {
  id: string;
  title: string;
  items?: ServiceItem[];
  subsections?: {
    subtitle: string;
    description?: string;
    items: ServiceItem[];
  }[];
}

// Génération automatique des identifiants des catégories
function generateCategoryId(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Récupération des catégories et prestations depuis data.ts
const servicesData: ServiceCategory[] = serviceCategories.map(
  (category) => ({
    id: generateCategoryId(category.title),
    title: category.title,

    subsections: category.groups.map((group) => ({
      subtitle: group.title,
      description: group.description,

      items: group.services.map((service) => ({
        name: service.name,
        price: service.price,
      })),
    })),
  })
);

// Création du lien WhatsApp
function buildWhatsAppUrl(
  item: ServiceItem,
  categoryTitle: string
): string {
  const message = `Bonjour Secret Beauty & Spa, je souhaite réserver le soin : ${item.name} — Tarif : ${item.price} (${categoryTitle}).`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}

export default function SpaBeautyMenuPage() {
  const [activeTab, setActiveTab] = useState<string>("all");

  // Gestion du modal de réservation
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] =
    useState<ServiceItem | null>(null);

  const handleOpenModal = (item?: ServiceItem) => {
    setSelectedService(item ?? null);
    setIsModalOpen(true);
  };

  // Filtrage des catégories
  const filteredCategories = servicesData.filter(
    (cat) => activeTab === "all" || cat.id === activeTab
  );

  // Affichage des prestations
  const renderServiceRows = (
    items: ServiceItem[],
    categoryTitle: string,
    keyPrefix: string
  ) => (
    <div style={styles.itemList}>
      {items.map((item, idx) => (
        <div
          key={`${keyPrefix}-${idx}`}
          className="service-item-row"
          style={styles.itemRow}
        >
          <div style={styles.itemInfo}>
            <span style={styles.itemName}>
              {item.name}
            </span>
          </div>

          <div style={styles.itemRightGroup}>
            <span style={styles.itemPrice}>
              {item.price}
            </span>

            <a
              href={buildWhatsAppUrl(item, categoryTitle)}
              target="_blank"
              rel="noopener noreferrer"
              className="soin-wa-btn"
              style={styles.soinReserveBtn}
            >
              Réserver soin
            </a>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <Navbar />

      <section style={styles.section}>
        <style>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .fade-in-up-section {
            animation: fadeInUp 0.8s ease-out forwards;
          }

          .service-item-row {
            transition: background-color 0.2s ease, transform 0.2s ease;
          }

          .service-item-row:hover {
            background-color: rgba(74, 59, 50, 0.12) !important;
            transform: translateX(3px);
          }

          .soin-wa-btn {
            transition: background-color 0.25s ease, transform 0.2s ease;
          }

          .soin-wa-btn:hover {
            background-color: #d7beae !important;
            transform: scale(1.03);
          }

          .card-button {
            transition: background-color 0.3s ease;
            cursor: pointer;
          }

          .card-button:hover {
            background-color: #d7beae !important;
          }

          .tab-button {
            transition: all 0.3s ease;
          }

          .tab-button:hover {
            background-color: #ead5ca;
            color: #4A3B32;
          }

          .services-grid-pricing {
            align-items: stretch;
          }

          .service-card {
            min-width: 0;
            height: 560px;
            display: flex;
            flex-direction: column;
          }

          .service-card-content {
            flex: 1;
            min-height: 0;
            overflow-y: auto;
            overflow-x: hidden;
            scrollbar-width: thin;
            scrollbar-color: #b59887 #ead5ca;
          }

          .service-card-content::-webkit-scrollbar {
            width: 6px;
          }

          .service-card-content::-webkit-scrollbar-thumb {
            background: #b59887;
            border-radius: 10px;
          }

          .service-card-footer {
            flex-shrink: 0;
            padding: 0 18px 18px;
            background-color: #ead5ca;
          }

          @media (max-width: 1024px) {
            .services-grid-pricing {
              grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            }
          }

          @media (max-width: 640px) {
            .services-grid-pricing {
              grid-template-columns: minmax(0, 1fr) !important;
            }

            .service-card {
              height: 480px;
            }
          }
        `}</style>

        <div className="fade-in-up-section">

          {/* En-tête */}
          <div style={styles.headerContainer}>
            <div style={styles.dividerWrapper}>
              <span style={styles.dividerLine} />

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="#795548"
                style={{ margin: "0 10px" }}
                aria-hidden="true"
              >
                <path d="M12 2C12 2 7 8 7 12C7 14.76 9.24 17 12 17C14.76 17 17 14.76 17 12C17 8 12 2 12 2ZM12 22C12 22 17 16 17 12" />
              </svg>

              <span style={styles.dividerLine} />
            </div>

            <h2 style={styles.mainTitle}>
              Secret Beauty & Spa
            </h2>

            <p style={styles.subHeaderText}>
              Consultez l&apos;ensemble de nos tarifs et
              offrez-vous une parenthèse de bien-être
              sur-mesure.
            </p>

            <div style={{ marginTop: "20px" }}>
              <button
                type="button"
                onClick={() => handleOpenModal()}
                style={styles.globalBookingBtn}
              >
                Faire une réservation personnalisée
              </button>
            </div>
          </div>

          {/* Filtres par catégorie */}
          <div style={styles.filterContainer}>
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className="tab-button"
              style={{
                ...styles.tabButton,
                ...(activeTab === "all"
                  ? styles.tabButtonActive
                  : styles.tabButtonInactive),
              }}
            >
              Tous les soins
            </button>

            {servicesData.map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className="tab-button"
                style={{
                  ...styles.tabButton,
                  ...(activeTab === cat.id
                    ? styles.tabButtonActive
                    : styles.tabButtonInactive),
                }}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Grille des cartes */}
          <div
            className="services-grid-pricing"
            style={styles.grid}
          >
            {filteredCategories.map((category) => (
              <div
                key={category.id}
                className="service-card"
                style={styles.card}
              >
                {/* En-tête de la carte */}
                <div style={styles.cardHeader}>
                  <h3 style={styles.cardCategoryTitle}>
                    {category.title}
                  </h3>
                </div>

                {/* Contenu de la carte */}
                <div
                  className="service-card-content"
                  style={styles.cardContent}
                >
                  {/* Services simples */}
                  {category.items &&
                    renderServiceRows(
                      category.items,
                      category.title,
                      `${category.id}-item`
                    )}

                  {/* Sous-sections */}
                  {category.subsections && (
                    <div style={styles.subsectionsWrapper}>
                      {category.subsections.map((sub, sIdx) => (
                        <div
                          key={`${category.id}-sub-${sIdx}`}
                          style={styles.subsectionBlock}
                        >
                          <h4 style={styles.subTitle}>
                            {sub.subtitle}
                          </h4>

                          {/* Description unique du groupe */}
                          {sub.description && (
                            <p
                              style={{
                                fontSize: "12px",
                                lineHeight: "1.8",
                                color: "#685347",
                                fontFamily: "sans-serif",
                                margin: "5px 0 10px",
                                textAlign: "justify",
                              }}
                            >
                              {sub.description}
                            </p>
                          )}

                          {renderServiceRows(
                            sub.items,
                            category.title,
                            `${category.id}-${sIdx}-item`
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Pied de la carte */}
                <div className="service-card-footer">
                  <div style={styles.buttonWrapper}>
                    <Link
                      href={`/reservation?categorie=${encodeURIComponent(
                        category.id
                      )}`}
                      className="card-button"
                      style={styles.cardButton}
                    >
                      RÉSERVER SOIN
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {/* Modal de réservation */}
      <ReservationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialSelectedService={selectedService}
      />
    </>
  );
}

// Styles de la page
const styles: {
  [key: string]: React.CSSProperties;
} = {
  section: {
    padding: "60px 15px",
    backgroundColor: "#ffffff",
    textAlign: "center",
    fontFamily: "'Playfair Display', Georgia, serif",
    color: "#4A3B32",
    maxWidth: "1250px",
    margin: "0 auto",
    boxSizing: "border-box",
    width: "100%",
  },

  headerContainer: {
    maxWidth: "700px",
    margin: "0 auto 30px auto",
  },

  dividerWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "15px",
  },

  dividerLine: {
    width: "35px",
    height: "1px",
    backgroundColor: "#A89284",
  },

  mainTitle: {
    fontSize: "30px",
    fontWeight: "600",
    lineHeight: "1.25",
    color: "#5B4A3E",
    margin: "0 0 8px 0",
  },

  subHeaderText: {
    fontSize: "14px",
    lineHeight: "1.7",
    color: "#6D5A4D",
    fontFamily: "sans-serif",
    margin: 0,
  },

  globalBookingBtn: {
    backgroundColor: "#ead5ca",
    color: "#4A3B32",
    border: "1px solid #d2b6a6",
    padding: "10px 20px",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
    letterSpacing: "0.5px",
  },

  filterContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "8px",
    marginBottom: "35px",
  },

  tabButton: {
    padding: "8px 14px",
    fontSize: "11px",
    letterSpacing: "0.5px",
    borderRadius: "18px",
    cursor: "pointer",
    fontFamily: "sans-serif",
    border: "1px solid #C8B5A6",
  },

  tabButtonActive: {
    backgroundColor: "#ead5ca",
    color: "#4A3B32",
    borderColor: "#d2b6a6",
    fontWeight: "600",
  },

  tabButtonInactive: {
    backgroundColor: "#ffffff",
    color: "#4A3B32",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "20px",
    marginBottom: "30px",
    textAlign: "left",
    width: "100%",
  },

  card: {
    display: "flex",
    flexDirection: "column",
    borderRadius: "4px",
    overflow: "hidden",
    boxShadow: "0 6px 15px rgba(0,0,0,0.06)",
    backgroundColor: "#ead5ca",
    border: "1px solid #dec3b4",
  },

  cardHeader: {
    flexShrink: 0,
    padding: "16px 18px 12px",
    borderBottom: "1px solid rgba(74, 59, 50, 0.14)",
    backgroundColor: "#ead5ca",
  },

  cardCategoryTitle: {
    fontSize: "18px",
    fontFamily: "'Playfair Display', Georgia, serif",
    fontWeight: "600",
    margin: 0,
    color: "#4A3B32",
  },

  cardContent: {
    padding: "15px 18px",
    color: "#4A3B32",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    boxSizing: "border-box",
  },

  subsectionsWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  subsectionBlock: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  subTitle: {
    fontSize: "12px",
    letterSpacing: "0.8px",
    textTransform: "uppercase",
    color: "#5C473B",
    margin: "3px 0 0 0",
    borderBottom: "1px dashed rgba(74, 59, 50, 0.25)",
    paddingBottom: "6px",
  },

  itemList: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    minWidth: 0,
  },

  itemRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    padding: "9px 10px",
    borderRadius: "4px",
    backgroundColor: "rgba(255, 255, 255, 0.45)",
  },

  itemInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "3px",
    flex: "1 1 auto",
    minWidth: 0,
  },

  itemName: {
    fontSize: "13px",
    color: "#3E3028",
    fontWeight: "500",
    fontFamily: "sans-serif",
  },

  itemRightGroup: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "5px",
    flexShrink: 0,
  },

  itemPrice: {
    fontSize: "12px",
    fontWeight: "bold",
    color: "#3E3028",
    fontFamily: "sans-serif",
    whiteSpace: "nowrap",
  },

  soinReserveBtn: {
    backgroundColor: "#ead5ca",
    color: "#4A3B32",
    padding: "4px 9px",
    fontSize: "10px",
    fontWeight: 700,
    fontFamily: "sans-serif",
    borderRadius: "10px",
    border: "1px solid #c5a694",
    textDecoration: "none",
    whiteSpace: "nowrap",
    display: "inline-block",
  },

  buttonWrapper: {
    display: "flex",
    justifyContent: "flex-end",
    paddingTop: "12px",
    borderTop: "1px solid rgba(74, 59, 50, 0.14)",
  },

  cardButton: {
    backgroundColor: "#ead5ca",
    color: "#4A3B32",
    padding: "9px 18px",
    fontSize: "10px",
    fontWeight: "700",
    letterSpacing: "1px",
    textTransform: "uppercase",
    borderRadius: "15px",
    border: "1px solid #c5a694",
  },
};

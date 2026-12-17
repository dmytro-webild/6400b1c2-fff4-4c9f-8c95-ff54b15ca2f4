import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import TeamCoverflowCards from "@/components/sections/team/TeamCoverflowCards";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="stack"
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="KURO STONE"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="01 / Intro"
          title="KURO STONE Sushi d'Exception"
          description="Une expérience culinaire où la précision rencontre le minimalisme japonais."
          primaryButton={{
            text: "Réserver une table",
            href: "https://wa.me/212679141106"
          }}
          secondaryButton={{
            text: "Découvrir le menu",
            href: "#gallery"
          }}
          scrollLabel="Faire défiler"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="01 / L'ESPRIT"
          title="Un sanctuaire de pierre et d'exception au cœur de Casablanca."
          description="Inspiré par les jardins zen du Japon, Kuro Stone célèbre l'art culinaire suprême où chaque création culinaire s'harmonise avec la pureté de la pierre naturelle."
          button={{
            text: "Notre carte",
            href: "#gallery"
          }}
          visionTag="02 / Vision"
          items={[
            {
              title: "PURETE"
            },
            {
              title: "HARMONIE"
            },
            {
              title: "PRECISION"
            }
          ]}
          line="✦ L'art pur de la gastronomie."
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="Nos Créations"
          title="Sélection de Saison"
          items={[
            {
              title: "Omakase",
              category: "Sashimi 850 DH",
              description: "Sélection exclusive du chef préparée avec les poissons les plus nobles du marché.",
              imageSrc: "https://img.b2bpic.net/free-photo/sushi-dish-asian-restaurant_23-2148195622.jpg",
              imageAlt: "Sushi dish at asian restaurant"
            },
            {
              title: "Nigiri",
              category: "Signature 600 DH",
              description: "Alliance subtile de tradition nipponne et de touches contemporaines au thon rouge.",
              imageSrc: "https://img.b2bpic.net/free-photo/sushi-rolls-with-yellow-red-caviar-wooden-board_114579-22086.jpg",
              imageAlt: "Sushi rolls with yellow and red caviar on a wooden board."
            },
            {
              title: "Maki",
              category: "Kuro 450 DH",
              description: "Rolls d'exception enveloppés d'algues fines et agrémentés de touches de caviar.",
              imageSrc: "https://img.b2bpic.net/free-photo/asian-dish-with-wasabi-soy-sauce_23-2148195605.jpg",
              imageAlt: "Asian dish with wasabi and soy sauce"
            },
            {
              title: "Plateau",
              category: "Prestige 1200 DH",
              description: "Voyage gustatif complet à travers nos spécialités gastronomiques les plus rares.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-kappa-maki-rolls-with-shake-maki-sashimi-sushi-with-chopsticks-stand_141793-13135.jpg",
              imageAlt: "Top view kappa maki rolls with shake maki and sashimi sushi with chopsticks on a stand"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="Menus Dégustation"
          title="L'art de l'Omakase"
          description="Découvrez nos formules gastronomiques façonnées selon l'arrivage quotidien de poissons nobles."
          items={[
            {
              title: "Découverte",
              description: "Une initiation raffinée aux saveurs emblématiques de notre maison.",
              price: "650 DH",
              period: "Par personne",
              specs: [
                {
                  label: "Service",
                  value: "5 services signatures"
                },
                {
                  label: "Accord",
                  value: "Thés rares & Sakés"
                },
                {
                  label: "Ambiance",
                  value: "Comptoir en pierre"
                },
                {
                  label: "Durée",
                  value: "1h30 d'expérience"
                }
              ],
              button: {
                text: "Nous contacter",
                href: "#contact"
              }
            },
            {
              title: "Signature",
              description: "L'expression ultime du savoir-faire de notre Chef sushiman.",
              price: "950 DH",
              period: "Par personne",
              specs: [
                {
                  label: "Service",
                  value: "8 services d'exception"
                },
                {
                  label: "Accord",
                  value: "Grandes cuvées & Sakés"
                },
                {
                  label: "Ambiance",
                  value: "Table panoramique"
                },
                {
                  label: "Durée",
                  value: "2h00 d'expérience"
                }
              ],
              button: {
                text: "Nous contacter",
                href: "#contact"
              }
            },
            {
              title: "Kuro Prestige",
              description: "Le parcours culinaire sur mesure avec pièces rares et caviar.",
              price: "1400 DH",
              period: "Par personne",
              specs: [
                {
                  label: "Service",
                  value: "12 créations privées"
                },
                {
                  label: "Accord",
                  value: "Sélection sommelier"
                },
                {
                  label: "Ambiance",
                  value: "Salon privé Kuro"
                },
                {
                  label: "Durée",
                  value: "2h30 d'expérience"
                }
              ],
              button: {
                text: "Nous contacter",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamCoverflowCards" data-webild-section-id="TeamCoverflowCards-1" data-section="team" className="relative z-[45]">
        <TeamCoverflowCards
          tag="05 / NOS MAÎTRES"
          title="L'esprit derrière Kuro Stone"
          subline="L'excellence culinaire japonaise."
          items={[
            {
              name: "Kenji Sato",
              role: "Chef Exécutif",
              imageSrc: "https://img.b2bpic.net/free-photo/cook-cuts-salmon-into-slices_140725-4385.jpg",
              imageAlt: "Cook cuts salmon into a slices"
            },
            {
              name: "Akira Tanaka",
              role: "Maître Sushi",
              imageSrc: "https://img.b2bpic.net/free-photo/chef-preparing-recipe_23-2148145562.jpg",
              imageAlt: "Chef preparing a recipe"
            },
            {
              name: "Yumi Endo",
              role: "Sommelière de Saké",
              imageSrc: "https://img.b2bpic.net/free-photo/sommelier-tasting-red-wine-close-up-portrait-elegant-woman-with-red-lips-lady-holding-glass-with-red-wine-looking-camera_1157-42117.jpg",
              imageAlt: "Sommelier tasting red wine. Close up portrait of elegant woman with red lips. Lady holding glass with red wine and looking at camera."
            },
            {
              name: "Sarah Bernard",
              role: "Directrice de Salle",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-positive-woman-black-shirt-posing-white-background-high-quality-photo_114579-61008.jpg",
              imageAlt: "Portrait of positive woman in black shirt posing on white background. High quality photo"
            },
            {
              name: "Hugo Garnier",
              role: "Maître d'Hôtel",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-successful-businessman-standing-restaurant-with-crossed-arm_23-2147955259.jpg",
              imageAlt: "Portrait of a happy successful businessman standing in restaurant with crossed arm"
            },
            {
              name: "Manon Moreau",
              role: "Chef Pâtissière",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-young-chef-decorating-delicious-dessert_23-2147863806.jpg",
              imageAlt: "Handsome young chef decorating delicious dessert"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="EXPÉRIENCE"
          title="Ils ont voyagé chez nous"
          items={[
            {
              quote: "Une expérience gastronomique inoubliable. Les sushis au caviar sur plaque de schiste brut sont d'une finesse rare à Casablanca.",
              name: "Julie Laurent",
              role: "Cliente habituée",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-person-eating-sushi_23-2151345038.jpg",
              imageAlt: "Close up on person eating sushi"
            },
            {
              quote: "Le décor minimaliste en pierre noire et les créations du chef créent une vraie magie. L'Omakase est tout simplement remarquable.",
              name: "Thomas Roux",
              role: "Amateur de gastronomie",
              imageSrc: "https://img.b2bpic.net/free-photo/couple-having-dinner-restaurant_23-2148018793.jpg",
              imageAlt: "Couple having dinner at a restaurant"
            },
            {
              quote: "Un voyage d'exception entre textures minérales et saveurs japonaises. Le service attentionné rend chaque moment précieux.",
              name: "Nicolas Girard",
              role: "Gastronome, Casablanca",
              imageSrc: "https://img.b2bpic.net/free-photo/attractive-woman-restaurant_23-2147670261.jpg",
              imageAlt: "Attractive woman in restaurant"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Réservez votre expérience"
          fields={[
            {
              name: "fullName",
              label: "Nom complet",
              placeholder: "Votre nom et prénom",
              required: true
            },
            {
              name: "email",
              label: "Adresse e-mail",
              type: "email",
              placeholder: "contact@kurostone.ma",
              required: true
            },
            {
              name: "phone",
              label: "Téléphone",
              type: "tel",
              placeholder: "+212 679 141 106",
              required: true
            },
            {
              name: "message",
              label: "Demande spéciale",
              type: "textarea",
              placeholder: "Date, heure souhaitée ou contraintes alimentaires",
              required: false
            }
          ]}
          servicesLabel="Expérience"
          services={[
            "Omakase",
            "Table Privée",
            "Dégustation",
            "Événement"
          ]}
          button={{
            text: "Envoyer"
          }}
          successText="Message transmis avec succès"
          sendingText="Envoi en cours..."
          errorText="Une erreur est survenue"
        />
      </div>
    </>
  );
}

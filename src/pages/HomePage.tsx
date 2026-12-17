import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import TeamCoverflowCards from "@/components/sections/team/TeamCoverflowCards";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";
import { useLanguage } from "@/utils/LanguageContext";

export default function HomePage() {
  const { t, language } = useLanguage();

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
          key={`hero-${language}`}
          tag={t("hero.tag")}
          title={t("hero.title")}
          description={t("hero.description")}
          primaryButton={{
            text: t("hero.btn.reserve"),
            href: "https://wa.me/212679141106"
          }}
          secondaryButton={{
            text: t("hero.btn.menu"),
            href: "#gallery"
          }}
          scrollLabel={t("hero.scroll")}
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          key={`about-${language}`}
          tag={t("about.tag")}
          title={t("about.title")}
          description={t("about.description")}
          button={{
            text: t("about.button"),
            href: "#gallery"
          }}
          visionTag={t("about.visionTag")}
          items={[
            {
              title: t("about.purety")
            },
            {
              title: t("about.harmony")
            },
            {
              title: t("about.precision")
            }
          ]}
          line={t("about.line")}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          key={`gallery-${language}`}
          label={t("gallery.label")}
          title={t("gallery.title")}
          items={[
            {
              title: t("gallery.item1.title"),
              category: t("gallery.item1.category"),
              description: t("gallery.item1.desc"),
              imageSrc: "https://img.b2bpic.net/free-photo/sushi-dish-asian-restaurant_23-2148195622.jpg",
              imageAlt: "Sushi dish at asian restaurant"
            },
            {
              title: t("gallery.item2.title"),
              category: t("gallery.item2.category"),
              description: t("gallery.item2.desc"),
              imageSrc: "https://img.b2bpic.net/free-photo/sushi-rolls-with-yellow-red-caviar-wooden-board_114579-22086.jpg",
              imageAlt: "Sushi rolls with yellow and red caviar on a wooden board."
            },
            {
              title: t("gallery.item3.title"),
              category: t("gallery.item3.category"),
              description: t("gallery.item3.desc"),
              imageSrc: "https://img.b2bpic.net/free-photo/asian-dish-with-wasabi-soy-sauce_23-2148195605.jpg",
              imageAlt: "Asian dish with wasabi and soy sauce"
            },
            {
              title: t("gallery.item4.title"),
              category: t("gallery.item4.category"),
              description: t("gallery.item4.desc"),
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-kappa-maki-rolls-with-shake-maki-sashimi-sushi-with-chopsticks-stand_141793-13135.jpg",
              imageAlt: "Top view kappa maki rolls with shake maki and sashimi sushi with chopsticks on a stand"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          key={`pricing-${language}`}
          tag={t("pricing.tag")}
          title={t("pricing.title")}
          description={t("pricing.description")}
          items={[
            {
              title: t("pricing.plan1.title"),
              description: t("pricing.plan1.desc"),
              price: "650 DH",
              period: t("pricing.perPerson"),
              specs: [
                {
                  label: t("pricing.plan1.spec1.label"),
                  value: t("pricing.plan1.spec1.val")
                },
                {
                  label: t("pricing.plan1.spec2.label"),
                  value: t("pricing.plan1.spec2.val")
                },
                {
                  label: t("pricing.plan1.spec3.label"),
                  value: t("pricing.plan1.spec3.val")
                },
                {
                  label: t("pricing.plan1.spec4.label"),
                  value: t("pricing.plan1.spec4.val")
                }
              ],
              button: {
                text: t("pricing.contactBtn"),
                href: "#contact"
              }
            },
            {
              title: t("pricing.plan2.title"),
              description: t("pricing.plan2.desc"),
              price: "950 DH",
              period: t("pricing.perPerson"),
              specs: [
                {
                  label: t("pricing.plan2.spec1.label"),
                  value: t("pricing.plan2.spec1.val")
                },
                {
                  label: t("pricing.plan2.spec2.label"),
                  value: t("pricing.plan2.spec2.val")
                },
                {
                  label: t("pricing.plan2.spec3.label"),
                  value: t("pricing.plan2.spec3.val")
                },
                {
                  label: t("pricing.plan2.spec4.label"),
                  value: t("pricing.plan2.spec4.val")
                }
              ],
              button: {
                text: t("pricing.contactBtn"),
                href: "#contact"
              }
            },
            {
              title: t("pricing.plan3.title"),
              description: t("pricing.plan3.desc"),
              price: "1400 DH",
              period: t("pricing.perPerson"),
              specs: [
                {
                  label: t("pricing.plan3.spec1.label"),
                  value: t("pricing.plan3.spec1.val")
                },
                {
                  label: t("pricing.plan3.spec2.label"),
                  value: t("pricing.plan3.spec2.val")
                },
                {
                  label: t("pricing.plan3.spec3.label"),
                  value: t("pricing.plan3.spec3.val")
                },
                {
                  label: t("pricing.plan3.spec4.label"),
                  value: t("pricing.plan3.spec4.val")
                }
              ],
              button: {
                text: t("pricing.contactBtn"),
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamCoverflowCards" data-webild-section-id="TeamCoverflowCards-1" data-section="team" className="relative z-[45]">
        <TeamCoverflowCards
          key={`team-${language}`}
          tag={t("team.tag")}
          title={t("team.title")}
          subline={t("team.subline")}
          items={[
            {
              name: "Kenji Sato",
              role: t("team.member1.role"),
              imageSrc: "https://img.b2bpic.net/free-photo/cook-cuts-salmon-into-slices_140725-4385.jpg",
              imageAlt: "Cook cuts salmon into a slices"
            },
            {
              name: "Akira Tanaka",
              role: t("team.member2.role"),
              imageSrc: "https://img.b2bpic.net/free-photo/chef-preparing-recipe_23-2148145562.jpg",
              imageAlt: "Chef preparing a recipe"
            },
            {
              name: "Yumi Endo",
              role: t("team.member3.role"),
              imageSrc: "https://img.b2bpic.net/free-photo/sommelier-tasting-red-wine-close-up-portrait-elegant-woman-with-red-lips-lady-holding-glass-with-red-wine-looking-camera_1157-42117.jpg",
              imageAlt: "Sommelier tasting red wine. Close up portrait of elegant woman with red lips. Lady holding glass with red wine and looking at camera."
            },
            {
              name: "Sarah Bernard",
              role: t("team.member4.role"),
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-positive-woman-black-shirt-posing-white-background-high-quality-photo_114579-61008.jpg",
              imageAlt: "Portrait of positive woman in black shirt posing on white background. High quality photo"
            },
            {
              name: "Hugo Garnier",
              role: t("team.member5.role"),
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-successful-businessman-standing-restaurant-with-crossed-arm_23-2147955259.jpg",
              imageAlt: "Portrait of a happy successful businessman standing in restaurant with crossed arm"
            },
            {
              name: "Manon Moreau",
              role: t("team.member6.role"),
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-young-chef-decorating-delicious-dessert_23-2147863806.jpg",
              imageAlt: "Handsome young chef decorating delicious dessert"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          key={`testimonial-${language}`}
          label={t("testimonial.label")}
          title={t("testimonial.title")}
          items={[
            {
              quote: t("testimonial.q1.quote"),
              name: "Julie Laurent",
              role: t("testimonial.q1.role"),
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-person-eating-sushi_23-2151345038.jpg",
              imageAlt: "Close up on person eating sushi"
            },
            {
              quote: t("testimonial.q2.quote"),
              name: "Thomas Roux",
              role: t("testimonial.q2.role"),
              imageSrc: "https://img.b2bpic.net/free-photo/couple-having-dinner-restaurant_23-2148018793.jpg",
              imageAlt: "Couple having dinner at a restaurant"
            },
            {
              quote: t("testimonial.q3.quote"),
              name: "Nicolas Girard",
              role: t("testimonial.q3.role"),
              imageSrc: "https://img.b2bpic.net/free-photo/attractive-woman-restaurant_23-2147670261.jpg",
              imageAlt: "Attractive woman in restaurant"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          key={`contact-${language}`}
          title={t("contact.title")}
          fields={[
            {
              name: "fullName",
              label: t("contact.nameLabel"),
              placeholder: t("contact.namePlaceholder"),
              required: true
            },
            {
              name: "email",
              label: t("contact.emailLabel"),
              type: "email",
              placeholder: "contact@kurostone.ma",
              required: true
            },
            {
              name: "phone",
              label: t("contact.phoneLabel"),
              type: "tel",
              placeholder: "+212 679 141 106",
              required: true
            },
            {
              name: "message",
              label: t("contact.messageLabel"),
              type: "textarea",
              placeholder: t("contact.messagePlaceholder"),
              required: false
            }
          ]}
          servicesLabel={t("contact.servicesLabel")}
          services={[
            t("contact.service1"),
            t("contact.service2"),
            t("contact.service3"),
            t("contact.service4")
          ]}
          button={{
            text: t("contact.submit")
          }}
          successText={t("contact.success")}
          sendingText={t("contact.sending")}
          errorText={t("contact.error")}
        />
      </div>
    </>
  );
}

import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";
import { useLanguage } from "@/utils/LanguageContext";

export default function Layout() {
  const { t } = useLanguage();

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="KURO STONE"
          navItems={[
            {
              name: t("nav.about"),
              href: "#about"
            },
            {
              name: t("nav.gallery"),
              href: "#gallery"
            },
            {
              name: t("nav.pricing"),
              href: "#pricing"
            },
            {
              name: t("nav.team"),
              href: "#team"
            },
            {
              name: t("nav.contact"),
              href: "#contact"
            }
          ]}
          contact={{
            text: "+212 679 141 106",
            href: "https://wa.me/212679141106"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="KURO STONE"
          links={[
            {
              text: t("footer.legal"),
              href: "#"
            },
            {
              text: t("footer.privacy"),
              href: "#"
            }
          ]}
          tagline={t("footer.tagline")}
          copyright={t("footer.copyright")}
        />
      </footer>
    </div>
  );
}

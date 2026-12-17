import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="KURO STONE"
          navItems={[
            {
              name: "L'Esprit",
              href: "#about"
            },
            {
              name: "La Carte",
              href: "#gallery"
            },
            {
              name: "Dégustation",
              href: "#pricing"
            },
            {
              name: "Membres",
              href: "#team"
            },
            {
              name: "Contact",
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
              text: "Mentions Légales",
              href: "#"
            },
            {
              text: "Politique de confidentialité",
              href: "#"
            }
          ]}
          tagline="L'excellence du sushi japonais dans un écrin de pierre et d'élégance à Casablanca."
          copyright="© 2026 KURO STONE. Tous droits réservés."
        />
      </footer>
    </div>
  );
}

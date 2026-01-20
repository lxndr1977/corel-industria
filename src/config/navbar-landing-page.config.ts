// navbar.config.ts
// Configurações globais da navbar

export interface MenuItem {
  label: string;
  href: string;
  submenu?: MenuItem[];
}

export interface NavbarConfig {
  logo: {
    src: string;
    alt: string;
    href: string;
  };
  menuItems: MenuItem[];
  ctaButton: {
    text: string;
    href: string;
  };
  scrollThreshold: number;
}

export const navbarConfig: NavbarConfig = {
  logo: {
    src: "/logo-corel-comercio-de-resinas.svg",
    alt: "Logo",
    href: "/"
  },
  menuItems: [
    {
      label: "Sobre a Corel",
      href: "#sobre"
    },
    {
      label: "Diferenciais",
      href: "#diferenciais"
    },
    {
      label: "Contato",
      href: "#contato"
    }
  ],
  ctaButton: {
    text: "Fale conosco",
    href: "https://wa.me/5551997953012?text=Ol%C3%A1,%20tudo%20bem?%20Quero%20falar%20com%20um%20vendedor%20especializado%20sobre%20resinas%20para%20a%20ind%C3%BAstria."
  },
  scrollThreshold: 100
};

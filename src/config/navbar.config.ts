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
      label: "Segmentos",
      href: "/segmentos",
      submenu: [
         {
          label: "Abrasivos",
          href: "/#abrasivos"
        },
        {
          label: "Adesivos, Brindes e Acessórios", 
          href: "/#adesivos-e-brindes"
        },
        {
          label: "Aeromodelismo",
          href: "/#aeromodelismo"
        },
        {
          label: "Artesanato",
          href: "/#artesanato"
        },
        {
          label: "Automotivo",
          href: "/#automotivo"
        },
        {
          label: "Construção Civil",
          href: "/#construcao-civil"
        },
        {
          label: "Cutelaria",
          href: "/#cutelaria"
        },
        {
          label: "Eletrônicos",
          href: "/#eletronicos"
        },
        {
          label: "Ferramentas",
          href: "/#ferramentas"
        },
        {
          label: "Iluminação",
          href: "/#iluminacao"
        },
        {
          label: "Mármores e Granitos",
          href: "/#marmores-e-granitos"
        },
        {
          label: "Mesas e Tábuas Resinadas",
          href: "/#mesas-e-tabuas-resinadas"
        },
        {
          label: "Naval e Náutico",
          href: "/#naval-e-nautico"
        },
        {
          label: "Pigmentos",
          href: "/#pigmentos"
        },
        {
          label: "Silicones para Moldes",
          href: "/#silicones-para-moldes"
        },
        {
          label: "Tinta Epóxi",
          href: "/#tinta-epoxi"
        }
      ]
    },
    {
      label: "Sobre",
      href: "/#sobre"
    },
    {
      label: "Diferenciais",
      href: "/#diferenciais"
    },
    {
      label: "Contato",
      href: "/#contato"
    }
  ],
  ctaButton: {
    text: "Fale conosco",
    href: "https://wa.me/5551996405423?text=Ol%C3%A1,%20tudo%20bem?%20Quero%20falar%20com%20um%20vendedor%20especializado%20sobre%20resinas%20para%20a%20ind%C3%BAstria."
  },
  scrollThreshold: 100
};

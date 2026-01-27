import Image1 from '../assets/images/encapsulamento-eletronico.jpg';
import Image2 from '../assets/images/marmores-e-granitos.jpg';
import Image3 from '../assets/images/nautica.jpg';
import Image4 from '../assets/images/adesivos.jpg';
import Image6 from '../assets/images/construcao.jpg';
import Image7 from '../assets/images/automotivo.jpg'
import Image8 from '../assets/images/abrasivos.jpg'
import Image9 from '../assets/images/ferramentas.jpg'
import Image10 from '../assets/images/aeromodelismo.jpg'
import Image11 from '../assets/images/iluminacao.jpg'
import Image12 from '../assets/images/moldes.jpg'
import Image13 from '../assets/images/tinta-epoxi.jpg'
import Image14 from '../assets/images/pigmentos.jpg'
import Image15 from '../assets/images/artesanato.jpg'
import Image16 from '../assets/images/cutelaria.jpg'
import Image17 from '../assets/images/mesa-resinada.jpg'

export interface Product {
  name: string;
  slug: string;
}

export interface Segment {
  id: number;
  title: string;
  description: string;
  img: ImageMetadata;
  slug: string;
  products: Product[];
}

export interface SegmentsConfig {
  subtitle: string;
  title: string;
  description: string;
  segments: Segment[];
  buttonText: string;
  whatsappUrl: string;
}

export const segmentsConfig: SegmentsConfig = {
  subtitle: 'Segmentos de Atuação',
  title: 'Principais Segmentos Atendidos',
  description: 'Oferecemos produtos que atendem a diferentes segmentos da indústria, garantindo qualidade e eficácia para cada tipo de aplicação.',
  buttonText: 'Fale com vendedor',
  whatsappUrl: 'https://wa.me/5551996405423?text=Ol%C3%A1,%20tudo%20bem?%20Quero%20falar%20com%20um%20vendedor%20especializado%20sobre%20resinas%20para%20a%20ind%C3%BAstria.',
  segments: [
    {
      id: 1,
      title: 'Eletrônicos',
      description: 'Resinas para encapsulamento eletrônico: ideais para proteger componentes, nossas resinas garantem resistência mecânica e química, além de proteção eficaz contra umidade e condições adversas.',
      img: Image1,
      slug: 'eletronicos',
      products: [
        {
          name: 'Resinas epóxi',
          slug: '#'
        },
        {
          name: 'Resinas de poliuretano',
          slug: '#'
        },
        {
          name: 'Silicones para encapsulamento',
          slug: '/eletronicos/silicone-encapsulamento-eletronico'
        }
      ]
    },
    {
      id: 2,
      title: 'Mármores e Granitos',
      description: 'Nossas resinas formuladas especialmente para aplicação em mármores e granitos são projetadas para oferecer desempenho excepcional em diversos processos.',
      img: Image2,
      slug: 'marmores-e-granitos',
      products: [
        {
          name: 'Adesivos para colagens e restauração de peças',
          slug: '#'
        },
        {
          name: 'Resinas para laminação',
          slug: '#'
        },
        {
          name: 'Resinas para preenchimento de fissuras em pedras',
          slug: '#'
        }
      ]
    },
    {
      id: 3,
      title: 'Construção Civil',
      description: 'Nossas resinas para uso na construção civil garantem proteção eficaz e resultados duradouros, seja na aplicação em pisos, impermeabilização ou recuperação estrutural.',
      img: Image6,
      slug: 'construcao-civil',
      products: [
        {
          name: 'Piso autonivelante',
          slug: '#'
        },
        {
          name: 'Piso industrial',
          slug: '#'
        },
        {
          name: 'Porcelanato líquido',
          slug: '#'
        },
        {
          name: 'Resinas para impermeabilização e recuperação estrutural',
          slug: '#'
        }
      ]
    },
    {
      id: 4,
      title: 'Automotivo',
      description: 'Adesivos e resinas para o setor automotivo: soluções de alta aderência e resistência para diversas aplicações, otimizando o desempenho e a durabilidade dos seus projetos.',
      img: Image7,
      slug: 'automotivo',
      products: [
        {
          name: 'Adesivos para colagens de peças plásticas e metálicas',
          slug: '#'
        },
        {
          name: 'Adesivos para colagens de espelhos',
          slug: '#'
        },
        {
          name: 'Resinas para colagens implementos agrícolas',
          slug: '#'
        },
        {
          name: 'Resinas para vedação e colagens de lanternas',
          slug: '#'
        }
      ]
    },
    {
      id: 5,
      title: 'Adesivos, Brindes e Acessórios',
      description: 'Resinas epóxi rígidas e flexíveis, ideais para uma variedade de aplicações, incluindo bijuterias, adesivos, etiquetas, brindes e artigos decorativos. ',
      img: Image4,
      slug: 'adesivos-e-brindes',
      products: [
        {
          name: 'Resinas epóxi para etiquetas e adesivos',
          slug: '#'
        },
        {
          name: 'Resinas epóxi rígida e flexível para etiquetas e adesivos',
          slug: '#'
        },
        {
          name: 'Resinas poliuretano para etiquetas e adesivos',
          slug: '#'
        }
      ]
    },
    {
      id: 6,
      title: 'Naval e Náutico',
      description: 'Oferecemos resinas epóxi de alta resistência, flexibilidade e leveza, perfeitas para reparos, laminação e fabricação de peças técnicas para barcos e pranchas de surf.',
      img: Image3,
      slug: 'naval-e-nautico',
      products: [
        {
          name: 'Resinas para laminação e reparos de barcos',
          slug: '#'
        },
        {
          name: 'Resinas para laminação e reparo de pranchas de surf',
          slug: '#'
        },
        {
          name: 'Resinas poliéster para Laminação',
          slug: '#'
        },
        {
          name: 'Tecidos de fibra de vidro para laminação',
          slug: '#'
        },
        {
          name: 'Resinas para peças técnicas',
          slug: '#'
        }
      ]
    },
    {
      id: 7,
      title: 'Abrasivos',
      description: 'Nossas resinas são desenvolvidas para proporcionar alta performance e durabilidade na colagem de lixas, garantindo que as superfícies abrasivas permaneçam resistentes e duradouras, mesmo nas condições mais exigentes.',
      img: Image8,
      slug: 'abrasivos',
      products: [
        {
          name: 'Resinas para colagem de lixas rotativas',
          slug: '#'
        }
      ]
    },
    {
      id: 8,
      title: 'Ferramentas',
      description: 'Resinas de alta resistência e durabilidade para colagem de cabos e acabamento de ferramentas, com fórmulas avançadas que garantem uma fixação confiável em diversos materiais.',
      img: Image9,
      slug: 'ferramentas',
      products: [
        {
          name: 'Resinas para colagem de cabos',
          slug: '#'
        },
        {
          name: 'Resinas para acabamento de ferramentas',
          slug: '#'
        }
      ]
    },
    {
      id: 9,
      title: 'Aeromodelismo',
      description: 'Desenvolvemos produtos específicos que garantem colagens precisas e a fabricação de peças técnicas, assegurando o desempenho máximo em cada projeto de aeromodelismo.',
      img: Image10,
      slug: 'aeromodelismo',
      products: [
        {
          name: 'Adesivos para colagens especiais',
          slug: '#'
        },
        {
          name: 'Resinas para peças técnicas',
          slug: '#'
        }
      ]
    },
    {
      id: 10,
      title: 'Iluminação',
      description: 'Oferecemos resinas PU especialmente desenvolvidas para a encapsulação de fitas de LED e sistemas de iluminação, proporcionando proteção e durabilidade.',
      img: Image11,
      slug: 'iluminacao',
      products: [
        {
          name: 'Resinas poliuretano para fitas de led',
          slug: '#'
        },
        {
          name: 'Resinas para encapsulamento',
          slug: '#'
        }
      ]
    },
    {
      id: 11,
      title: 'Silicones para Moldes',
      description: 'Nossas soluções oferecem excelente flexibilidade e resistência, permitindo a criação de moldes de silicone com reprodução detalhada e precisa.',
      img: Image12,
      slug: 'silicone-para-moldes',
      products: [
        {
          name: 'Silicones de platina para moldes',
          slug: '#'
        },
        {
          name: 'Silicones para moldes de artesanato, cerâmica, cutelaria, etc.',
          slug: '#'
        }
      ]
    },
    {
      id: 12,
      title: 'Tinta Epóxi',
      description: 'Nossa linha de resinas epóxi é especialmente formulada para a indústria de fabricação de tintas, garantindo alta resistência e durabilidade em diversas aplicações.',
      img: Image13,
      slug: 'tinta-epoxi',
      products: [
        {
          name: 'Aceleradores',
          slug: '#'
        },
        {
          name: 'Aditivos',
          slug: '#'
        },
        {
          name: 'Alastrante',
          slug: '#'
        },
        {
          name: 'Anti-bolhas',
          slug: '#'
        },
        {
          name: 'Diluidores',
          slug: '#'
        },
        {
          name: 'Resinas epóxi e endurecedores',
          slug: '#'
        }
      ]
    },
    {
      id: 13,
      title: 'Pigmentos',
      description: 'Ampla linha de pigmentos com diversas cores e efeitos especiais para um acabamento diferenciado.',
      img: Image14,
      slug: 'pigmentos',
      products: [
        {
          name: 'Corantes Líquidos Translúcidos',
          slug: '#'
        },
        {
          name: 'Pastas Corantes (cores sólidas)',
          slug: '#'
        },
        {
          name: 'Perolados em Pasta',
          slug: '#'
        },
        {
          name: 'Perolados em Pó',
          slug: '#'
        },
        {
          name: 'Metálicos em Pasta',
          slug: '#'
        },
        {
          name: 'Metálicos em Pó',
          slug: '#'
        },
        {
          name: 'Fluorescentes em Pasta',
          slug: '#'
        },
        {
          name: 'Fluorescentes em Pó',
          slug: '#'
        },
        {
          name: 'Fosforescentes em Pó',
          slug: '#'
        },
        {
          name: 'Glitters',
          slug: '#'
        }
      ]
    },
    {
      id: 14,
      title: 'Artesanato',
      description: 'Resinas para a criação de diversas peças, sendo recomendadas para: produção de arte e brindes personalizados, criação de chaveiros, dominós e pequenos objetos artesanais, personalização de espelhos, confecção de bijuterias e biojóias, fabricação de relógios com acabamento em resina e muito mais.',
      img: Image15,
      slug: 'artesanato',
      products: [
        {
          name: 'Resinas Epóxi',
          slug: '#'
        },
        {
          name: 'Resinas Poliéster',
          slug: '#'
        },
        {
          name: 'Resina de Cura UV CR Floral Immerse',
          slug: '#'
        },
        {
          name: 'Resina de Cura UV CR Doming',
          slug: '#'
        },
        {
          name: 'Resina de Cura UV Corel Fast (colagem)',
          slug: '#'
        },
        {
          name: 'Pigmentos',
          slug: '#'
        },
        {
          name: 'Acessórios e EPIs',
          slug: '#'
        }
      ]
    },
    {
      id: 15,
      title: 'Cutelaria',
      description: 'Resinas,com excelente aderência, acabamento e resistência',
      img: Image16,
      slug: 'cutelaria',
      products: [
        {
          name: 'Resinas para confecção de cabos',
          slug: '#'
        },
        {
          name: 'Resinas para confecção de blocos híbridos',
          slug: '#'
        },
        {
          name: 'Resinas para colagem de cabos',
          slug: '#'
        },
        {
          name: 'Pigmentos',
          slug: '#'
        },
        {
          name: 'Acessórios',
          slug: '#'
        }
      ]
    },
    {
      id: 16,
      title: 'Mesas e Tábuas Resinadas',
      description: 'Produtos desenvolvidos para mesas resinadas (River Table) e tábuas.',
      img: Image17,
      slug: 'mesas-e-tabuas-resinadas',
      products: [
        {
          name: 'Resinas para River Table (preenchimento)',
          slug: '#'
        },
        {
          name: 'Resinas para River Table (laminação da superfície)',
          slug: '#'
        },
        {
          name: 'Resinas para tábua (preenchimento de canaletas e fendas)',
          slug: '#'
        },
        {
          name: 'Resinas para tábua (laminação da superfície)',
          slug: '#'
        },
        {
          name: 'Pigmentos',
          slug: '#'
        },
        {
          name: 'Acessórios e EPIs',
          slug: '#'
        }
      ]
    }
  ]
};
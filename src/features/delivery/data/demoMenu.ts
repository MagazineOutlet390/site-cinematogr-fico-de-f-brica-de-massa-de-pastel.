import { MenuCategory, MenuItem } from '../types/delivery';

export const DEMO_CATEGORIES: MenuCategory[] = [
  {
    id: 'pasteis-tradicionais',
    label: 'Pastéis tradicionais',
    description: 'Clássicos crocantes fritos na hora (itens demonstrativos).',
  },
  {
    id: 'pasteis-especiais',
    label: 'Pastéis especiais',
    description: 'Combinações caprichadas com massa sequinha e crocante.',
  },
  {
    id: 'pasteis-doces',
    label: 'Pastéis doces',
    description: 'Opções doces para finalizar o pedido.',
  },
  {
    id: 'pao-de-queijo',
    label: 'Pão de queijo',
    description: 'Porções assadas na hora.',
  },
  {
    id: 'bebidas',
    label: 'Bebidas',
    description: 'Refrigerantes e sucos gelados.',
  },
  {
    id: 'combos',
    label: 'Combos',
    description: 'Sugestões combinadas para refeição prática.',
  },
];

export const DEMO_MENU_ITEMS: MenuItem[] = [
  {
    id: 'pastel-carne',
    categoryId: 'pasteis-tradicionais',
    name: 'Pastel de Carne',
    description:
      'Massa tradicional dourada e sequinha com recheio de carne temperada e azeitona (produto demonstrativo).',
    priceCents: 1200,
    imageUrl: '/images/pastelaria/pastel-carne.webp',
    imageWidth: 640,
    imageHeight: 640,
    available: true,
    featured: true,
    isDemoItem: true,
    customizationGroups: [
      {
        id: 'carne-adicionais',
        title: 'Adicionais opcionais',
        type: 'multiple',
        required: false,
        maxSelections: 3,
        options: [
          { id: 'add-queijo', label: 'Queijo muçarela extra', priceCents: 350 },
          { id: 'add-bacon', label: 'Bacon crocante', priceCents: 400 },
          { id: 'add-ovo', label: 'Ovo cozido picado', priceCents: 250 },
        ],
      },
      {
        id: 'carne-remover',
        title: 'Retirar ingredientes',
        type: 'multiple',
        required: false,
        options: [
          { id: 'rem-azeitona', label: 'Sem azeitona', priceCents: 0 },
          { id: 'rem-cheiro-verde', label: 'Sem cheiro-verde', priceCents: 0 },
        ],
      },
    ],
  },
  {
    id: 'pastel-queijo',
    categoryId: 'pasteis-tradicionais',
    name: 'Pastel de Queijo',
    description:
      'Casquinha crocante por fora e recheio generoso de muçarela derretida por dentro (produto demonstrativo).',
    priceCents: 1200,
    imageUrl: '/images/pastelaria/pastel-queijo.webp',
    imageWidth: 640,
    imageHeight: 640,
    available: true,
    featured: true,
    isDemoItem: true,
    customizationGroups: [
      {
        id: 'queijo-adicionais',
        title: 'Adicionais opcionais',
        type: 'multiple',
        required: false,
        maxSelections: 3,
        options: [
          { id: 'add-oregano', label: 'Orégano e tomate', priceCents: 150 },
          { id: 'add-catupiry', label: 'Requeijão cremoso', priceCents: 350 },
          { id: 'add-bacon', label: 'Bacon crocante', priceCents: 400 },
        ],
      },
    ],
  },
  {
    id: 'pastel-frango',
    categoryId: 'pasteis-tradicionais',
    name: 'Pastel de Frango',
    description:
      'Frango desfiado temperado envolto em massa sequinha e crocante (produto demonstrativo).',
    priceCents: 1300,
    imageUrl: '/images/pastelaria/pastel-especial.webp',
    imageWidth: 640,
    imageHeight: 640,
    available: true,
    featured: false,
    isDemoItem: true,
    customizationGroups: [
      {
        id: 'frango-adicionais',
        title: 'Adicionais opcionais',
        type: 'multiple',
        required: false,
        maxSelections: 3,
        options: [
          { id: 'add-catupiry', label: 'Requeijão cremoso', priceCents: 350 },
          { id: 'add-milho', label: 'Milho verde', priceCents: 200 },
          { id: 'add-queijo', label: 'Queijo muçarela', priceCents: 350 },
        ],
      },
      {
        id: 'frango-remover',
        title: 'Retirar ingredientes',
        type: 'multiple',
        required: false,
        options: [
          { id: 'rem-azeitona', label: 'Sem azeitona', priceCents: 0 },
          { id: 'rem-temperos', label: 'Sem cebolinha', priceCents: 0 },
        ],
      },
    ],
  },
  {
    id: 'pastel-pizza',
    categoryId: 'pasteis-tradicionais',
    name: 'Pastel de Pizza',
    description:
      'Presunto, muçarela derretida, tomate e toque de orégano na massa crocante (produto demonstrativo).',
    priceCents: 1350,
    imageUrl: '/images/pastelaria/pastel-queijo.webp',
    imageWidth: 640,
    imageHeight: 640,
    available: true,
    featured: false,
    isDemoItem: true,
    customizationGroups: [
      {
        id: 'pizza-adicionais',
        title: 'Adicionais opcionais',
        type: 'multiple',
        required: false,
        maxSelections: 2,
        options: [
          { id: 'add-queijo-extra', label: 'Muçarela extra', priceCents: 350 },
          { id: 'add-calabresa', label: 'Calabresa fatiada', priceCents: 400 },
        ],
      },
      {
        id: 'pizza-remover',
        title: 'Retirar ingredientes',
        type: 'multiple',
        required: false,
        options: [
          { id: 'rem-oregano', label: 'Sem orégano', priceCents: 0 },
          { id: 'rem-tomate', label: 'Sem tomate', priceCents: 0 },
        ],
      },
    ],
  },
  {
    id: 'pastel-carne-queijo',
    categoryId: 'pasteis-especiais',
    name: 'Pastel de Carne com Queijo',
    description:
      'Carne temperada combinada com queijo muçarela derretido em massa crocante (produto demonstrativo).',
    priceCents: 1500,
    imageUrl: '/images/pastelaria/pastel-carne.webp',
    imageWidth: 640,
    imageHeight: 640,
    available: true,
    featured: true,
    isDemoItem: true,
    customizationGroups: [
      {
        id: 'carne-queijo-adicionais',
        title: 'Adicionais opcionais',
        type: 'multiple',
        required: false,
        maxSelections: 3,
        options: [
          { id: 'add-bacon', label: 'Bacon crocante', priceCents: 400 },
          { id: 'add-catupiry', label: 'Requeijão cremoso', priceCents: 350 },
          { id: 'add-vinagrete-parte', label: 'Molho da casa à parte', priceCents: 200 },
        ],
      },
      {
        id: 'carne-queijo-remover',
        title: 'Retirar ingredientes',
        type: 'multiple',
        required: false,
        options: [{ id: 'rem-azeitona', label: 'Sem azeitona', priceCents: 0 }],
      },
    ],
  },
  {
    id: 'pastel-especial-indisponivel',
    categoryId: 'pasteis-especiais',
    name: 'Pastel Especial da Casa',
    description:
      'Exemplo de item sazonal temporariamente indisponível para validação do estado de cardápio.',
    priceCents: 1750,
    imageUrl: '/images/pastelaria/pastel-especial.webp',
    imageWidth: 640,
    imageHeight: 640,
    available: false,
    featured: false,
    isDemoItem: true,
    customizationGroups: [],
  },
  {
    id: 'pastel-chocolate-banana',
    categoryId: 'pasteis-doces',
    name: 'Pastel de Chocolate com Banana',
    description:
      'Massa doce crocante com chocolate derretido e banana, finalizado com açúcar e canela (produto demonstrativo).',
    priceCents: 1400,
    imageUrl: '/images/pastelaria/pastel-doce.webp',
    imageWidth: 640,
    imageHeight: 640,
    available: true,
    featured: false,
    isDemoItem: true,
    customizationGroups: [
      {
        id: 'doce-remover',
        title: 'Preferências de acabamento',
        type: 'multiple',
        required: false,
        options: [
          { id: 'rem-canela', label: 'Sem açúcar e canela por fora', priceCents: 0 },
        ],
      },
    ],
  },
  {
    id: 'pao-de-queijo-porcao',
    categoryId: 'pao-de-queijo',
    name: 'Pão de Queijo Assado',
    description:
      'Porção servida quentinha, casquinha leve e interior macio (produto demonstrativo).',
    priceCents: 1000,
    imageUrl: '/images/pastelaria/pao-de-queijo.webp',
    imageWidth: 640,
    imageHeight: 640,
    available: true,
    featured: true,
    isDemoItem: true,
    customizationGroups: [
      {
        id: 'pq-tamanho',
        title: 'Escolha a opção da porção',
        type: 'single',
        required: true,
        options: [
          { id: 'pq-individual', label: 'Porção individual', priceCents: 0 },
          { id: 'pq-compartilhar', label: 'Porção para compartilhar', priceCents: 600 },
        ],
      },
    ],
  },
  {
    id: 'refrigerante-lata',
    categoryId: 'bebidas',
    name: 'Refrigerantes',
    description:
      'Refrigerante gelado em lata para acompanhar seu pastel (produto demonstrativo).',
    priceCents: 650,
    imageUrl: '/images/pastelaria/bebidas.webp',
    imageWidth: 640,
    imageHeight: 640,
    available: true,
    featured: false,
    isDemoItem: true,
    customizationGroups: [
      {
        id: 'refri-sabor',
        title: 'Escolha o sabor',
        type: 'single',
        required: true,
        options: [
          { id: 'guarana', label: 'Guaraná', priceCents: 0 },
          { id: 'cola', label: 'Cola', priceCents: 0 },
          { id: 'laranja', label: 'Laranja', priceCents: 0 },
        ],
      },
    ],
  },
  {
    id: 'suco-natural',
    categoryId: 'bebidas',
    name: 'Sucos',
    description:
      'Suco preparado gelado no copo com gelo (produto demonstrativo).',
    priceCents: 800,
    imageUrl: '/images/pastelaria/bebidas.webp',
    imageWidth: 640,
    imageHeight: 640,
    available: true,
    featured: false,
    isDemoItem: true,
    customizationGroups: [
      {
        id: 'suco-sabor',
        title: 'Escolha o sabor',
        type: 'single',
        required: true,
        options: [
          { id: 'limao', label: 'Limão', priceCents: 0 },
          { id: 'laranja', label: 'Laranja', priceCents: 0 },
        ],
      },
      {
        id: 'suco-acucar',
        title: 'Preferência',
        type: 'single',
        required: true,
        options: [
          { id: 'com-acucar', label: 'Com açúcar', priceCents: 0 },
          { id: 'sem-acucar', label: 'Sem açúcar', priceCents: 0 },
        ],
      },
    ],
  },
  {
    id: 'combo-pastel-refrigerante',
    categoryId: 'combos',
    name: 'Combo Pastel + Refrigerante',
    description:
      'Um pastel tradicional crocante à sua escolha acompanhado de refrigerante gelado (produto demonstrativo).',
    priceCents: 1700,
    imageUrl: '/images/pastelaria/pastel-especial.webp',
    imageWidth: 640,
    imageHeight: 640,
    available: true,
    featured: true,
    isDemoItem: true,
    customizationGroups: [
      {
        id: 'combo-pastel-sabor',
        title: 'Escolha o sabor do pastel',
        type: 'single',
        required: true,
        options: [
          { id: 'combo-carne', label: 'Pastel de Carne', priceCents: 0 },
          { id: 'combo-queijo', label: 'Pastel de Queijo', priceCents: 0 },
          { id: 'combo-frango', label: 'Pastel de Frango', priceCents: 0 },
          { id: 'combo-pizza', label: 'Pastel de Pizza', priceCents: 0 },
        ],
      },
      {
        id: 'combo-bebida',
        title: 'Escolha o refrigerante',
        type: 'single',
        required: true,
        options: [
          { id: 'combo-guarana', label: 'Guaraná', priceCents: 0 },
          { id: 'combo-cola', label: 'Cola', priceCents: 0 },
        ],
      },
    ],
  },
];

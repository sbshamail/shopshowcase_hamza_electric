export type GalleryItem = {
  id: string | number;
  title: string;
  image: string;
  alt: string;
  section: string;
};

export type GallerySection = {
  id: string | number;
  title: string;
  description: string;
  items: GalleryItem[];
};
const electricalProducts = [
  {
    id: 1,
    title: "LED Bulb",
    image:
      "https://shopwoodstockhardware.com/wp-content/uploads/2018/05/Light-Bulbs-1.jpg",
    alt: "LED bulb",
    section: "Lighting",
  },
  {
    id: 2,
    title: "Ceiling Fan",
    image:
      "https://content.jdmagicbox.com/v2/comp/hoshiarpur/j2/9999p1882.1882.110728124839.n8j2/catalogue/attri-electrical-store-hoshiarpur-ho-hoshiarpur-electronic-goods-showrooms-kxjw22ducy.jpg",
    alt: "Ceiling fan",
    section: "Fans",
  },
  {
    id: 3,
    title: "PVC Electrical Pipe",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/1/484222230/AA/GA/FY/71258419/solid-pvc-laminated-doors-500x500.jpg",
    alt: "PVC electrical conduit pipe",
    section: "Pipes",
  },
  {
    id: 4,
    title: "Copper Electrical Cable",
    image:
      "https://wesbellwireandcable.com/wp-content/uploads/2024/10/buy-tinned-copper-wire-online-scaled.jpg.webp",
    alt: "Copper electrical cable",
    section: "Cables",
  },
  {
    id: 5,
    title: "Distribution Board",
    image: "https://www.chayo.shop/cdn/shop/articles/How_TO_1.png?v=1722308741",
    alt: "Electrical distribution board",
    section: "Boards",
  },
  {
    id: 6,
    title: "MCB Circuit Breaker",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdds6Z5OqV6jyM24k7gcTOR4ibc-fJDOJ759IdA3vIug&s=10",
    alt: "Miniature circuit breaker",
    section: "Protection",
  },
  {
    id: 7,
    title: "Wall Switch",
    image:
      "https://styloelectric.pk/wp-content/uploads/2023/09/TINT-SWITCES-DIS.jpg",
    alt: "Electrical wall switch",
    section: "Switches",
  },
  {
    id: 8,
    title: "Power Socket",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhnA5Un6tdj-DGmVVD94hm_p42CvbcsRrXUGK4-Sv0fg&s=10",
    alt: "Electrical power socket",
    section: "Sockets",
  },
  {
    id: 9,
    title: "LED Tube Light",
    image:
      "https://clopal.com/cdn/shop/files/Led-Tube-Light-60W-Natural_grande.png?v=1780131018",
    alt: "LED tube light",
    section: "Lighting",
  },
  {
    id: 10,
    title: "Exhaust Fan",
    image: "https://m.media-amazon.com/images/I/51gvJpRU0mL._AC_US1000_.jpg",
    alt: "Exhaust fan",
    section: "Fans",
  },
  {
    id: 11,
    title: "Flexible Conduit Pipe",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzJ4iBtqkUQ5ym3clpIFeewbMIFjkH14VJ7eSnLckaYRoP6rkn_57mUO0-&s=10",
    alt: "Flexible conduit pipe",
    section: "Pipes",
  },
  {
    id: 12,
    title: "Industrial Cable Roll",
    image:
      "https://image.made-in-china.com/202f0j00BZrhlusKwjqN/Factory-Direct-Heavy-Duty-Industrial-Warehouse-Powder-Coated-Cable-Reel-Rack.webp",
    alt: "Electrical cable roll",
    section: "Cables",
  },
  {
    id: 13,
    title: "Modular Switch Board",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuexLQnKfWYlsMG8d5G_wnkgMUsu2EhRzwQ4Mz8mJFMdc2g7g-Hl7ynris&s=10",
    alt: "Modular switch board",
    section: "Boards",
  },
  {
    id: 14,
    title: "Extension Board",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwM2mbCy8a6ylORDottWQv5zXSqHzvn3yyhOZTZUbC5gkKBkHG4toAssfd&s=10",
    alt: "Extension board",
    section: "Accessories",
  },
  {
    id: 15,
    title: "LED Flood Light",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDR2gIIpydDYCGRTcvm-PcoA1nvYaUTDqVpfMw8ETkj4VjyOGcYT6uzw7n&s=10",
    alt: "LED flood light",
    section: "Lighting",
  },
  {
    id: 16,
    title: "Cable Clips",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC9kf1zIKD-aNNAm3MBUBbhfa4vFvI3_FV_K2j2k0-kA&s=10",
    alt: "Cable clips",
    section: "Accessories",
  },
  {
    id: 17,
    title: "Electrical Tape",
    image:
      "https://cdn10.bigcommerce.com/s-ti5cl/products/6826/images/10155/Le-Mark_PVC-Electrical-Insulation-Tape-All-Colours__29159.1633427708.370.370.jpg?c=2",
    alt: "Electrical insulation tape",
    section: "Accessories",
  },
  {
    id: 18,
    title: "LED Panel Light",
    image:
      "https://clopal.com/cdn/shop/files/Ceiling-Light-48W-60MM-BY-60MM-White.png?v=1780127076",
    alt: "LED panel light",
    section: "Lighting",
  },
  {
    id: 19,
    title: "Voltage Tester",
    image:
      "https://img.drz.lazcdn.com/static/pk/p/4909b410d5a1c3f9e6988bdda648c683.jpg_720x720q80.jpg",
    alt: "Voltage tester",
    section: "Tools",
  },
  {
    id: 20,
    title: "Electrical Junction Box",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO4phgjGlxOBM4O9hYcR8uO7Vp9USFOcaPGp6gW_OXCg&s=10",
    alt: "Electrical junction box",
    section: "Accessories",
  },
];
export const gallerySections: GallerySection[] = [
  {
    id: "electric",
    title: "Electric Hardware",
    description:
      "Electrical fittings, lighting, switches and power accessories.",
    items: electricalProducts,
  },
  {
    id: "hardware",
    title: "Hardware",
    description:
      "Home hardware solutions for doors, locks, handles and fittings.",
    items: [
      {
        id: "hardware-1",
        title: "Handles & Hinges",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToyyEX2UIHL7WWUz2DtWO89hgOx25jPgC8_jyl0vn0q07sgVSP5nLHJL4&s=10",
        alt: "Hardware products and home fittings displayed in one image",
        section: "Hardware",
      },
      {
        id: "hardware-2",
        title: "Locks & Door Accessories",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlM4XBmajlTXdqAtNOpjdx__Yin2lpcetVg48buTBtTUSllg1wFVFZzBc&s=10",
        alt: "Door locks and hardware accessories",
        section: "Hardware",
      },
      {
        id: "hardware-3",
        title: "Tools & Fasteners",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk0xFE0PgRcKUDlryIIRnzRZk5ksPCALUeaWOR_yB0jSTk_TuYQ8DCnG7z&s=10",
        alt: "Hand tools and fasteners lined up",
        section: "Hardware",
      },
    ],
  },
  {
    id: "sanitary",
    title: "Sanitary",
    description:
      "Bathroom fixtures, sanitary pipes, faucets and modern washroom styling.",
    items: [
      {
        id: "sanitary-1",
        title: "Bathroom Hardware Set",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL1EO_8LcVt11mu1ztQ18Ug70sdo700Vwyy46cfWByrHHpHpTKh-ktuVRa&s=10",
        alt: "Sanitary bathroom fittings display",
        section: "Sanitary",
      },
      {
        id: "sanitary-2",
        title: "Modern Washroom Styling",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTInutWcAYxwBuzHY8-Mtyono-FL9jK55nbB3nBA4JpKWq9jPqULTGuU_Ki&s=10",
        alt: "Modern bathroom interior with sanitary hardware",
        section: "Sanitary",
      },
      {
        id: "sanitary-3",
        title: "Sanitary Accessories Set",
        image:
          "https://polosanitary.com/cdn/shop/files/PremiumAccessorysetchrome1.png?v=1688726154&width=1400",
        alt: "Modern bathroom interior with sanitary hardware",
        section: "Sanitary",
      },
    ],
  },
  {
    id: "paint",
    title: "Paint & Finishes",
    description:
      "Color palettes, paints and finishing tools for your next interior update.",
    items: [
      {
        id: "paint-1",
        title: "Professional Finishing Tools",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzh_jA7tDxyWkmkY7y0LQQttB86UNA-tprnPOFRB1sVw&s=10",
        alt: "Paint rollers and brushes for finishing work",
        section: "Paint & Finishes",
      },
      {
        id: "paint-2",
        title: "Spray Paints",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKZft3E6f3efjBS4j_KMvQQNsffc6qwFyu4onNRXj3u80uggR6bhTLTfJf&s=10",
        alt: "Interior paint and finish samples",
        section: "Paint & Finishes",
      },
      {
        id: "paint-3",
        title: "Paint Brushes",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw0LuWCtiCgN9Iq6IxmnsCclN4_LecENlKrD4_6F6WQobgxGL0T8yNPfE&s=10",
        alt: "Paint rollers and brushes for finishing work",
        section: "Paint & Finishes",
      },
    ],
  },
];

export const galleryItemsById = gallerySections
  .flatMap((section) => section.items)
  .reduce<Record<string, GalleryItem>>((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {});

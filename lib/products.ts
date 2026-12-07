export interface PriceVariation {
  price: number;
  faceValue: number;
  faceValueDisplay: string;
  label: string;
  shortLabel: string;
}

export interface ProductCategory {
  slug: string;
  code: string;
  name: string;
  shortName?: string;
  symbol?: string;
  headline?: string;
  heroDescription?: string;
  seoTitle?: string;
  seoDescription?: string;
  image: string;
  description?: string;
  colorAccent?: string;
  bgLight?: string;
  denominations?: string[];
  [key: string]: unknown;
}

export interface ProductSpecifications {
  substrate?: string;
  dimensions?: string;
  finish?: string;
  securityFeatures?: string;
  feel?: string;
  packaging?: string;
  complianceMarkings?: string;
  [key: string]: string | undefined;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categoryName: string;
  faceValueDisplay: string;
  denomination: number;
  totalNotes: number;
  totalFaceValue: string;
  price: number;
  compareAtPrice: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  shortDescription: string;
  fullDescription: string;
  features: string[];
  specifications: ProductSpecifications;
  useCases: string[];
  inStock: boolean;
  stockCount: number;
  isBestSeller?: boolean;
  isNew?: boolean;
  isPromo?: boolean;
  promoLabel?: string;
  promoExpiry?: string;
  strappedBundle?: boolean;
  priceVariations: PriceVariation[];
}

export const defaultPriceVariations: PriceVariation[] = [
  {
    "price": 150,
    "faceValue": 2500,
    "faceValueDisplay": "$2500",
    "label": "$150 - ($2500) Stack",
    "shortLabel": "($2500) Stack"
  },
  {
    "price": 300,
    "faceValue": 6500,
    "faceValueDisplay": "$6500",
    "label": "$300 - ($6500) Stack",
    "shortLabel": "($6500) Stack"
  },
  {
    "price": 600,
    "faceValue": 13500,
    "faceValueDisplay": "$13500",
    "label": "$600 - ($13500) Stack",
    "shortLabel": "($13500) Stack"
  },
  {
    "price": 1000,
    "faceValue": 25000,
    "faceValueDisplay": "$25000",
    "label": "$1000 - ($25000) Stack",
    "shortLabel": "($25000) Stack"
  },
  {
    "price": 3000,
    "faceValue": 82500,
    "faceValueDisplay": "$82500",
    "label": "$3000 - ($82500) Stack",
    "shortLabel": "($82500) Stack"
  },
  {
    "price": 5000,
    "faceValue": 150000,
    "faceValueDisplay": "$150000",
    "label": "$5000 - ($150000) Stack",
    "shortLabel": "($150000) Stack"
  }
];

export const productCategories: ProductCategory[] = [
  {
    "slug": "aud-prop-money",
    "code": "aud",
    "name": "Australian Dollars (AUD)",
    "shortName": "Australian AUD",
    "symbol": "A$",
    "headline": "Australia's #1 Australian Dollar Polymer Film Prop Notes",
    "heroDescription": "Manufactured with high-grade synthetic polymer substrate mimicking exact Australian banknote feel, tactile micro-textures, and high-visibility cinematic color profiles. Approved for Australian film, TV, theatrical sets, training, and photography productions.",
    "seoTitle": "Australian Prop Money (AUD) | Ultra Realistic Polymer Film Props Australia",
    "seoDescription": "Buy authentic Australian Dollar prop money printed on polymer substrate. Exact dimensions, tactile texture & holographic sheen. Fast discreet delivery across Australia.",
    "colorAccent": "#0d6938",
    "bgLight": "#edf7f0",
    "image": "/images/Australian%20Dollars/100-Australian-Dollar-Notes.webp",
    "denominations": [
      "$5",
      "$10",
      "$20",
      "$50",
      "$100"
    ]
  },
  {
    "slug": "cad-prop-money",
    "code": "cad",
    "name": "Canadian Dollars (CAD)",
    "shortName": "Canadian CAD",
    "symbol": "C$",
    "headline": "Canada & Commonwealth Frontier Polymer Movie Prop Banknotes",
    "heroDescription": "Authentic Canadian Dollar Frontier series polymer film prop banknotes. Engineered with high-durability BOPP synthetic substrate, metallic maple leaf transparent window replica, and lawful cinematic specimen markings.",
    "seoTitle": "Canadian Prop Money (CAD) | Frontier Polymer Prop Cash",
    "seoDescription": "Buy Canadian polymer prop money ($5-$100 CAD). Frontier series movie banknotes with transparent window replicas and legal compliance markings.",
    "colorAccent": "#dc2626",
    "bgLight": "#fef2f2",
    "image": "/images/cad/100-cad-notes.jpg",
    "denominations": [
      "$5",
      "$10",
      "$20",
      "$50",
      "$100"
    ]
  },
  {
    "slug": "gbp-prop-money",
    "code": "gbp",
    "name": "British Pounds (GBP)",
    "shortName": "British Pounds",
    "symbol": "£",
    "headline": "Bank of England Style Polymer Motion Picture Props",
    "heroDescription": "Polymer substrate British Pound movie notes replicating Bank of England aesthetic with see-through clear window visuals, holographic foils, and high-contrast color depth for BBC, Netflix UK, and international stage drama.",
    "seoTitle": "British Pound Prop Money (GBP) | UK Polymer Movie Props Australia",
    "seoDescription": "High quality British Pound prop notes for film, theatre, and broadcast productions. Available in £5, £10, £20, and £50 polymer stacks with paper bank straps.",
    "colorAccent": "#7c2d12",
    "bgLight": "#fef2f2",
    "image": "/images/products/20 pound notes.png",
    "denominations": [
      "£5",
      "£10",
      "£20",
      "£50"
    ]
  },
  {
    "slug": "eur-prop-money",
    "code": "eur",
    "name": "Euro Currency (EUR)",
    "shortName": "Euro Notes",
    "symbol": "€",
    "headline": "European Union Cinema Prop Banknotes & Stacks",
    "heroDescription": "Designed for European heist scenes, high-roller casino sequences, and international television filming. Features rich color gradients and full spectrum size variations matching continental European specifications.",
    "seoTitle": "Euro Prop Money (EUR) | Realistic European Movie Banknotes",
    "seoDescription": "Authentic Euro prop currency for film and photography. Full range of denominations including €50, €100, and €500 bundles with realistic bank straps.",
    "colorAccent": "#0369a1",
    "bgLight": "#f0f9ff",
    "image": "/images/products/5 Euro Notes.jpg",
    "denominations": [
      "€5",
      "€10",
      "€20",
      "€50",
      "€100",
      "€200",
      "€500"
    ]
  },
  {
    "slug": "usd-prop-money",
    "code": "usd",
    "name": "US Dollars (USD)",
    "shortName": "US Dollars",
    "symbol": "$",
    "headline": "Hollywood-Grade US Dollar Motion Picture Prop Currency",
    "heroDescription": "Industry-standard motion picture prop currency for Hollywood blockbusters, streaming series, commercial video shoots, and music video productions. Featuring blue 3D ribbon textures and crisp high-speed cash-counting performance.",
    "seoTitle": "US Dollar Prop Money (USD) | Hollywood Movie Prop Cash Australia",
    "seoDescription": "Premium US Dollar prop money stacks for film, TV, and music video productions. Crisp 100-bill banded stacks with realistic blue ribbons. Same-day dispatch.",
    "colorAccent": "#1e3a8a",
    "bgLight": "#eff6ff",
    "image": "/images/products/5 dollar notes.jpg",
    "denominations": [
      "$1",
      "$5",
      "$10",
      "$20",
      "$50",
      "$100"
    ]
  },
  {
    "slug": "kwd-prop-money",
    "code": "kwd",
    "name": "Kuwait Dinar (KWD)",
    "shortName": "Kuwait Dinar",
    "symbol": "KD",
    "headline": "High-Value Gulf Prop Currency for Cinema & Luxury Scenes",
    "heroDescription": "Specialty cinematic prop notes representing Kuwaiti Dinar currency for ultra-high-net-worth film sets, diplomatic plotlines, and VIP luxury music videos with crisp foil elements and metallic sheen.",
    "seoTitle": "Kuwait Dinar Prop Money (KWD) | High Roller Film Currency Props",
    "seoDescription": "Specialty Kuwait Dinar prop banknotes for international film sets, luxury commercials, and theatre productions. Premium quality polymer print.",
    "colorAccent": "#b45309",
    "bgLight": "#fffbeb",
    "image": "/images/products/5 kuwait dinar notes.jpg",
    "denominations": [
      "1/4 KD",
      "1/2 KD",
      "1 KD",
      "5 KD",
      "10 KD",
      "20 KD"
    ]
  },
  {
    "slug": "chf-prop-money",
    "code": "chf",
    "name": "Swiss Franc (CHF)",
    "shortName": "Swiss Franc",
    "symbol": "CHF",
    "headline": "Swiss Banking & Vault Heist Motion Picture Prop Notes",
    "heroDescription": "Vertical format Swiss Franc motion picture prop money, engineered for private banking thrillers, Zurich vault set designs, and international financial drama productions with distinctive vertical color blocks.",
    "seoTitle": "Swiss Franc Prop Money (CHF) | Swiss Banking Movie Currency",
    "seoDescription": "Vertical layout Swiss Franc prop banknotes for cinematic vault scenes, international thrillers, and video productions. Exceptional print fidelity.",
    "colorAccent": "#be123c",
    "bgLight": "#fff1f2",
    "image": "/images/products/10 swiss franc notes.png",
    "denominations": [
      "10 CHF",
      "20 CHF",
      "50 CHF",
      "100 CHF",
      "200 CHF",
      "1000 CHF"
    ]
  },
  {
    "slug": "nzd-prop-money",
    "code": "nzd",
    "name": "New Zealand Dollars (NZD)",
    "shortName": "New Zealand NZD",
    "symbol": "NZ$",
    "headline": "New Zealand Polymer Film Motion Picture Prop Banknotes",
    "heroDescription": "Authentic synthetic polymer prop notes matching Reserve Bank of New Zealand standards with distinct color palettes, transparent windows, and high-durability film handling.",
    "seoTitle": "New Zealand Prop Money (NZD) | Realistic NZ Polymer Prop Notes",
    "seoDescription": "Buy realistic New Zealand Dollar prop banknotes for film, TV, theatrical sets, and video shoots. Fast delivery across Australia and New Zealand.",
    "colorAccent": "#0f766e",
    "bgLight": "#f0fdfa",
    "image": "/images/products/5 newzealand notes.jpg",
    "denominations": [
      "$5",
      "$10",
      "$20",
      "$50",
      "$100"
    ]
  }
];

export const products: Product[] = [
  {
    "id": "aus-mixed-bundle-promo-pack-15000",
    "slug": "aus-mixed-bundle-promo-pack-15000",
    "name": "Australian Dollar Mixed Bundle Promo Pack ($15,000 Face Value)",
    "category": "aud",
    "categoryName": "Australian Dollars",
    "faceValueDisplay": "Mixed $100 / $50 / $10",
    "denomination": 100,
    "totalNotes": 280,
    "totalFaceValue": "($15000) Promo Pack",
    "price": 500,
    "compareAtPrice": 750,
    "rating": 5,
    "reviewCount": 38,
    "image": "/assets/aistudio/mixed_bundle_7a3248f8.jpg",
    "gallery": [
      "/assets/aistudio/mixed_bundle_7a3248f8.jpg"
    ],
    "shortDescription": "Limited-edition Australian Dollar mixed promotional bundle pack. Receive $15,000 in authentic polymer prop notes ($100, $50, and $10 denominations) for only $500 AUD. Offer strictly ends 31st January.",
    "fullDescription": "Exclusive Australian Dollar mixed promotional bundle pack engineered for high-budget film productions, music videos, and crime dramas. This special promo pack includes a total of $15,000 face value distributed across 100 × $100 AUD notes ($10,000), 80 × $50 AUD notes ($4,000), and 100 × $10 AUD notes ($1,000)—yielding 280 notes in total. Printed on true-to-life polymer plastic substrate with authentic acoustic snap, metallic foil reflections, and lawful cinematic specimen compliance markings. Promotional pricing ends strictly on the 31st of January.",
    "features": [
      "Total $15,000 Face Value (Mixed $100, $50, & $10)",
      "280 Total Australian polymer prop banknotes",
      "Individual bank-strapped bundles with legal currency bands",
      "Limited-Time Promotional Price ($500 AUD) — Ends 31st Jan",
      "Passes camera 4K macro tests & UV reactive checks",
      "Discreet express delivery Australia-wide"
    ],
    "specifications": {
      "substrate": "Polymer Plastic (BOPP)",
      "dimensions": "Exact match to cinema specifications",
      "finish": "Matte Non-Glare",
      "securityFeatures": "UV reactive & Metallic Foils",
      "feel": "Authentic tactile polymer snap",
      "packaging": "Triple-Bundle Bank Pack ($100, $50, $10)",
      "complianceMarkings": "Cinematic use only"
    },
    "useCases": [
      "Feature Films",
      "Television Series",
      "Music Videos",
      "Bank Vault & Heist Scenes"
    ],
    "inStock": true,
    "stockCount": 85,
    "isBestSeller": true,
    "isNew": true,
    "isPromo": true,
    "promoLabel": "Limited Promo Pack • Ends 31st January",
    "promoExpiry": "31st of January",
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 500,
        "faceValue": 15000,
        "faceValueDisplay": "$15,000",
        "label": "$500 - $15,000 AUD Promo Bundle (280 notes)",
        "shortLabel": "$15,000 Promo Pack"
      },
      {
        "price": 950,
        "faceValue": 30000,
        "faceValueDisplay": "$30,000",
        "label": "$950 - $30,000 AUD Double Bundle (560 notes)",
        "shortLabel": "$30,000 Double Pack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-100-australian-dollar-notes",
    "slug": "buy-counterfeit-100-australian-dollar-notes",
    "name": "Buy Counterfeit $100 Australian Dollar Notes",
    "category": "aud",
    "categoryName": "Australian Dollars",
    "faceValueDisplay": "$100",
    "denomination": 100,
    "totalNotes": 40,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.9,
    "reviewCount": 48,
    "image": "/images/Australian%20Dollars/100-Australian-Dollar-Notes.webp",
    "gallery": [
      "/images/Australian%20Dollars/100-Australian-Dollar-Notes.webp"
    ],
    "shortDescription": "High-quality counterfeit $100 Australian Dollar notes. These polymer props feature accurate tactile elements.",
    "fullDescription": "High-quality counterfeit $100 Australian Dollar notes. These polymer props feature accurate tactile elements, perfect color-matching, and legal cinematic disclaimers. Essential for Australian film, TV, and training environments.",
    "features": [
      "Authentic polymer feel",
      "Passes UV checks",
      "High-fidelity micro-printing",
      "Legal compliance markers included"
    ],
    "specifications": {
      "substrate": "Polymer",
      "dimensions": "Exact match",
      "finish": "Matte",
      "securityFeatures": "UV reactive",
      "feel": "Authentic",
      "packaging": "Bundle",
      "complianceMarkings": "Cinematic use only"
    },
    "useCases": [
      "Film",
      "Photography",
      "Music Videos"
    ],
    "inStock": true,
    "stockCount": 150,
    "isBestSeller": true,
    "isNew": true,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-50-australian-dollar-notes",
    "slug": "buy-counterfeit-50-australian-dollar-notes",
    "name": "Buy Counterfeit $50 Australian Dollar Notes",
    "category": "aud",
    "categoryName": "Australian Dollars",
    "faceValueDisplay": "$50",
    "denomination": 50,
    "totalNotes": 80,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.8,
    "reviewCount": 37,
    "image": "/images/Australian%20Dollars/50-Australian-Dollar.webp",
    "gallery": [
      "/images/Australian%20Dollars/50-Australian-Dollar.webp"
    ],
    "shortDescription": "High-quality counterfeit $50 Australian Dollar notes.",
    "fullDescription": "High-quality counterfeit $50 Australian Dollar notes. These polymer props feature accurate tactile elements, perfect color-matching, and legal cinematic disclaimers.",
    "features": [
      "Authentic polymer feel",
      "Passes UV checks",
      "High-fidelity micro-printing",
      "Legal compliance markers included"
    ],
    "specifications": {
      "substrate": "Polymer",
      "dimensions": "Exact match",
      "finish": "Matte",
      "securityFeatures": "UV reactive",
      "feel": "Authentic",
      "packaging": "Bundle",
      "complianceMarkings": "Cinematic use only"
    },
    "useCases": [
      "Film",
      "Photography",
      "Music Videos"
    ],
    "inStock": true,
    "stockCount": 150,
    "isBestSeller": false,
    "isNew": true,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-20-australian-dollar-notes",
    "slug": "buy-counterfeit-20-australian-dollar-notes",
    "name": "Buy Counterfeit $20 Australian Dollar Notes",
    "category": "aud",
    "categoryName": "Australian Dollars",
    "faceValueDisplay": "$20",
    "denomination": 20,
    "totalNotes": 200,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.8,
    "reviewCount": 26,
    "image": "/images/Australian%20Dollars/20_Australian_Dollar.png",
    "gallery": [
      "/images/Australian%20Dollars/20_Australian_Dollar.png"
    ],
    "shortDescription": "High-quality counterfeit $20 Australian Dollar notes.",
    "fullDescription": "High-quality counterfeit $20 Australian Dollar notes. Engineered for cinematic perfection with precise color matching and standard prop compliance.",
    "features": [
      "Authentic polymer feel",
      "Passes UV checks",
      "High-fidelity micro-printing",
      "Legal compliance markers included"
    ],
    "specifications": {
      "substrate": "Polymer",
      "dimensions": "Exact match",
      "finish": "Matte",
      "securityFeatures": "UV reactive",
      "feel": "Authentic",
      "packaging": "Bundle",
      "complianceMarkings": "Cinematic use only"
    },
    "useCases": [
      "Film",
      "Photography",
      "Music Videos"
    ],
    "inStock": false,
    "stockCount": 0,
    "isBestSeller": false,
    "isNew": false,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-10-australian-dollar-notes",
    "slug": "buy-counterfeit-10-australian-dollar-notes",
    "name": "Buy Counterfeit $10 Australian Banknotes",
    "category": "aud",
    "categoryName": "Australian Dollars",
    "faceValueDisplay": "$10",
    "denomination": 10,
    "totalNotes": 400,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.7,
    "reviewCount": 19,
    "image": "/images/Australian%20Dollars/10-Australian-Dollar.webp",
    "gallery": [
      "/images/Australian%20Dollars/10-Australian-Dollar.webp"
    ],
    "shortDescription": "High-quality counterfeit $10 Australian Dollar notes.",
    "fullDescription": "High-quality counterfeit $10 Australian Dollar notes. Features premium polymer material mimicking exact Australian notes with required legal watermarks.",
    "features": [
      "Authentic polymer feel",
      "Passes UV checks",
      "High-fidelity micro-printing",
      "Legal compliance markers included"
    ],
    "specifications": {
      "substrate": "Polymer",
      "dimensions": "Exact match",
      "finish": "Matte",
      "securityFeatures": "UV reactive",
      "feel": "Authentic",
      "packaging": "Bundle",
      "complianceMarkings": "Cinematic use only"
    },
    "useCases": [
      "Film",
      "Photography",
      "Music Videos"
    ],
    "inStock": true,
    "stockCount": 150,
    "isBestSeller": false,
    "isNew": true,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-5-australian-dollar-notes",
    "slug": "buy-counterfeit-5-australian-dollar-notes",
    "name": "Buy Counterfeit $5 Australian Dollar Notes",
    "category": "aud",
    "categoryName": "Australian Dollars",
    "faceValueDisplay": "$5",
    "denomination": 5,
    "totalNotes": 800,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.7,
    "reviewCount": 14,
    "image": "/images/Australian%20Dollars/5-Australian-Dollar.-.webp",
    "gallery": [
      "/images/Australian%20Dollars/5-Australian-Dollar.-.webp"
    ],
    "shortDescription": "High-quality counterfeit $5 Australian Dollar notes.",
    "fullDescription": "High-quality counterfeit $5 Australian Dollar notes. Printed with advanced techniques to mirror the genuine $5 bill's colors and patterns under camera lights.",
    "features": [
      "Authentic polymer feel",
      "Passes UV checks",
      "High-fidelity micro-printing",
      "Legal compliance markers included"
    ],
    "specifications": {
      "substrate": "Polymer",
      "dimensions": "Exact match",
      "finish": "Matte",
      "securityFeatures": "UV reactive",
      "feel": "Authentic",
      "packaging": "Bundle",
      "complianceMarkings": "Cinematic use only"
    },
    "useCases": [
      "Film",
      "Photography",
      "Music Videos"
    ],
    "inStock": false,
    "stockCount": 0,
    "isBestSeller": false,
    "isNew": false,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "cad-mixed-bundle-promo-pack-15000",
    "slug": "cad-mixed-bundle-promo-pack-15000",
    "name": "Canadian Dollar Mixed Bundle Promo Pack ($15,000 CAD Face Value)",
    "category": "cad",
    "categoryName": "Canadian Dollars (CAD)",
    "faceValueDisplay": "Mixed $100 / $50 / $20 / $10",
    "denomination": 100,
    "totalNotes": 280,
    "totalFaceValue": "($15,000 CAD) Promo Pack",
    "price": 500,
    "compareAtPrice": 750,
    "rating": 4.95,
    "reviewCount": 34,
    "image": "/images/cad/mixed-cad-bundle.jpg",
    "gallery": [
      "/images/cad/mixed-cad-bundle.jpg",
      "/images/cad/100-cad-notes.jpg"
    ],
    "shortDescription": "Limited-edition Canadian Dollar mixed polymer promotional bundle pack. Receive $15,000 CAD in realistic polymer prop notes for $500 AUD.",
    "fullDescription": "Premium Canadian Dollar mixed promotional bundle pack engineered for feature film productions, television crime dramas, and commercials. Includes $15,000 in simulated face value across $100, $50, $20, and $10 Canadian polymer replica bills. Crafted on authentic synthetic polymer substrate with tactile acoustic snap, metallic maple leaf elements, and lawful cinematic compliance markings.",
    "features": [
      "Total $15,000 CAD Face Value (Mixed $100, $50, $20 & $10)",
      "280 Total Canadian polymer prop banknotes",
      "Individually paper-strapped bank stacks with prop currency bands",
      "Limited-Time Promotional Price ($500 AUD)",
      "Passes camera 4K macro tests & studio lighting anti-glare tests",
      "Express courier dispatch across Australia and international"
    ],
    "specifications": {
      "substrate": "Frontier Series Polymer Plastic (BOPP)",
      "dimensions": "Exact match to Bank of Canada specifications (152.4 mm × 69.85 mm)",
      "finish": "Matte Non-Glare UV Balanced",
      "securityFeatures": "Simulated transparent maple leaf window & metallic foil",
      "feel": "Crisp synthetic polymer snap",
      "packaging": "Quad-Bundle Bank Pack ($100, $50, $20, $10)",
      "complianceMarkings": "FOR MOTION PICTURE USE ONLY / NON-NEGOTIABLE"
    },
    "useCases": [
      "Feature Films & Streaming Series",
      "Television Crime Dramas",
      "Music Videos & Visual Media",
      "Bank Robbery & Heist Sequences"
    ],
    "inStock": true,
    "stockCount": 65,
    "isBestSeller": true,
    "isNew": true,
    "isPromo": true,
    "promoLabel": "CAD Promo Pack • Limited Stock",
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 500,
        "faceValue": 15000,
        "faceValueDisplay": "$15,000",
        "label": "$500 - $15,000 CAD Promo Bundle (280 notes)",
        "shortLabel": "$15,000 Promo Pack"
      },
      {
        "price": 950,
        "faceValue": 30000,
        "faceValueDisplay": "$30,000",
        "label": "$950 - $30,000 CAD Double Bundle (560 notes)",
        "shortLabel": "$30,000 Double Pack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-100-canadian-dollar-notes",
    "slug": "buy-counterfeit-100-canadian-dollar-notes",
    "name": "Prop Money $100 Canadian Dollar Polymer Notes",
    "category": "cad",
    "categoryName": "Canadian Dollars (CAD)",
    "faceValueDisplay": "$100 CAD",
    "denomination": 100,
    "totalNotes": 100,
    "totalFaceValue": "($10,000 CAD) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.96,
    "reviewCount": 42,
    "image": "/images/cad/100-cad-notes.jpg",
    "gallery": [
      "/images/cad/100-cad-notes.jpg",
      "/images/cad/mixed-cad-bundle.jpg"
    ],
    "shortDescription": "High-grade Canadian $100 Frontier polymer prop notes featuring Sir Robert Borden and metallic transparent window styling.",
    "fullDescription": "Authentic-feel Canadian $100 Dollar polymer prop notes designed for film, television, and theatre productions. Replicates the iconic brown hue, portrait of Sir Robert Borden, and transparent window foil detailing with required non-negotiable statutory markings for 100% legal compliance.",
    "features": [
      "Authentic Canadian Frontier series brown polymer styling",
      "Simulated transparent window and holographic strip",
      "Full double-sided high-definition cinematic printing",
      "Pre-bundled with realistic currency bank strap",
      "Compliant with international and Australian reproduction laws"
    ],
    "specifications": {
      "substrate": "Biaxially Oriented Polypropylene (BOPP)",
      "dimensions": "152.4 mm × 69.85 mm",
      "finish": "Anti-reflective cinema matte",
      "securityFeatures": "Simulated optical window",
      "feel": "Authentic polymer tactile rigidity",
      "packaging": "Bank Strapped Stack (100 Notes)",
      "complianceMarkings": "FOR MOTION PICTURE USE ONLY"
    },
    "useCases": [
      "Cinema & Television Productions",
      "Casino & High-Roller Scenes",
      "Corporate Film Staging",
      "Music Videos"
    ],
    "inStock": true,
    "stockCount": 120,
    "isBestSeller": true,
    "isNew": true,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-50-canadian-dollar-notes",
    "slug": "buy-counterfeit-50-canadian-dollar-notes",
    "name": "Prop Money $50 Canadian Dollar Polymer Notes",
    "category": "cad",
    "categoryName": "Canadian Dollars (CAD)",
    "faceValueDisplay": "$50 CAD",
    "denomination": 50,
    "totalNotes": 100,
    "totalFaceValue": "($5,000 CAD) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.88,
    "reviewCount": 31,
    "image": "/images/cad/50-cad-notes.jpg",
    "gallery": [
      "/images/cad/50-cad-notes.jpg",
      "/images/cad/mixed-cad-bundle.jpg"
    ],
    "shortDescription": "Vibrant red Canadian $50 Dollar polymer prop notes featuring William Lyon Mackenzie King and CCGS Amundsen icebreaker theme.",
    "fullDescription": "Premium $50 Canadian prop cash bundles engineered for cinema, television drama, and commercial shoots. Features the iconic red coloration, crisp synthetic polymer feel, and transparent window details with clear prop disclaimers.",
    "features": [
      "Distinctive red polymer color-matched formulation",
      "Full double-sided camera-ready finish",
      "Authentic paper bank band included with every 100-note stack",
      "Water-resistant polymer will not warp or tear under rain machines"
    ],
    "specifications": {
      "substrate": "Synthetic Polymer",
      "dimensions": "Standard Canadian Banknote Dimensions",
      "finish": "Matte UV Balanced",
      "securityFeatures": "Clear stylized window pattern",
      "feel": "Crisp synthetic snap",
      "packaging": "Strapped 100-Note Bundle",
      "complianceMarkings": "FOR MOTION PICTURE USE ONLY"
    },
    "useCases": [
      "Television Dramas",
      "Feature Films",
      "Stage Theatre"
    ],
    "inStock": true,
    "stockCount": 95,
    "isBestSeller": false,
    "isNew": true,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-20-canadian-dollar-notes",
    "slug": "buy-counterfeit-20-canadian-dollar-notes",
    "name": "Prop Money $20 Canadian Dollar Polymer Notes",
    "category": "cad",
    "categoryName": "Canadian Dollars (CAD)",
    "faceValueDisplay": "$20 CAD",
    "denomination": 20,
    "totalNotes": 100,
    "totalFaceValue": "($2,000 CAD) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.92,
    "reviewCount": 54,
    "image": "/images/cad/20-cad-notes.jpg",
    "gallery": [
      "/images/cad/20-cad-notes.jpg",
      "/images/cad/mixed-cad-bundle.jpg"
    ],
    "shortDescription": "The most widely used Canadian currency note in film: green $20 polymer prop bills featuring Queen Elizabeth II.",
    "fullDescription": "Canada most circulated denomination replicated for television and film art departments. Features vibrant green hues, the National Vimy Memorial imagery, and transparent window styling on tough synthetic polymer.",
    "features": [
      "Vibrant green polymer hue for camera pop",
      "Tough, tear-resistant synthetic substrate",
      "Double-sided high resolution print",
      "Clear non-negotiable legal markings"
    ],
    "specifications": {
      "substrate": "Polymer (BOPP)",
      "dimensions": "152.4 mm × 69.85 mm",
      "finish": "Anti-glare cinema matte",
      "securityFeatures": "Simulated transparent window",
      "feel": "Authentic polymer flexibility",
      "packaging": "100-Note Bank Strapped Stack",
      "complianceMarkings": "NON-NEGOTIABLE CINEMA PROP"
    },
    "useCases": [
      "Retail Tills & Cash Registers",
      "Underground Deals",
      "Wallet Props"
    ],
    "inStock": true,
    "stockCount": 140,
    "isBestSeller": true,
    "isNew": false,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-10-canadian-dollar-notes",
    "slug": "buy-counterfeit-10-canadian-dollar-notes",
    "name": "Prop Money $10 Canadian Dollar Polymer Notes",
    "category": "cad",
    "categoryName": "Canadian Dollars (CAD)",
    "faceValueDisplay": "$10 CAD",
    "denomination": 10,
    "totalNotes": 100,
    "totalFaceValue": "($1,000 CAD) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.81,
    "reviewCount": 22,
    "image": "/images/cad/10-cad-notes.jpg",
    "gallery": [
      "/images/cad/10-cad-notes.jpg"
    ],
    "shortDescription": "Purple Canadian $10 polymer prop money featuring Sir John A. Macdonald and the Canadian Pacific Railway.",
    "fullDescription": "Purple-toned Canadian $10 Frontier prop banknotes for television, movies, and cashier training. High durability synthetic polymer substrate with transparent window styling.",
    "features": [
      "Rich purple coloration",
      "Double-sided full print",
      "Bank strapped 100-note bundle",
      "Compliant statutory markings"
    ],
    "specifications": {
      "substrate": "Synthetic Polymer",
      "dimensions": "Standard Canadian Banknote Dimensions",
      "finish": "Cinema Matte",
      "securityFeatures": "Stylized window element",
      "feel": "Authentic polymer snap",
      "packaging": "Strapped Stack",
      "complianceMarkings": "CINEMA USE ONLY"
    },
    "useCases": [
      "Feature Films",
      "Stage Performances",
      "Educational Training"
    ],
    "inStock": true,
    "stockCount": 80,
    "isBestSeller": false,
    "isNew": true,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-5-canadian-dollar-notes",
    "slug": "buy-counterfeit-5-canadian-dollar-notes",
    "name": "Prop Money $5 Canadian Dollar Polymer Notes",
    "category": "cad",
    "categoryName": "Canadian Dollars (CAD)",
    "faceValueDisplay": "$5 CAD",
    "denomination": 5,
    "totalNotes": 100,
    "totalFaceValue": "($500 CAD) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.79,
    "reviewCount": 19,
    "image": "/images/cad/5-cad-notes.jpg",
    "gallery": [
      "/images/cad/5-cad-notes.jpg"
    ],
    "shortDescription": "Blue Canadian $5 polymer prop banknotes featuring Sir Wilfrid Laurier and Canadarm2 space robotics.",
    "fullDescription": "Blue-hued Canadian $5 Frontier series prop currency. Engineered for film productions needing realistic small bills, register cash tills, and wallet props.",
    "features": [
      "Vibrant blue polymer hue",
      "Double-sided camera ready",
      "Includes non-negotiable markings",
      "Durable water-resistant finish"
    ],
    "specifications": {
      "substrate": "Synthetic Polymer (BOPP)",
      "dimensions": "Standard Canadian Banknote Dimensions",
      "finish": "Cinema Matte",
      "securityFeatures": "Stylized window",
      "feel": "Authentic snap",
      "packaging": "Strapped Stack (100 Notes)",
      "complianceMarkings": "CINEMA USE ONLY"
    },
    "useCases": [
      "Store Cash Drawers",
      "Street Transactions",
      "Music Videos"
    ],
    "inStock": true,
    "stockCount": 88,
    "isBestSeller": false,
    "isNew": true,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-prop-money-20-pound-note-2500-worth",
    "slug": "buy-prop-money-20-pound-note-2500-worth",
    "name": "Prop Money £20 Pound Note",
    "category": "gbp",
    "categoryName": "British Pounds (GBP)",
    "faceValueDisplay": "20",
    "denomination": 20,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.82,
    "reviewCount": 42,
    "image": "/images/products/20 pound notes.png",
    "gallery": [
      "/images/products/20 pound notes.png"
    ],
    "shortDescription": "High quality Prop Money £20 Pound Note for film and television production.",
    "fullDescription": "This premium Prop Money £20 Pound Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 132,
    "strappedBundle": true,
    "isBestSeller": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-prop-money-50-pound-notes-2500-worth",
    "slug": "buy-prop-money-50-pound-notes-2500-worth",
    "name": "Prop Money £50 Pound Note",
    "category": "gbp",
    "categoryName": "British Pounds (GBP)",
    "faceValueDisplay": "50",
    "denomination": 50,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.77,
    "reviewCount": 87,
    "image": "/images/products/50 pound notes.png",
    "gallery": [
      "/images/products/50 pound notes.png"
    ],
    "shortDescription": "High quality Prop Money £50 Pound Note for film and television production.",
    "fullDescription": "This premium Prop Money £50 Pound Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 77,
    "strappedBundle": true,
    "isBestSeller": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-prop-money-10-pound-note-2500-worth",
    "slug": "buy-prop-money-10-pound-note-2500-worth",
    "name": "Prop Money £10 Pound Note",
    "category": "gbp",
    "categoryName": "British Pounds (GBP)",
    "faceValueDisplay": "10",
    "denomination": 10,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.6,
    "reviewCount": 120,
    "image": "/images/products/10 pound notes.png",
    "gallery": [
      "/images/products/10 pound notes.png"
    ],
    "shortDescription": "High quality Prop Money £10 Pound Note for film and television production.",
    "fullDescription": "This premium Prop Money £10 Pound Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 110,
    "strappedBundle": true,
    "isBestSeller": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-prop-money-5-pound-note-2500-worth",
    "slug": "buy-prop-money-5-pound-note-2500-worth",
    "name": "Prop Money £5 Pound Note",
    "category": "gbp",
    "categoryName": "British Pounds (GBP)",
    "faceValueDisplay": "5",
    "denomination": 5,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.67,
    "reviewCount": 77,
    "image": "/images/products/5 pound notes.png",
    "gallery": [
      "/images/products/5 pound notes.png"
    ],
    "shortDescription": "High quality Prop Money £5 Pound Note for film and television production.",
    "fullDescription": "This premium Prop Money £5 Pound Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 67,
    "strappedBundle": true,
    "isBestSeller": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-5-euro-notes-3000-worth",
    "slug": "buy-counterfeit-5-euro-notes-3000-worth",
    "name": "Prop Money 5 Euro Notes",
    "category": "eur",
    "categoryName": "Euro Currency (EUR)",
    "faceValueDisplay": "5",
    "denomination": 5,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.86,
    "reviewCount": 146,
    "image": "/images/products/5 Euro Notes.jpg",
    "gallery": [
      "/images/products/5 Euro Notes.jpg"
    ],
    "shortDescription": "High quality Prop Money 5 Euro Notes for film and television production.",
    "fullDescription": "This premium Prop Money 5 Euro Notes is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 86,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-10-euro-notes-3000-worth",
    "slug": "buy-counterfeit-10-euro-notes-3000-worth",
    "name": "Prop Money 10 Euro Notes",
    "category": "eur",
    "categoryName": "Euro Currency (EUR)",
    "faceValueDisplay": "10",
    "denomination": 10,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.68,
    "reviewCount": 128,
    "image": "/images/products/10 Euro Notes.jpg",
    "gallery": [
      "/images/products/10 Euro Notes.jpg"
    ],
    "shortDescription": "High quality Prop Money 10 Euro Notes for film and television production.",
    "fullDescription": "This premium Prop Money 10 Euro Notes is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 68,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-20-euro-notes-3000-worth",
    "slug": "buy-counterfeit-20-euro-notes-3000-worth",
    "name": "Prop Money 20 Euro Notes",
    "category": "eur",
    "categoryName": "Euro Currency (EUR)",
    "faceValueDisplay": "20",
    "denomination": 20,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.91,
    "reviewCount": 101,
    "image": "/images/products/20 euro notes.jpg",
    "gallery": [
      "/images/products/20 euro notes.jpg"
    ],
    "shortDescription": "High quality Prop Money 20 Euro Notes for film and television production.",
    "fullDescription": "This premium Prop Money 20 Euro Notes is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 141,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-note-50-euro-3000-worth",
    "slug": "buy-counterfeit-note-50-euro-3000-worth",
    "name": "Prop Money 50 Euro Notes",
    "category": "eur",
    "categoryName": "Euro Currency (EUR)",
    "faceValueDisplay": "50",
    "denomination": 50,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.97,
    "reviewCount": 57,
    "image": "/images/products/50 euro notes.jpg",
    "gallery": [
      "/images/products/50 euro notes.jpg"
    ],
    "shortDescription": "High quality Prop Money 50 Euro Notes for film and television production.",
    "fullDescription": "This premium Prop Money 50 Euro Notes is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 147,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-100-euro-notes-3000-worth",
    "slug": "buy-counterfeit-100-euro-notes-3000-worth",
    "name": "Prop Money 100 Euro Notes",
    "category": "eur",
    "categoryName": "Euro Currency (EUR)",
    "faceValueDisplay": "100",
    "denomination": 100,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.76,
    "reviewCount": 36,
    "image": "/images/products/100 Euro Notes.jpg",
    "gallery": [
      "/images/products/100 Euro Notes.jpg"
    ],
    "shortDescription": "High quality Prop Money 100 Euro Notes for film and television production.",
    "fullDescription": "This premium Prop Money 100 Euro Notes is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 126,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-200-euro-notes-3000-worth",
    "slug": "buy-counterfeit-200-euro-notes-3000-worth",
    "name": "Prop Money 200 Euro Notes",
    "category": "eur",
    "categoryName": "Euro Currency (EUR)",
    "faceValueDisplay": "200",
    "denomination": 200,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.82,
    "reviewCount": 92,
    "image": "/images/products/200 euro notes.jpg",
    "gallery": [
      "/images/products/200 euro notes.jpg"
    ],
    "shortDescription": "High quality Prop Money 200 Euro Notes for film and television production.",
    "fullDescription": "This premium Prop Money 200 Euro Notes is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 82,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-500-euro-notes-3000-worth",
    "slug": "buy-counterfeit-500-euro-notes-3000-worth",
    "name": "Prop Money 500 Euro Notes",
    "category": "eur",
    "categoryName": "Euro Currency (EUR)",
    "faceValueDisplay": "500",
    "denomination": 500,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.51,
    "reviewCount": 11,
    "image": "/images/products/500 euro notes.jpg",
    "gallery": [
      "/images/products/500 euro notes.jpg"
    ],
    "shortDescription": "High quality Prop Money 500 Euro Notes for film and television production.",
    "fullDescription": "This premium Prop Money 500 Euro Notes is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 51,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-prop-money-5-kuwait-dinar-notes",
    "slug": "buy-prop-money-5-kuwait-dinar-notes",
    "name": "Prop Money 5 Kuwait Dinar Notes",
    "category": "kwd",
    "categoryName": "Kuwait Dinar (KWD)",
    "faceValueDisplay": "5",
    "denomination": 5,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.77,
    "reviewCount": 87,
    "image": "/images/products/5 kuwait dinar notes.jpg",
    "gallery": [
      "/images/products/5 kuwait dinar notes.jpg"
    ],
    "shortDescription": "High quality Prop Money 5 Kuwait Dinar Notes for film and television production.",
    "fullDescription": "This premium Prop Money 5 Kuwait Dinar Notes is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 127,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-prop-money-10-kuwait-dinar-notes",
    "slug": "buy-prop-money-10-kuwait-dinar-notes",
    "name": "Prop Money 10 Kuwait Dinar Notes",
    "category": "kwd",
    "categoryName": "Kuwait Dinar (KWD)",
    "faceValueDisplay": "10",
    "denomination": 10,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.76,
    "reviewCount": 36,
    "image": "/images/products/10 kuwait dinar notes.jpg",
    "gallery": [
      "/images/products/10 kuwait dinar notes.jpg"
    ],
    "shortDescription": "High quality Prop Money 10 Kuwait Dinar Notes for film and television production.",
    "fullDescription": "This premium Prop Money 10 Kuwait Dinar Notes is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 126,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-prop-money-20-kuwait-dinar-notes",
    "slug": "buy-prop-money-20-kuwait-dinar-notes",
    "name": "Prop Money 20 Kuwait Dinar Notes",
    "category": "kwd",
    "categoryName": "Kuwait Dinar (KWD)",
    "faceValueDisplay": "20",
    "denomination": 20,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.99,
    "reviewCount": 59,
    "image": "/images/products/20 kuwait dinar notes.jpg",
    "gallery": [
      "/images/products/20 kuwait dinar notes.jpg"
    ],
    "shortDescription": "High quality Prop Money 20 Kuwait Dinar Notes for film and television production.",
    "fullDescription": "This premium Prop Money 20 Kuwait Dinar Notes is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 99,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-new-zealand-5-note-5000-worth",
    "slug": "buy-counterfeit-new-zealand-5-note-5000-worth",
    "name": "Prop Money New Zealand 5 Note",
    "category": "nzd",
    "categoryName": "New Zealand Dollars (NZD)",
    "faceValueDisplay": "5",
    "denomination": 5,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.96,
    "reviewCount": 156,
    "image": "/images/products/5 newzealand notes.jpg",
    "gallery": [
      "/images/products/5 newzealand notes.jpg"
    ],
    "shortDescription": "High quality Prop Money New Zealand 5 Note for film and television production.",
    "fullDescription": "This premium Prop Money New Zealand 5 Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 146,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-new-zealand-10-note-5000-worth",
    "slug": "buy-counterfeit-new-zealand-10-note-5000-worth",
    "name": "Prop Money New Zealand 10 Note",
    "category": "nzd",
    "categoryName": "New Zealand Dollars (NZD)",
    "faceValueDisplay": "10",
    "denomination": 10,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.66,
    "reviewCount": 26,
    "image": "/images/products/10 newzealand notes.jpg",
    "gallery": [
      "/images/products/10 newzealand notes.jpg"
    ],
    "shortDescription": "High quality Prop Money New Zealand 10 Note for film and television production.",
    "fullDescription": "This premium Prop Money New Zealand 10 Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 66,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-new-zealand-20-note-5000-worth",
    "slug": "buy-counterfeit-new-zealand-20-note-5000-worth",
    "name": "Prop Money New Zealand 20 Note",
    "category": "nzd",
    "categoryName": "New Zealand Dollars (NZD)",
    "faceValueDisplay": "20",
    "denomination": 20,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.59,
    "reviewCount": 119,
    "image": "/images/products/20 newzealand notes.jpg",
    "gallery": [
      "/images/products/20 newzealand notes.jpg"
    ],
    "shortDescription": "High quality Prop Money New Zealand 20 Note for film and television production.",
    "fullDescription": "This premium Prop Money New Zealand 20 Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 109,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-new-zealand-50-note-5000-worth",
    "slug": "buy-counterfeit-new-zealand-50-note-5000-worth",
    "name": "Prop Money New Zealand 50 Note",
    "category": "nzd",
    "categoryName": "New Zealand Dollars (NZD)",
    "faceValueDisplay": "50",
    "denomination": 50,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.98,
    "reviewCount": 108,
    "image": "/images/products/50 newzeland notes.jpg",
    "gallery": [
      "/images/products/50 newzeland notes.jpg"
    ],
    "shortDescription": "High quality Prop Money New Zealand 50 Note for film and television production.",
    "fullDescription": "This premium Prop Money New Zealand 50 Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 148,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-new-zealand-100-note-5000-worth",
    "slug": "buy-counterfeit-new-zealand-100-note-5000-worth",
    "name": "Prop Money New Zealand 100 Note",
    "category": "nzd",
    "categoryName": "New Zealand Dollars (NZD)",
    "faceValueDisplay": "100",
    "denomination": 100,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.93,
    "reviewCount": 153,
    "image": "/images/products/100 newzealand notes.jpg",
    "gallery": [
      "/images/products/100 newzealand notes.jpg"
    ],
    "shortDescription": "High quality Prop Money New Zealand 100 Note for film and television production.",
    "fullDescription": "This premium Prop Money New Zealand 100 Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 93,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-swiss-franc-10-franc-note-3000franc-worth",
    "slug": "buy-counterfeit-swiss-franc-10-franc-note-3000franc-worth",
    "name": "Prop Money Swiss Franc 10 Note",
    "category": "chf",
    "categoryName": "Swiss Franc (CHF)",
    "faceValueDisplay": "10",
    "denomination": 10,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.97,
    "reviewCount": 157,
    "image": "/images/products/10 swiss franc notes.png",
    "gallery": [
      "/images/products/10 swiss franc notes.png"
    ],
    "shortDescription": "High quality Prop Money Swiss Franc 10 Note for film and television production.",
    "fullDescription": "This premium Prop Money Swiss Franc 10 Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 97,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-swiss-franc-20-note-3000franc-worth",
    "slug": "buy-counterfeit-swiss-franc-20-note-3000franc-worth",
    "name": "Prop Money Swiss Franc 20 Note",
    "category": "chf",
    "categoryName": "Swiss Franc (CHF)",
    "faceValueDisplay": "20",
    "denomination": 20,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.57,
    "reviewCount": 17,
    "image": "/images/products/20 swiss franc notes.png",
    "gallery": [
      "/images/products/20 swiss franc notes.png"
    ],
    "shortDescription": "High quality Prop Money Swiss Franc 20 Note for film and television production.",
    "fullDescription": "This premium Prop Money Swiss Franc 20 Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 57,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-swiss-franc-50-note-3000franc-worth",
    "slug": "buy-counterfeit-swiss-franc-50-note-3000franc-worth",
    "name": "Prop Money Swiss Franc 50 Note",
    "category": "chf",
    "categoryName": "Swiss Franc (CHF)",
    "faceValueDisplay": "50",
    "denomination": 50,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.58,
    "reviewCount": 68,
    "image": "/images/products/50 swiss franc notes.png",
    "gallery": [
      "/images/products/50 swiss franc notes.png"
    ],
    "shortDescription": "High quality Prop Money Swiss Franc 50 Note for film and television production.",
    "fullDescription": "This premium Prop Money Swiss Franc 50 Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 108,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-swiss-franc-100-franc-note-3000franc-worth",
    "slug": "buy-counterfeit-swiss-franc-100-franc-note-3000franc-worth",
    "name": "Prop Money Swiss Franc 100 Note",
    "category": "chf",
    "categoryName": "Swiss Franc (CHF)",
    "faceValueDisplay": "100",
    "denomination": 100,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.84,
    "reviewCount": 94,
    "image": "/images/products/100 swiss franc notes.png",
    "gallery": [
      "/images/products/100 swiss franc notes.png"
    ],
    "shortDescription": "High quality Prop Money Swiss Franc 100 Note for film and television production.",
    "fullDescription": "This premium Prop Money Swiss Franc 100 Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 134,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-swiss-franc-200-franc-note-3000franc-worth",
    "slug": "buy-counterfeit-swiss-franc-200-franc-note-3000franc-worth",
    "name": "Prop Money Swiss Franc 200 Note",
    "category": "chf",
    "categoryName": "Swiss Franc (CHF)",
    "faceValueDisplay": "200",
    "denomination": 200,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.8,
    "reviewCount": 90,
    "image": "/images/products/200 swiss franc notes.png",
    "gallery": [
      "/images/products/200 swiss franc notes.png"
    ],
    "shortDescription": "High quality Prop Money Swiss Franc 200 Note for film and television production.",
    "fullDescription": "This premium Prop Money Swiss Franc 200 Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 130,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-swiss-franc-1000-franc-note-franc-3000franc-worth",
    "slug": "buy-counterfeit-swiss-franc-1000-franc-note-franc-3000franc-worth",
    "name": "Prop Money Swiss Franc 1000 Note",
    "category": "chf",
    "categoryName": "Swiss Franc (CHF)",
    "faceValueDisplay": "1000",
    "denomination": 1000,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.99,
    "reviewCount": 159,
    "image": "/images/products/1000 swiss franc notes.png",
    "gallery": [
      "/images/products/1000 swiss franc notes.png"
    ],
    "shortDescription": "High quality Prop Money Swiss Franc 1000 Note for film and television production.",
    "fullDescription": "This premium Prop Money Swiss Franc 1000 Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 99,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-5-dollar-bills-2500-worth",
    "slug": "buy-5-dollar-bills-2500-worth",
    "name": "Prop Money $5 Dollar Bills",
    "category": "usd",
    "categoryName": "US Dollars (USD)",
    "faceValueDisplay": "5",
    "denomination": 5,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.67,
    "reviewCount": 127,
    "image": "/images/products/5 dollar notes.jpg",
    "gallery": [
      "/images/products/5 dollar notes.jpg"
    ],
    "shortDescription": "High quality Prop Money $5 Dollar Bills for film and television production.",
    "fullDescription": "This premium Prop Money $5 Dollar Bills is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 67,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-10-dollar-bills-2500-worth",
    "slug": "buy-counterfeit-10-dollar-bills-2500-worth",
    "name": "Prop Money $10 Dollar Bills",
    "category": "usd",
    "categoryName": "US Dollars (USD)",
    "faceValueDisplay": "10",
    "denomination": 10,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.72,
    "reviewCount": 82,
    "image": "/images/products/10 dollar notes.jpg",
    "gallery": [
      "/images/products/10 dollar notes.jpg"
    ],
    "shortDescription": "High quality Prop Money $10 Dollar Bills for film and television production.",
    "fullDescription": "This premium Prop Money $10 Dollar Bills is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 72,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-20-dollar-note-2500-worth",
    "slug": "buy-counterfeit-20-dollar-note-2500-worth",
    "name": "Prop Money $20 Dollar Note",
    "category": "usd",
    "categoryName": "US Dollars (USD)",
    "faceValueDisplay": "20",
    "denomination": 20,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.88,
    "reviewCount": 98,
    "image": "/images/products/20 dollar notes.jpg",
    "gallery": [
      "/images/products/20 dollar notes.jpg"
    ],
    "shortDescription": "High quality Prop Money $20 Dollar Note for film and television production.",
    "fullDescription": "This premium Prop Money $20 Dollar Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 138,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-50-dollar-note-2500-worth",
    "slug": "buy-counterfeit-50-dollar-note-2500-worth",
    "name": "Prop Money $50 Dollar Note",
    "category": "usd",
    "categoryName": "US Dollars (USD)",
    "faceValueDisplay": "50",
    "denomination": 50,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.99,
    "reviewCount": 159,
    "image": "/images/products/50 dollar notes.jpg",
    "gallery": [
      "/images/products/50 dollar notes.jpg"
    ],
    "shortDescription": "High quality Prop Money $50 Dollar Note for film and television production.",
    "fullDescription": "This premium Prop Money $50 Dollar Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 99,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  },
  {
    "id": "buy-counterfeit-100-dollar-note-2500-worth",
    "slug": "buy-counterfeit-100-dollar-note-2500-worth",
    "name": "Prop Money $100 Dollar Note",
    "category": "usd",
    "categoryName": "US Dollars (USD)",
    "faceValueDisplay": "100",
    "denomination": 100,
    "totalNotes": 100,
    "totalFaceValue": "($2500) Stack",
    "price": 150,
    "compareAtPrice": 200,
    "rating": 4.87,
    "reviewCount": 47,
    "image": "/images/products/100 dollar notes.jpg",
    "gallery": [
      "/images/products/100 dollar notes.jpg"
    ],
    "shortDescription": "High quality Prop Money $100 Dollar Note for film and television production.",
    "fullDescription": "This premium Prop Money $100 Dollar Note is designed for authentic looking cinema and stage productions. It features high resolution printing and authentic weight and feel.",
    "features": [
      "Authentic size and coloring",
      "High resolution double-sided print",
      "Includes prop money compliance markings",
      "Perfect for film, TV, and music video shoots"
    ],
    "specifications": {
      "substrate": "Premium Prop Stock",
      "dimensions": "Standard",
      "finish": "Matte anti-reflective",
      "securityFeatures": "Simulated optical features",
      "feel": "Crisp premium weight",
      "packaging": "Sealed bundle",
      "complianceMarkings": "Motion picture compliance text"
    },
    "useCases": [
      "Feature films and TV series",
      "Music video productions",
      "Commercial and advertising",
      "Theatrical stage performances"
    ],
    "inStock": true,
    "stockCount": 137,
    "strappedBundle": true,
    "priceVariations": [
      {
        "price": 150,
        "faceValue": 2500,
        "faceValueDisplay": "$2500",
        "label": "$150 - ($2500) Stack",
        "shortLabel": "($2500) Stack"
      },
      {
        "price": 300,
        "faceValue": 6500,
        "faceValueDisplay": "$6500",
        "label": "$300 - ($6500) Stack",
        "shortLabel": "($6500) Stack"
      },
      {
        "price": 600,
        "faceValue": 13500,
        "faceValueDisplay": "$13500",
        "label": "$600 - ($13500) Stack",
        "shortLabel": "($13500) Stack"
      },
      {
        "price": 1000,
        "faceValue": 25000,
        "faceValueDisplay": "$25000",
        "label": "$1000 - ($25000) Stack",
        "shortLabel": "($25000) Stack"
      },
      {
        "price": 3000,
        "faceValue": 82500,
        "faceValueDisplay": "$82500",
        "label": "$3000 - ($82500) Stack",
        "shortLabel": "($82500) Stack"
      },
      {
        "price": 5000,
        "faceValue": 150000,
        "faceValueDisplay": "$150000",
        "label": "$5000 - ($150000) Stack",
        "shortLabel": "($150000) Stack"
      }
    ]
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (!category || category === "all") return products;
  return products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
}

export function getRelatedProducts(slug: string, limit = 4): Product[] {
  const current = getProductBySlug(slug);
  if (!current) return products.slice(0, limit);
  return products
    .filter((p) => p.slug !== slug && (p.category === current.category || p.denomination === current.denomination))
    .slice(0, limit);
}

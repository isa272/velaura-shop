/* =========================================================
   VELAURA - Ürünler ve Kombinler Veritabanı (products.js)
   48 Ürün:
   - Kıyafetler (21): 7 Ceket, 7 Gömlek, 7 Elbise
   - Ayakkabılar (7)
   - Ünlü Marka Saatler (20)
   Tüm fiyatlar USD ($) cinsinden tutulur; Canlı Döviz API'si
   ile EUR ve TRY'ye anlık çevrilir.
   ========================================================= */

const PRODUCTS = [
  // ========================
  // 1. CEKETLER (Jackets - 7)
  // ========================
  {
    id: 1,
    name: "Noir Oversized Bomber Jacket",
    category: "Clothing",
    subcategory: "Jackets",
    priceUSD: 120,
    rating: 4.8,
    featured: true,
    image: "images/prod-bomber.jpg",
    description: "Structured matte satin bomber jacket in deep midnight plum-black. Lightweight padded lining designed for urban streetwear layering."
  },
  {
    id: 2,
    name: "Emerald Teal Wool Overcoat",
    category: "Clothing",
    subcategory: "Jackets",
    priceUSD: 185,
    rating: 4.9,
    featured: true,
    image: "images/prod-overcoat.jpg",
    description: "Tailored double-breasted wool blend overcoat in signature deep teal. Warm, breathable, and cut for effortless smart-casual elegance."
  },
  {
    id: 3,
    name: "Midnight Velvet Evening Blazer",
    category: "Clothing",
    subcategory: "Jackets",
    priceUSD: 210,
    rating: 4.7,
    featured: false,
    image: "images/prod-blazer.jpg",
    description: "Slim-fit evening blazer crafted from rich plum-black velvet with satin peak lapels for formal and night events."
  },
  {
    id: 4,
    name: "Cognac Quilted Leather Jacket",
    category: "Clothing",
    subcategory: "Jackets",
    priceUSD: 230,
    rating: 4.9,
    featured: false,
    image: "images/prod-leather-jacket.jpg",
    description: "Moto-inspired cognac brown leather jacket featuring quilted shoulder detailing, stand collar, and zippered pockets."
  },
  {
    id: 5,
    name: "Sand Cotton Field Jacket",
    category: "Clothing",
    subcategory: "Jackets",
    priceUSD: 115,
    rating: 4.6,
    featured: false,
    image: "images/prod-jacket-cotton.png",
    description: "Rugged woven cotton field jacket in warm sand-tan with utility chest pockets and full-zip front."
  },
  {
    id: 6,
    name: "Noir Hooded Moto Biker Jacket",
    category: "Clothing",
    subcategory: "Jackets",
    priceUSD: 145,
    rating: 4.8,
    featured: false,
    image: "images/prod-jacket-moto.png",
    description: "Sleek black faux-leather biker jacket with detachable layered hood and metallic zipper accents."
  },
  {
    id: 7,
    name: "Navy Striped Rain Windbreaker",
    category: "Clothing",
    subcategory: "Jackets",
    priceUSD: 98,
    rating: 4.5,
    featured: false,
    image: "images/prod-jacket-windbreaker.png",
    description: "Lightweight weather-resistant navy windbreaker with drawstring waist and striped inner lining."
  },

  // ========================
  // 2. GÖMLEKLER (Shirts - 7)
  // ========================
  {
    id: 8,
    name: "Cobalt & Charcoal Check Shirt",
    category: "Clothing",
    subcategory: "Shirts",
    priceUSD: 75,
    rating: 4.7,
    featured: false,
    image: "images/prod-check-shirt.webp",
    description: "Crisp long-sleeve woven cotton button-down shirt in a classic cobalt blue, charcoal, and white check pattern."
  },
  {
    id: 9,
    name: "Heritage Brushed Plaid Shirt",
    category: "Clothing",
    subcategory: "Shirts",
    priceUSD: 68,
    rating: 4.6,
    featured: false,
    image: "images/prod-shirt-plaid.webp",
    description: "Soft brushed flannel plaid shirt designed for relaxed weekend layering or tucked smart-casual styling."
  },
  {
    id: 10,
    name: "Breeze Short-Sleeve Button Shirt",
    category: "Clothing",
    subcategory: "Shirts",
    priceUSD: 58,
    rating: 4.5,
    featured: false,
    image: "images/prod-shirt-short.webp",
    description: "Breathable tailored short-sleeve shirt built for warm days with a clean modern collar."
  },
  {
    id: 11,
    name: "Classic Tartan Check Dress Shirt",
    category: "Clothing",
    subcategory: "Shirts",
    priceUSD: 72,
    rating: 4.7,
    featured: false,
    image: "images/prod-shirt-check2.webp",
    description: "Structured long-sleeve check dress shirt crafted from smooth combed cotton with pearlized buttons."
  },
  {
    id: 12,
    name: "Contrast Raglan Slim-Fit Henley",
    category: "Clothing",
    subcategory: "Shirts",
    priceUSD: 55,
    rating: 4.6,
    featured: false,
    image: "images/prod-shirt-raglan.png",
    description: "Two-tone athletic-cut three-button Henley shirt in breathable jersey cotton."
  },
  {
    id: 13,
    name: "Steel Blue Long-Sleeve Shirt",
    category: "Clothing",
    subcategory: "Shirts",
    priceUSD: 62,
    rating: 4.5,
    featured: false,
    image: "images/prod-shirt-slimblue.png",
    description: "Minimalist slim-fit long-sleeve pullover shirt in muted steel blue with ribbed cuffs."
  },
  {
    id: 14,
    name: "Ivory Boat-Neck Drape Top",
    category: "Clothing",
    subcategory: "Shirts",
    priceUSD: 54,
    rating: 4.7,
    featured: false,
    image: "images/prod-shirt-ivory.png",
    description: "Soft stretch-modal ivory top featuring a wide boat neckline and effortless everyday drape."
  },

  // ========================
  // 3. ELBİSELER (Dresses - 7)
  // ========================
  {
    id: 15,
    name: "Obsidian Floor-Length Evening Gown",
    category: "Clothing",
    subcategory: "Dresses",
    priceUSD: 245,
    rating: 4.9,
    featured: false,
    image: "images/prod-dress-gown.webp",
    description: "Dramatic black evening gown with sculpted waist and flowing silhouette for gala and formal occasions."
  },
  {
    id: 16,
    name: "Noir Leather Corset Skirt Dress",
    category: "Clothing",
    subcategory: "Dresses",
    priceUSD: 195,
    rating: 4.8,
    featured: false,
    image: "images/prod-dress-leather.webp",
    description: "Edgy structured corset dress paired with a sleek leather-finish skirt for bold evening style."
  },
  {
    id: 17,
    name: "Velvet Corset Midi Dress",
    category: "Clothing",
    subcategory: "Dresses",
    priceUSD: 175,
    rating: 4.8,
    featured: false,
    image: "images/prod-dress-corset.webp",
    description: "Tailored black corset bodice paired with a pleated midi skirt for refined cocktail elegance."
  },
  {
    id: 18,
    name: "Emerald Pea Cocktail Dress",
    category: "Clothing",
    subcategory: "Dresses",
    priceUSD: 160,
    rating: 4.7,
    featured: false,
    image: "images/prod-dress-pea.webp",
    description: "Vibrant green A-line cocktail dress with flattering waist seams and lightweight woven fabric."
  },
  {
    id: 19,
    name: "Sapphire Pleated Frock Dress",
    category: "Clothing",
    subcategory: "Dresses",
    priceUSD: 125,
    rating: 4.6,
    featured: false,
    image: "images/prod-dress-blue.webp",
    description: "Day-to-dinner sapphire blue flared dress with delicate pleating and soft breathable lining."
  },
  {
    id: 20,
    name: "Slate Minimalist Day Dress",
    category: "Clothing",
    subcategory: "Dresses",
    priceUSD: 110,
    rating: 4.6,
    featured: false,
    image: "images/prod-dress-gray.webp",
    description: "Understated slate gray shift dress designed for clean office-to-evening versatility."
  },
  {
    id: 21,
    name: "Classic Tartan Wrap Dress",
    category: "Clothing",
    subcategory: "Dresses",
    priceUSD: 135,
    rating: 4.7,
    featured: false,
    image: "images/prod-dress-tartan.webp",
    description: "Heritage tartan patterned dress with tailored waist and timeless autumn-winter charm."
  },

  // ========================
  // 4. AYAKKABILAR (Shoes - 7)
  // ========================
  {
    id: 22,
    name: "Ember High-Top Street Sneakers",
    category: "Shoes",
    priceUSD: 135,
    rating: 4.9,
    featured: true,
    image: "images/prod-sneakers.jpg",
    description: "Black leather high-top sneakers featuring subtle burnt-orange heel and outsole accents with cushioned soles."
  },
  {
    id: 23,
    name: "Obsidian Leather Chelsea Boots",
    category: "Shoes",
    priceUSD: 165,
    rating: 4.8,
    featured: false,
    image: "images/prod-boots.jpg",
    description: "Polished black full-grain leather Chelsea boots with elastic side panels and a sleek evening silhouette."
  },
  {
    id: 24,
    name: "Nike Air Jordan 1 Red & Black",
    category: "Shoes",
    priceUSD: 185,
    rating: 4.9,
    featured: false,
    image: "images/prod-jordan-sneakers.webp",
    description: "Iconic crimson, white, and black leather court-inspired high-top sneakers with black laces."
  },
  {
    id: 25,
    name: "Puma Future Rider Trainers",
    category: "Shoes",
    priceUSD: 115,
    rating: 4.7,
    featured: false,
    image: "images/prod-runner-trainers.webp",
    description: "Lightweight retro athletic trainers blending cream suede, cobalt blue toe guards, and yellow panels."
  },
  {
    id: 26,
    name: "Calvin Klein Black Patent Heels",
    category: "Shoes",
    priceUSD: 145,
    rating: 4.8,
    featured: false,
    image: "images/prod-evening-heels.webp",
    description: "Glossy black patent leather open-toe heeled sandals with sculptural wide straps."
  },
  {
    id: 27,
    name: "Off-White & Crimson Court Sneakers",
    category: "Shoes",
    priceUSD: 130,
    rating: 4.7,
    featured: false,
    image: "images/prod-shoe-offwhite.webp",
    description: "Clean off-white leather low-top sneakers accented with bold crimson side striping."
  },
  {
    id: 28,
    name: "Aurelia Metallic Gold Heels",
    category: "Shoes",
    priceUSD: 155,
    rating: 4.8,
    featured: false,
    image: "images/prod-shoe-goldheels.webp",
    description: "Luminous metallic gold evening heels crafted to pair seamlessly with formal gowns and blazers."
  },

  // ========================
  // 5. ÜNLÜ MARKA SAATLER (Watches - 20)
  // ========================
  {
    id: 29,
    name: "Seiko Stealth Matte Chronograph",
    category: "Watches",
    priceUSD: 290,
    rating: 4.9,
    featured: true,
    image: "images/prod-watch-chrono.jpg",
    description: "42mm matte black stainless steel chronograph with three recessed subdials and burnt-orange second hand."
  },
  {
    id: 30,
    name: "Rolex Submariner Oystersteel",
    category: "Watches",
    priceUSD: 1150,
    rating: 5.0,
    featured: false,
    image: "images/prod-watch-submariner.webp",
    description: "Legendary unidirectional diver watch with black Cerachrom bezel, luminous markers, and Oyster bracelet."
  },
  {
    id: 31,
    name: "Rolex Datejust Fluted Steel",
    category: "Watches",
    priceUSD: 980,
    rating: 4.9,
    featured: false,
    image: "images/prod-watch-datejust.webp",
    description: "Timeless Rolex Datejust featuring a fluted bezel, Cyclops date lens, and signature Jubilee bracelet."
  },
  {
    id: 32,
    name: "Rolex Cellini Date Black Dial",
    category: "Watches",
    priceUSD: 920,
    rating: 5.0,
    featured: false,
    image: "images/prod-watch-cellini.webp",
    description: "Warm rose-gold fluted bezel dress watch paired with a textured black dial and alligator-embossed strap."
  },
  {
    id: 33,
    name: "Rolex Cellini Moonphase",
    category: "Watches",
    priceUSD: 1090,
    rating: 5.0,
    featured: false,
    image: "images/prod-watch-moonphase.webp",
    description: "Refined 39mm dress watch displaying an enameled astronomical moonphase indicator on a clean white dial."
  },
  {
    id: 34,
    name: "Rolex Lady-Datejust Classic",
    category: "Watches",
    priceUSD: 890,
    rating: 4.9,
    featured: false,
    image: "images/prod-watch-datejustw.webp",
    description: "Elegant women's Rolex Datejust crafted in polished steel with a refined sunburst dial."
  },
  {
    id: 35,
    name: "Omega Speedmaster Moonwatch",
    category: "Watches",
    priceUSD: 860,
    rating: 5.0,
    featured: false,
    image: "images/prod-watch-omega-speed.jpg",
    description: "Iconic manual-winding tachymeter chronograph celebrated for its precision legibility and space heritage."
  },
  {
    id: 36,
    name: "Omega Seamaster Co-Axial",
    category: "Watches",
    priceUSD: 820,
    rating: 4.9,
    featured: false,
    image: "images/prod-watch-omega-sea.jpg",
    description: "Maritime-engineered Omega Seamaster featuring Co-Axial escapement, wave dial, and brushed steel bracelet."
  },
  {
    id: 37,
    name: "TAG Heuer Carrera Calibre Blue",
    category: "Watches",
    priceUSD: 640,
    rating: 4.8,
    featured: false,
    image: "images/prod-watch-tag-carrera.jpg",
    description: "Motorsport-inspired TAG Heuer Carrera with deep sunray blue dial and crisp silver indices."
  },
  {
    id: 38,
    name: "TAG Heuer Monaco Chronograph",
    category: "Watches",
    priceUSD: 780,
    rating: 4.9,
    featured: false,
    image: "images/prod-watch-tag-monaco.jpg",
    description: "Unmistakable square-case TAG Heuer Monaco chronograph featuring twin subdials and perforated racing strap."
  },
  {
    id: 39,
    name: "TAG Heuer Grand Carrera",
    category: "Watches",
    priceUSD: 710,
    rating: 4.8,
    featured: false,
    image: "images/prod-watch-tag-grand.jpg",
    description: "Avant-garde rotating-system chronograph engineered with GT automotive instrumentation styling."
  },
  {
    id: 40,
    name: "Tissot Heritage Chronograph 1853",
    category: "Watches",
    priceUSD: 340,
    rating: 4.9,
    featured: false,
    image: "images/prod-watch-gold.jpg",
    description: "Swiss-made Tissot rose-gold chronograph with luminous white dial, date window, and brown leather strap."
  },
  {
    id: 41,
    name: "Longines Master Collection Moonphase",
    category: "Watches",
    priceUSD: 590,
    rating: 4.9,
    featured: false,
    image: "images/prod-watch-master.webp",
    description: "Brushed stainless steel Longines automatic chronograph featuring Roman numerals and moonphase display."
  },
  {
    id: 42,
    name: "IWC Ingenieur Automatic Steel",
    category: "Watches",
    priceUSD: 840,
    rating: 4.8,
    featured: false,
    image: "images/prod-watch-iwc.webp",
    description: "Architectural IWC Schaffhausen integrated-bracelet sports watch with five-screw industrial bezel."
  },
  {
    id: 43,
    name: "Cartier Tank Classic",
    category: "Watches",
    priceUSD: 950,
    rating: 5.0,
    featured: false,
    image: "images/prod-watch-cartier.jpg",
    description: "Iconic rectangular Cartier Tank timepiece with Roman numerals, blued-steel hands, and cabochon crown."
  },
  {
    id: 44,
    name: "Breitling Navitimer Aviation",
    category: "Watches",
    priceUSD: 890,
    rating: 4.9,
    featured: false,
    image: "images/prod-watch-breitling.jpg",
    description: "Pilot's chronograph equipped with Breitling's signature circular slide rule bezel and high-contrast subdials."
  },
  {
    id: 45,
    name: "Audemars Piguet Royal Oak",
    category: "Watches",
    priceUSD: 1180,
    rating: 5.0,
    featured: false,
    image: "images/prod-watch-ap.jpg",
    description: "Haute horlogerie octagonal bezel masterpiece with exposed hexagonal screws and sculpted integrated case."
  },
  {
    id: 46,
    name: "Patek Philippe Nautilus 5711",
    category: "Watches",
    priceUSD: 1200,
    rating: 5.0,
    featured: false,
    image: "images/prod-watch-patek.jpg",
    description: "Porthole-inspired luxury sports watch with horizontally embossed slate-blue dial and satin-finished steel bracelet."
  },
  {
    id: 47,
    name: "Casio Edifice ECB-800D Chronograph",
    category: "Watches",
    priceUSD: 215,
    rating: 4.7,
    featured: false,
    image: "images/prod-watch-casio.jpg",
    description: "Solar-powered stainless steel Casio Edifice analog-digital chronograph with precision lap timer."
  },
  {
    id: 48,
    name: "Daniel Wellington Nordic Minimalist",
    category: "Watches",
    priceUSD: 180,
    rating: 4.7,
    featured: false,
    image: "images/prod-watch-silver.jpg",
    description: "Ultra-thin brushed silver dress watch with clean ivory dial and dark brown Italian leather strap."
  }
];

/* 3 Ana Kombin (Ana sayfadaki 3 dikey yuvarlatılmış kartta gösterilir)
   Her kombin, yukarıdaki PRODUCTS listesinden 3 gerçek ürünü (kıyafet + ayakkabı + saat) birleştirir. */
const OUTFITS = [
  {
    id: "streetwear",
    tag: "Street Style",
    title: "Urban Streetwear",
    image: "images/outfit-street.jpg",
    productIds: [1, 22, 29] // Bomber Jacket + Ember Sneakers + Seiko Stealth Chronograph
  },
  {
    id: "smart-casual",
    tag: "Daily Luxury",
    title: "Smart Casual",
    image: "images/outfit-casual.jpg",
    productIds: [2, 26, 48] // Emerald Overcoat + Calvin Klein Heels + Nordic Minimalist Watch
  },
  {
    id: "evening-classic",
    tag: "Night Edit",
    title: "Evening Classic",
    image: "images/outfit-evening.jpg",
    productIds: [3, 23, 32] // Midnight Velvet Blazer + Obsidian Chelsea Boots + Rolex Cellini
  }
];

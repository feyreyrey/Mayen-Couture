/**
 * Caftans, dresses, sets and jumpsuits are Mayen's own. Everything else is sample stock.
 * Images live at public/images/products/<slug>.jpg and <slug>-detail.jpg.
 */
export type Category =
  | "outerwear"
  | "dresses"
  | "caftans"
  | "sets"
  | "jumpsuits"
  | "evening"
  | "tailoring"
  | "tops"
  | "bottoms";

export type Product = {
  slug: string;
  name: string;
  /** In the currency set in site.ts. Leave out until confirmed: the piece then can't be ordered. */
  price?: number;
  gender: "women" | "men";
  category: Category;
  color: string;
  sizes: string[];
  isNew?: boolean;
  description: string;
};

const W = ["XS", "S", "M", "L", "XL"];
const M = ["S", "M", "L", "XL", "XXL"];
const SUIT = ["38", "40", "42", "44", "46"];

export const products: Product[] = [
  // Priced pieces use the names and prices from the WhatsApp catalog (2026-12-29).
  // Pieces without a price have working names that still need confirming.
  // Sizes on every piece are assumed.
  // Caftans
  { slug: "celebration-caftan-orange", name: "Celebration Caftan", price: 200000, gender: "women", category: "caftans", color: "Peach, orange, brown and burgundy", sizes: W, isNew: true, description: "Curved panels of peach, orange, brown and burgundy flow from shoulder to floor, with sheer sides." },
  { slug: "midnight-wave-caftan", name: "Midnight Wave Caftan", price: 200000, gender: "women", category: "caftans", color: "Black, gray, white and navy", sizes: W, isNew: true, description: "A curved black panel edged in white, between sheer sweeps of gray and navy." },
  { slug: "celebration-caftan-red", name: "Celebration Caftan", price: 200000, gender: "women", category: "caftans", color: "Green, red, purple and orange", sizes: W, isNew: true, description: "A bright red center with sheer green, purple and orange floating at either side." },
  { slug: "indigo-batik-mix-caftan", name: "Indigo Batik Mix Caftan", price: 180000, gender: "women", category: "caftans", color: "Light blue and navy", sizes: W, isNew: true, description: "Dark starbursts on light blue, with a V neckline and a dotted navy panel down the center." },
  { slug: "indigo-fringe-caftan", name: "Indigo Fringe Caftan", price: 180000, gender: "women", category: "caftans", color: "Indigo", sizes: W, isNew: true, description: "Three light blue squares framed in bright blue fringe, on deep indigo tie-dye." },
  { slug: "rich-aunty-beaded-bubu", name: "Rich Aunty Beaded Bubu", price: 170000, gender: "women", category: "caftans", color: "Burgundy and gold", sizes: W, isNew: true, description: "Gold markings over deep burgundy, with a stand collar and a beaded placket." },
  { slug: "linen-asoke-mix-caftan", name: "Linen and Asoke Mix Caftan", price: 170000, gender: "women", category: "caftans", color: "Brown, cream and gold", sizes: W, isNew: true, description: "A linen and asoke mix with a striped center panel, striped cuffs and a fringed yoke." },
  { slug: "olive-ruby-wave-caftan", name: "Olive and Ruby Wave Caftan", gender: "women", category: "caftans", color: "Ruby, olive and orange", sizes: W, isNew: true, description: "A ruby center panel curves between sheer olive, brown and orange." },
  // Dresses
  { slug: "silk-satin-batik-yoke-dress", name: "Silk Satin Batik Yoke Dress", price: 190000, gender: "women", category: "dresses", color: "Mustard, purple and black", sizes: W, isNew: true, description: "Silk satin batik with a contrasting yoke, a front zipper, puff sleeves and a full panelled skirt with side pockets." },
  { slug: "batik-crepe-dress", name: "Batik Dress in Crepe", price: 170000, gender: "women", category: "dresses", color: "Red, black and white", sizes: W, isNew: true, description: "Chains of black and white circles over red crepe, with long gathered sleeves and a full skirt." },
  { slug: "ghana-crack-batik-dress", name: "Ghana Crack Batik with Wooden Buttons", price: 190000, gender: "women", category: "dresses", color: "Olive and burgundy", sizes: W, isNew: true, description: "Wooden buttons run from neckline to hem. Fitted through the waist, with a flared skirt." },
  { slug: "red-spiral-midi", name: "Red Spiral Midi", gender: "women", category: "dresses", color: "Red, black and white", sizes: W, isNew: true, description: "Red rings radiate from the bodice and break into a black and white leaf print at the skirt and cuffs." },
  { slug: "golden-halo-maxi", name: "Golden Halo Maxi", gender: "women", category: "dresses", color: "Black, gold and lilac", sizes: W, isNew: true, description: "Glowing rings of gold and lilac on black, with long gathered sleeves and a sweeping skirt." },
  { slug: "tiered-lace-maxi", name: "Tiered Lace Maxi", gender: "women", category: "dresses", color: "Yellow, orange, lime and burgundy", sizes: W, isNew: true, description: "Four bands of floral lace, from a yellow bodice with wide sleeves down to a burgundy hem." },
  { slug: "velvet-trim-spiral-maxi", name: "Velvet-Trim Spiral Maxi", gender: "women", category: "dresses", color: "Gold, burgundy and green", sizes: W, isNew: true, description: "Dots and spirals above a striped, gathered skirt, with a velvet-look trim and flared cuffs." },
  { slug: "green-ripple-maxi", name: "Green Ripple Maxi", gender: "women", category: "dresses", color: "Green and yellow", sizes: W, isNew: true, description: "Ripples of green and yellow, a dark trim at the V neckline and a softly gathered skirt." },
  { slug: "cowl-neck-circle-maxi", name: "Cowl-Neck Circle Maxi", gender: "women", category: "dresses", color: "Black, yellow and pink", sizes: W, isNew: true, description: "A sleeveless maxi with a draped neckline, scattered with dots and bold ringed circles." },
  { slug: "painted-patchwork-maxi", name: "Painted Patchwork Maxi", gender: "women", category: "dresses", color: "White, green, orange and red", sizes: W, isNew: true, description: "Blocks of color cross a full-length skirt, with a stand collar, turned-back cuffs and side pockets." },
  { slug: "pleated-petal-maxi", name: "Pleated Petal Maxi", gender: "women", category: "dresses", color: "Navy, red and yellow", sizes: W, isNew: true, description: "A petal print over a finely pleated skirt, with a deep red trim and flared sleeves." },
  { slug: "teal-swirl-maxi", name: "Teal Swirl Maxi", gender: "women", category: "dresses", color: "Teal, navy and purple", sizes: W, isNew: true, description: "A fitted teal bodice drops to a point over a full skirt in navy, purple and green." },
  { slug: "indigo-diagonal-midi", name: "Indigo Diagonal Midi", gender: "women", category: "dresses", color: "Navy and white", sizes: W, isNew: true, description: "Diagonal bands of tie-dye and navy, with petal sleeves, side pockets and a front slit." },
  { slug: "night-garden-zip-dress", name: "Night Garden Zip Dress", gender: "women", category: "dresses", color: "Black, red and green", sizes: W, isNew: true, description: "A slim midi with a stand collar, gathered sleeves and a full-length gold-tone zip." },
  { slug: "monochrome-puff-sleeve-midi", name: "Monochrome Puff-Sleeve Midi", gender: "women", category: "dresses", color: "Black and white", sizes: W, isNew: true, description: "Spirals and florals meet a sweep of diagonal stripes, topped with generous puff sleeves." },
  { slug: "indigo-handkerchief-dress", name: "Indigo Handkerchief Dress", gender: "women", category: "dresses", color: "Indigo", sizes: W, isNew: true, description: "A sleeveless, close-fitting bodice over a pointed handkerchief hem, set with solid navy circles." },
  { slug: "gold-spiral-panel-midi", name: "Gold Spiral Panel Midi", gender: "women", category: "dresses", color: "Gold and black", sizes: W, isNew: true, description: "A stand collar and front zip, with dark panels that shape the waist between two fields of spirals." },
  { slug: "indigo-cloud-midi", name: "Indigo Cloud Midi", gender: "women", category: "dresses", color: "Indigo and white", sizes: W, isNew: true, description: "Cloudy blue and white above and below a deep navy panel, with a zip neckline and side pockets." },
  // Two-piece sets
  { slug: "burgundy-diamond-set", name: "Burgundy Diamond Set", gender: "women", category: "sets", color: "Burgundy and blush", sizes: W, isNew: true, description: "A collared short-sleeve top and very wide trousers, patterned with tie-dye diamonds and checks." },
  { slug: "indigo-patchwork-jacket-set", name: "Indigo Patchwork Jacket Set", gender: "women", category: "sets", color: "Navy and white", sizes: W, isNew: true, description: "A patchwork jacket with a peplum shape, over wide trousers in striped tie-dye." },
  { slug: "rust-ombre-set", name: "Rust Ombre Set", gender: "women", category: "sets", color: "Rust and sand", sizes: W, isNew: true, description: "A one-shoulder rust top with wide-leg trousers that deepen from sand to rust." },
  { slug: "indigo-ombre-set", name: "Indigo Ombre Set", gender: "women", category: "sets", color: "Navy and blue", sizes: W, isNew: true, description: "A wide-neck navy top with wide-leg trousers that fade from blue into navy." },
  { slug: "navy-peplum-stripe-set", name: "Navy Peplum and Stripe Set", gender: "women", category: "sets", color: "Navy and gold", sizes: W, isNew: true, description: "A textured peplum top with toggle fastenings, paired with striped straight-leg trousers." },
  { slug: "indigo-circle-blouse-set", name: "Indigo Circle Blouse Set", gender: "women", category: "sets", color: "Navy and white", sizes: W, isNew: true, description: "A navy blouse with tie-dye circles and gathered sleeves, over wide striped trousers." },
  { slug: "indigo-tee-stripe-set", name: "Indigo Tee and Stripe Set", gender: "women", category: "sets", color: "Navy, white and red", sizes: W, isNew: true, description: "A tie-dye tee with bold striped wide-leg trousers, finished with a red side stripe." },
  { slug: "indigo-starburst-jacket-set", name: "Indigo Starburst Jacket Set", gender: "women", category: "sets", color: "Indigo and white", sizes: W, isNew: true, description: "A collarless jacket with corded fastenings and matching trousers, scattered with starbursts." },
  { slug: "navy-eyelet-ring-set", name: "Navy Eyelet Ring Set", gender: "women", category: "sets", color: "Navy and white", sizes: W, isNew: true, description: "A loose, wide-sleeved top and cropped wide trousers in navy eyelet, marked with white rings." },
  // Jumpsuits
  { slug: "emerald-halter-jumpsuit", name: "Emerald Halter Jumpsuit", gender: "women", category: "jumpsuits", color: "Green and navy", sizes: W, isNew: true, description: "A gathered halter neck, a tasselled tie belt and dramatic wide legs." },
  { slug: "green-patchwork-halter-jumpsuit", name: "Green Patchwork Halter Jumpsuit", gender: "women", category: "jumpsuits", color: "Green and black", sizes: W, isNew: true, description: "Leaves, stripes and dots in panels of green on black, with a halter neck and side pockets." },
  { slug: "midnight-tie-dye-jumpsuit", name: "Midnight Tie-Dye Jumpsuit", gender: "women", category: "jumpsuits", color: "Navy and white", sizes: W, isNew: true, description: "Short sleeves, a fitted waist and very wide legs, with a fine red line down the side." },
  // Placeholder pieces with stock photos.
  { slug: "ruffle-front-coat", name: "Ruffle-Front Coat", gender: "women", category: "outerwear", color: "Black", sizes: W, description: "A clean column coat broken by a single line of ruffle, from high collar to hem." },
  { slug: "sable-wrap-coat", name: "Sable Wrap Coat", gender: "women", category: "outerwear", color: "Camel", sizes: W, description: "Wide lapels, a tie waist and a curved front hem that moves as you walk." },
  { slug: "cape-train-gown", name: "Cape-Train Gown", gender: "women", category: "evening", color: "Scarlet", sizes: W, description: "Long sleeves and a sharp short hem in front, with a floor-length train behind." },
  { slug: "windowpane-suit", name: "Windowpane Three-Piece", gender: "men", category: "tailoring", color: "Blue check", sizes: SUIT, description: "Jacket, waistcoat and trouser cut from one open windowpane check." },
  { slug: "camel-blazer", name: "Unstructured Camel Blazer", gender: "men", category: "tailoring", color: "Camel", sizes: M, description: "Soft shoulders and easy length. Wear it over a T-shirt as readily as a shirt." },
  { slug: "violet-column-gown", name: "Violet Column Gown", gender: "women", category: "evening", color: "Violet", sizes: W, description: "An off-the-shoulder neckline on a close, uninterrupted line." },
  { slug: "leather-biker", name: "Tan Biker Jacket", gender: "men", category: "outerwear", color: "Tan", sizes: M, description: "An asymmetric zip and wide lapel, sized to layer over a shirt and tie." },
  { slug: "scarlet-halter-gown", name: "Scarlet Halter Gown", gender: "women", category: "evening", color: "Scarlet", sizes: W, description: "A halter neck and a circle skirt with plenty of sweep." },
  { slug: "pleated-circle-skirt", name: "Pleated Circle Skirt", gender: "women", category: "bottoms", color: "Black", sizes: W, description: "High-waisted with deep pleats, cut just above the knee." },
  { slug: "rose-tapered-trouser", name: "Rose Tapered Trouser", gender: "women", category: "bottoms", color: "Rose", sizes: W, description: "A relaxed leg gathered at the ankle, with patch pockets at the hip." },
  { slug: "fringed-open-knit", name: "Fringed Open Knit", gender: "women", category: "tops", color: "Oat", sizes: ["One size"], description: "A loose open-stitch layer with a V neck and a hand-length fringe." },
  { slug: "black-moto-jacket", name: "Black Moto Jacket", gender: "women", category: "outerwear", color: "Black", sizes: W, description: "The classic shape: snap lapels, belted hem, silver hardware." },
  { slug: "navy-two-piece", name: "Navy Two-Piece", gender: "men", category: "tailoring", color: "Navy", sizes: SUIT, description: "A trim two-button jacket and tapered trouser for every day of the week." },
  { slug: "rust-bomber", name: "Rust Bomber", gender: "men", category: "outerwear", color: "Rust", sizes: M, description: "A light bomber with ribbed trims and a clean zip front." },
  { slug: "cord-collar-denim", name: "Cord-Collar Denim Jacket", gender: "men", category: "outerwear", color: "Indigo", sizes: M, description: "Dark denim with contrast stitching and a corduroy collar." },
  { slug: "poplin-dress-shirt", name: "White Dress Shirt", gender: "men", category: "tops", color: "White", sizes: M, description: "A crisp white shirt with a semi-spread collar." },
  { slug: "cotton-crewneck", name: "White Crewneck", gender: "men", category: "tops", color: "White", sizes: M, description: "A plain, midweight sweatshirt with ribbed cuffs and hem." },
  { slug: "straight-black-jean", name: "Straight Black Jean", gender: "men", category: "bottoms", color: "Washed black", sizes: ["30", "32", "34", "36", "38"], description: "A straight leg from hip to hem in washed black denim." },
];

export type Collection = {
  title: string;
  intro: string;
  match: (p: Product) => boolean;
};

const inCategory = (c: Category) => (p: Product) => p.category === c;
const both = (g: Product["gender"], c: Category) => (p: Product) =>
  p.gender === g && p.category === c;

export const collections: Record<string, Collection> = {
  new: { title: "New in", intro: "The latest pieces to join the collection.", match: (p) => !!p.isNew },
  women: { title: "Women", intro: "Coats, dresses and separates with a strong line.", match: (p) => p.gender === "women" },
  men: { title: "Men", intro: "Tailoring, outerwear and the shirts to go under them.", match: (p) => p.gender === "men" },
  outerwear: { title: "Outerwear", intro: "The piece everyone sees first.", match: inCategory("outerwear") },
  dresses: { title: "Dresses", intro: "From morning to late dinner.", match: inCategory("dresses") },
  caftans: { title: "Caftans", intro: "Floor-length, easy and full of color.", match: inCategory("caftans") },
  sets: { title: "Two-piece sets", intro: "Tops and trousers made to be worn together.", match: inCategory("sets") },
  jumpsuits: { title: "Jumpsuits", intro: "One piece, wide legs, done.", match: inCategory("jumpsuits") },
  evening: { title: "Evening", intro: "Gowns made for an entrance.", match: inCategory("evening") },
  tailoring: { title: "Tailoring", intro: "Suits and blazers, sharp or soft.", match: inCategory("tailoring") },
  tops: { title: "Shirts and knits", intro: "The layers that do the daily work.", match: inCategory("tops") },
  bottoms: { title: "Skirts and trousers", intro: "Where every outfit starts.", match: inCategory("bottoms") },
  "womens-outerwear": { title: "Women's outerwear", intro: "The piece everyone sees first.", match: both("women", "outerwear") },
  "mens-outerwear": { title: "Men's outerwear", intro: "The piece everyone sees first.", match: both("men", "outerwear") },
  "womens-bottoms": { title: "Skirts and trousers", intro: "Where every outfit starts.", match: both("women", "bottoms") },
  "mens-tops": { title: "Men's shirts and knits", intro: "The layers that do the daily work.", match: both("men", "tops") },
};

const bySlug = new Map(products.map((p) => [p.slug, p]));
export const getProduct = (slug: string) => bySlug.get(slug);

export const productImage = (slug: string) => `/images/products/${slug}.jpg`;
export const productDetailImage = (slug: string) => `/images/products/${slug}-detail.jpg`;

export function relatedProducts(product: Product, count = 4) {
  const score = (p: Product) =>
    (p.category === product.category ? 2 : 0) + (p.gender === product.gender ? 1 : 0);
  return products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}

export function searchProducts(query: string) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return products.filter((p) => {
    const words = `${p.name} ${p.color} ${p.category} ${p.gender}`.toLowerCase().split(/\s+/);
    return terms.every((t) => words.some((w) => w.startsWith(t)));
  });
}

/**
 * The dresses and caftans are Mayen's own; everything else is sample stock.
 * All names, prices and descriptions are placeholders until confirmed.
 * Images live at public/images/products/<slug>.jpg and <slug>-detail.jpg.
 */
export type Category =
  | "outerwear"
  | "dresses"
  | "caftans"
  | "evening"
  | "tailoring"
  | "tops"
  | "bottoms";

export type Product = {
  slug: string;
  name: string;
  price: number;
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
  // Mayen dresses. Photos are real; names, prices, sizes and descriptions still need confirming.
  { slug: "golden-reed-midi", name: "Golden Reed Midi", price: 350, gender: "women", category: "dresses", color: "Gold, brown and pink", sizes: W, isNew: true, description: "A split neckline, gathered sleeves in a contrasting check and a full panelled skirt with side pockets." },
  { slug: "ember-circles-midi", name: "Ember Circles Midi", price: 350, gender: "women", category: "dresses", color: "Burnt orange", sizes: W, isNew: true, description: "Chains of black and white circles over burnt orange, with long gathered sleeves and a full skirt." },
  { slug: "olive-toggle-midi", name: "Olive Toggle Midi", price: 350, gender: "women", category: "dresses", color: "Olive and burgundy", sizes: W, isNew: true, description: "Paired toggles run from neckline to hem. Fitted through the waist, with a flared skirt." },
  { slug: "red-spiral-midi", name: "Red Spiral Midi", price: 350, gender: "women", category: "dresses", color: "Red, black and white", sizes: W, isNew: true, description: "Red rings radiate from the bodice and break into a black and white print at the skirt and cuffs." },
  { slug: "night-garden-zip-dress", name: "Night Garden Zip Dress", price: 350, gender: "women", category: "dresses", color: "Black, red and green", sizes: W, isNew: true, description: "A slim midi with a stand collar, gathered sleeves and a full-length gold-tone zip." },
  { slug: "monochrome-puff-sleeve-midi", name: "Monochrome Puff-Sleeve Midi", price: 350, gender: "women", category: "dresses", color: "Black and white", sizes: W, isNew: true, description: "Spirals and florals meet a sweep of diagonal stripes, topped with generous puff sleeves." },
  { slug: "indigo-handkerchief-dress", name: "Indigo Handkerchief Dress", price: 350, gender: "women", category: "dresses", color: "Indigo", sizes: W, isNew: true, description: "A sleeveless, close-fitting bodice over a pointed handkerchief hem, set with solid navy circles." },
  { slug: "gold-spiral-panel-midi", name: "Gold Spiral Panel Midi", price: 350, gender: "women", category: "dresses", color: "Gold and black", sizes: W, isNew: true, description: "A stand collar and front zip, with dark panels that shape the waist between two fields of spirals." },
  { slug: "indigo-cloud-midi", name: "Indigo Cloud Midi", price: 350, gender: "women", category: "dresses", color: "Indigo and white", sizes: W, isNew: true, description: "Cloudy blue and white above and below a deep navy panel, with a zip neckline and side pockets." },
  // Mayen caftans. Photos are real; names, prices, sizes and descriptions still need confirming.
  { slug: "sunset-wave-caftan", name: "Sunset Wave Caftan", price: 350, gender: "women", category: "caftans", color: "Orange, peach and berry", sizes: W, isNew: true, description: "Curved panels of peach, orange, brown and berry flow from shoulder to floor, with sheer sides." },
  { slug: "midnight-wave-caftan", name: "Midnight Wave Caftan", price: 350, gender: "women", category: "caftans", color: "Black, gray and navy", sizes: W, isNew: true, description: "A curved black panel edged in white, between sheer sweeps of gray and navy." },
  { slug: "carnival-wave-caftan", name: "Carnival Wave Caftan", price: 350, gender: "women", category: "caftans", color: "Red, lime and violet", sizes: W, isNew: true, description: "A bright red center with sheer lime, violet and orange floating at either side." },
  { slug: "olive-ruby-wave-caftan", name: "Olive and Ruby Wave Caftan", price: 350, gender: "women", category: "caftans", color: "Ruby, olive and orange", sizes: W, isNew: true, description: "A ruby center panel curves between sheer olive, brown and orange." },
  { slug: "indigo-starburst-caftan", name: "Indigo Starburst Caftan", price: 350, gender: "women", category: "caftans", color: "Indigo and white", sizes: W, isNew: true, description: "Dark starbursts on pale blue, with a V neckline and a patterned navy band down the front." },
  { slug: "fringed-indigo-caftan", name: "Fringed Indigo Caftan", price: 350, gender: "women", category: "caftans", color: "Indigo", sizes: W, isNew: true, description: "Three pale blue panels framed in bright blue fringe, on deep indigo crossed with fine white lines." },
  { slug: "amber-script-caftan", name: "Amber Script Caftan", price: 350, gender: "women", category: "caftans", color: "Burgundy and amber", sizes: W, isNew: true, description: "Amber markings over deep burgundy, with a stand collar and a decorated placket." },
  { slug: "fringed-stripe-caftan", name: "Fringed Stripe Caftan", price: 350, gender: "women", category: "caftans", color: "Tan, brown and gold", sizes: W, isNew: true, description: "Bold vertical stripes down the center, striped cuffs and a fringed yoke." },
  // Placeholder pieces with stock photos.
  { slug: "ruffle-front-coat", name: "Ruffle-Front Coat", price: 890, gender: "women", category: "outerwear", color: "Black", sizes: W, isNew: true, description: "A clean column coat broken by a single line of ruffle, from high collar to hem." },
  { slug: "sable-wrap-coat", name: "Sable Wrap Coat", price: 780, gender: "women", category: "outerwear", color: "Camel", sizes: W, isNew: true, description: "Wide lapels, a tie waist and a curved front hem that moves as you walk." },
  { slug: "cape-train-gown", name: "Cape-Train Gown", price: 1250, gender: "women", category: "evening", color: "Scarlet", sizes: W, isNew: true, description: "Long sleeves and a sharp short hem in front, with a floor-length train behind." },
  { slug: "windowpane-suit", name: "Windowpane Three-Piece", price: 1180, gender: "men", category: "tailoring", color: "Blue check", sizes: SUIT, isNew: true, description: "Jacket, waistcoat and trouser cut from one open windowpane check." },
  { slug: "camel-blazer", name: "Unstructured Camel Blazer", price: 520, gender: "men", category: "tailoring", color: "Camel", sizes: M, isNew: true, description: "Soft shoulders and easy length. Wear it over a T-shirt as readily as a shirt." },
  { slug: "violet-column-gown", name: "Violet Column Gown", price: 980, gender: "women", category: "evening", color: "Violet", sizes: W, isNew: true, description: "An off-the-shoulder neckline on a close, uninterrupted line." },
  { slug: "leather-biker", name: "Tan Biker Jacket", price: 940, gender: "men", category: "outerwear", color: "Tan", sizes: M, isNew: true, description: "An asymmetric zip and wide lapel, sized to layer over a shirt and tie." },
  { slug: "scarlet-halter-gown", name: "Scarlet Halter Gown", price: 860, gender: "women", category: "evening", color: "Scarlet", sizes: W, description: "A halter neck and a circle skirt with plenty of sweep." },
  { slug: "pleated-circle-skirt", name: "Pleated Circle Skirt", price: 260, gender: "women", category: "bottoms", color: "Black", sizes: W, description: "High-waisted with deep pleats, cut just above the knee." },
  { slug: "rose-tapered-trouser", name: "Rose Tapered Trouser", price: 240, gender: "women", category: "bottoms", color: "Rose", sizes: W, description: "A relaxed leg gathered at the ankle, with patch pockets at the hip." },
  { slug: "fringed-open-knit", name: "Fringed Open Knit", price: 220, gender: "women", category: "tops", color: "Oat", sizes: ["One size"], description: "A loose open-stitch layer with a V neck and a hand-length fringe." },
  { slug: "black-moto-jacket", name: "Black Moto Jacket", price: 920, gender: "women", category: "outerwear", color: "Black", sizes: W, description: "The classic shape: snap lapels, belted hem, silver hardware." },
  { slug: "navy-two-piece", name: "Navy Two-Piece", price: 960, gender: "men", category: "tailoring", color: "Navy", sizes: SUIT, description: "A trim two-button jacket and tapered trouser for every day of the week." },
  { slug: "rust-bomber", name: "Rust Bomber", price: 410, gender: "men", category: "outerwear", color: "Rust", sizes: M, description: "A light bomber with ribbed trims and a clean zip front." },
  { slug: "cord-collar-denim", name: "Cord-Collar Denim Jacket", price: 360, gender: "men", category: "outerwear", color: "Indigo", sizes: M, description: "Dark denim with contrast stitching and a corduroy collar." },
  { slug: "poplin-dress-shirt", name: "White Dress Shirt", price: 180, gender: "men", category: "tops", color: "White", sizes: M, description: "A crisp white shirt with a semi-spread collar." },
  { slug: "cotton-crewneck", name: "White Crewneck", price: 160, gender: "men", category: "tops", color: "White", sizes: M, description: "A plain, midweight sweatshirt with ribbed cuffs and hem." },
  { slug: "straight-black-jean", name: "Straight Black Jean", price: 210, gender: "men", category: "bottoms", color: "Washed black", sizes: ["30", "32", "34", "36", "38"], description: "A straight leg from hip to hem in washed black denim." },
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

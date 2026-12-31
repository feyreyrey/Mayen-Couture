/**
 * Mayen's own caftans, dresses, sets and jumpsuits.
 * Images live at public/images/products/<slug>.jpg and <slug>-detail.jpg.
 */
export type Category = "dresses" | "caftans" | "sets" | "jumpsuits";

export type Product = {
  slug: string;
  name: string;
  /** In the currency set in site.ts. Leave out until confirmed: the piece then can't be ordered. */
  price?: number;
  category: Category;
  color: string;
  sizes: string[];
  isNew?: boolean;
  description: string;
};

const W = ["XS", "S", "M", "L", "XL"];

export const products: Product[] = [
  // Women's names and prices come from the WhatsApp catalog (2026-12-29).
  // Three had a price but no name, so these are working names:
  // midnight-wave-caftan, pleated-petal-maxi, teal-swirl-maxi.
  // Sizes on every piece are assumed.
  // Caftans
  { slug: "celebration-caftan-orange", name: "Celebration Caftan", price: 200000, category: "caftans", color: "Peach, orange, brown and burgundy", sizes: W, isNew: true, description: "Curved panels of peach, orange, brown and burgundy flow from shoulder to floor, with sheer sides." },
  { slug: "midnight-wave-caftan", name: "Midnight Wave Caftan", price: 200000, category: "caftans", color: "Black, gray, white and navy", sizes: W, isNew: true, description: "A curved black panel edged in white, between sheer sweeps of gray and navy." },
  { slug: "celebration-caftan-red", name: "Celebration Caftan", price: 200000, category: "caftans", color: "Green, red, purple and orange", sizes: W, isNew: true, description: "A bright red center with sheer green, purple and orange floating at either side." },
  { slug: "indigo-batik-mix-caftan", name: "Indigo Batik Mix Caftan", price: 180000, category: "caftans", color: "Light blue and navy", sizes: W, isNew: true, description: "Dark starbursts on light blue, with a V neckline and a dotted navy panel down the center." },
  { slug: "indigo-fringe-caftan", name: "Indigo Fringe Caftan", price: 180000, category: "caftans", color: "Indigo", sizes: W, isNew: true, description: "Three light blue squares framed in bright blue fringe, on deep indigo tie-dye." },
  { slug: "rich-aunty-beaded-bubu", name: "Rich Aunty Beaded Bubu", price: 170000, category: "caftans", color: "Burgundy and gold", sizes: W, isNew: true, description: "Gold markings over deep burgundy, with a stand collar and a beaded placket." },
  { slug: "linen-asoke-mix-caftan", name: "Linen and Asoke Mix Caftan", price: 170000, category: "caftans", color: "Brown, cream and gold", sizes: W, isNew: true, description: "A linen and asoke mix with a striped center panel, striped cuffs and a fringed yoke." },
  { slug: "olive-ruby-wave-caftan", name: "Celebration Caftan in Rich Organza", price: 200000, category: "caftans", color: "Ruby, olive and orange", sizes: W, isNew: true, description: "A ruby center panel curves between sheer olive, brown and orange." },
  // Dresses
  { slug: "silk-satin-batik-yoke-dress", name: "Silk Satin Batik Yoke Dress", price: 190000, category: "dresses", color: "Mustard, purple and black", sizes: W, isNew: true, description: "Silk satin batik with a contrasting yoke, a front zipper, puff sleeves and a full panelled skirt with side pockets." },
  { slug: "batik-crepe-dress", name: "Batik Dress in Crepe", price: 170000, category: "dresses", color: "Red, black and white", sizes: W, isNew: true, description: "Chains of black and white circles over red crepe, with long gathered sleeves and a full skirt." },
  { slug: "ghana-crack-batik-dress", name: "Ghana Crack Batik with Wooden Buttons", price: 190000, category: "dresses", color: "Olive and burgundy", sizes: W, isNew: true, description: "Wooden buttons run from neckline to hem. Fitted through the waist, with a flared skirt." },
  { slug: "red-spiral-midi", name: "Spiral Red Design Batik Dress", price: 170000, category: "dresses", color: "Red, black and white", sizes: W, isNew: true, description: "Red rings radiate from the bodice and break into a black and white leaf print at the skirt and cuffs." },
  { slug: "golden-halo-maxi", name: "Chiffon Crepe Gown", price: 180000, category: "dresses", color: "Black, gold and lilac", sizes: W, isNew: true, description: "Glowing rings of gold and lilac on black, with long gathered sleeves and a sweeping skirt." },
  { slug: "tiered-lace-maxi", name: "Chantilly Lace Tiered Dress", price: 300000, category: "dresses", color: "Yellow, orange, lime and burgundy", sizes: W, isNew: true, description: "Four bands of floral lace, from a yellow bodice with wide sleeves down to a burgundy hem." },
  { slug: "velvet-trim-spiral-maxi", name: "The Adamma Gown", price: 180000, category: "dresses", color: "Gold, burgundy and green", sizes: W, isNew: true, description: "Dots and spirals above a striped, gathered skirt, with a velvet-look trim and flared cuffs." },
  { slug: "green-ripple-maxi", name: "The Adamma Dress", price: 190000, category: "dresses", color: "Green and yellow", sizes: W, isNew: true, description: "Ripples of green and yellow, a dark trim at the V neckline and a softly gathered skirt." },
  { slug: "cowl-neck-circle-maxi", name: "Cowl Neck Gown", price: 180000, category: "dresses", color: "Black, yellow and pink", sizes: W, isNew: true, description: "A sleeveless maxi with a draped neckline, scattered with dots and bold ringed circles." },
  { slug: "painted-patchwork-maxi", name: "Zip-Up Dress", price: 190000, category: "dresses", color: "White, green, orange and red", sizes: W, isNew: true, description: "Blocks of color cross a full-length skirt, with a stand collar, turned-back cuffs and side pockets." },
  { slug: "pleated-petal-maxi", name: "Pleated Petal Maxi", price: 200000, category: "dresses", color: "Navy, red and yellow", sizes: W, isNew: true, description: "A petal print over a finely pleated skirt, with a deep red trim and flared sleeves." },
  { slug: "teal-swirl-maxi", name: "Teal Swirl Maxi", price: 200000, category: "dresses", color: "Teal, navy and purple", sizes: W, isNew: true, description: "A fitted teal bodice drops to a point over a full skirt in navy, purple and green." },
  { slug: "indigo-diagonal-midi", name: "Combo Indigo Batik Dress", price: 180000, category: "dresses", color: "Navy and white", sizes: W, isNew: true, description: "Diagonal bands of tie-dye and navy, with petal sleeves, side pockets and a front slit." },
  { slug: "night-garden-zip-dress", name: "Zip-Up Satin Silk Batik Shirt Dress", price: 160000, category: "dresses", color: "Black, red and green", sizes: W, isNew: true, description: "A slim midi with a stand collar, gathered sleeves and a full-length gold-tone zip." },
  { slug: "monochrome-puff-sleeve-midi", name: "Indigo Black and White Batik Dress", price: 170000, category: "dresses", color: "Black and white", sizes: W, isNew: true, description: "Spirals and florals meet a sweep of diagonal stripes, topped with generous puff sleeves." },
  { slug: "indigo-handkerchief-dress", name: "Indigo Batik Handkerchief Dress", price: 180000, category: "dresses", color: "Indigo", sizes: W, isNew: true, description: "A sleeveless, close-fitting bodice over a pointed handkerchief hem, set with solid navy circles." },
  { slug: "gold-spiral-panel-midi", name: "Combo Batik Dress", price: 190000, category: "dresses", color: "Gold and black", sizes: W, isNew: true, description: "A stand collar and front zip, with dark panels that shape the waist between two fields of spirals." },
  { slug: "indigo-cloud-midi", name: "Combo Batik Indigo Dress", price: 180000, category: "dresses", color: "Indigo and white", sizes: W, isNew: true, description: "Cloudy blue and white above and below a deep navy panel, with a zip neckline and side pockets." },
  // Two-piece sets
  { slug: "burgundy-diamond-set", name: "Hand-Dyed Batik Indigo Set in Brick Red", price: 180000, category: "sets", color: "Brick red and blush", sizes: W, isNew: true, description: "A collared short-sleeve top and very wide trousers, patterned with tie-dye diamonds and checks." },
  { slug: "indigo-patchwork-jacket-set", name: "Patchwork Jacket Set", price: 190000, category: "sets", color: "Navy and white", sizes: W, isNew: true, description: "A patchwork jacket with a peplum shape, over wide trousers in striped tie-dye." },
  { slug: "rust-ombre-set", name: "Hand-Dyed Batik Pant Set in Gradient Brown", price: 180000, category: "sets", color: "Rust and sand", sizes: W, isNew: true, description: "A one-shoulder rust top with wide-leg trousers that deepen from sand to rust." },
  { slug: "indigo-ombre-set", name: "Gradient Indigo Denim-Look Pant Set", price: 180000, category: "sets", color: "Navy and blue", sizes: W, isNew: true, description: "A wide-neck navy top with wide-leg trousers that fade from blue into navy." },
  { slug: "navy-peplum-stripe-set", name: "Asoke Pant Set", price: 220000, category: "sets", color: "Navy and gold", sizes: W, isNew: true, description: "A textured peplum top with toggle fastenings, paired with striped straight-leg trousers." },
  { slug: "indigo-circle-blouse-set", name: "The Hope Set", price: 180000, category: "sets", color: "Navy and white", sizes: W, isNew: true, description: "A navy blouse with tie-dye circles and gathered sleeves, over wide striped trousers." },
  { slug: "indigo-tee-stripe-set", name: "Red Piped Pants and Crop Top", price: 180000, category: "sets", color: "Navy, white and red", sizes: W, isNew: true, description: "A tie-dye tee with bold striped wide-leg trousers, finished with a red side stripe." },
  { slug: "indigo-starburst-jacket-set", name: "Open Jacket Indigo Pant Set", price: 180000, category: "sets", color: "Indigo and white", sizes: W, isNew: true, description: "A collarless jacket with corded fastenings and matching trousers, scattered with starbursts." },
  { slug: "navy-eyelet-ring-set", name: "Culottes and Top", price: 200000, category: "sets", color: "Navy and white", sizes: W, isNew: true, description: "A loose, wide-sleeved top and cropped wide trousers in navy eyelet, marked with white rings." },
  // Jumpsuits
  { slug: "emerald-halter-jumpsuit", name: "Jumpsuit with Halter Neck", price: 170000, category: "jumpsuits", color: "Green and navy", sizes: W, isNew: true, description: "A gathered halter neck, a tasselled tie belt and dramatic wide legs." },
  { slug: "green-patchwork-halter-jumpsuit", name: "Halter Neck Suit", price: 170000, category: "jumpsuits", color: "Green and black", sizes: W, isNew: true, description: "Leaves, stripes and dots in panels of green on black, with a halter neck and side pockets." },
  { slug: "midnight-tie-dye-jumpsuit", name: "Pantsuit", price: 160000, category: "jumpsuits", color: "Navy and white", sizes: W, isNew: true, description: "Short sleeves, a fitted waist and very wide legs, with a fine red line down the side." },
];

export type Collection = {
  title: string;
  intro: string;
  match: (p: Product) => boolean;
};

const inCategory = (c: Category) => (p: Product) => p.category === c;

export const collections: Record<string, Collection> = {
  new: { title: "New in", intro: "The latest pieces to join the collection.", match: (p) => !!p.isNew },
  women: { title: "Women", intro: "Caftans, dresses, sets and jumpsuits in batik, tie-dye and lace.", match: () => true },
  dresses: { title: "Dresses", intro: "From morning to late dinner.", match: inCategory("dresses") },
  caftans: { title: "Caftans", intro: "Floor-length, easy and full of color.", match: inCategory("caftans") },
  sets: { title: "Two-piece sets", intro: "Tops and trousers made to be worn together.", match: inCategory("sets") },
  jumpsuits: { title: "Jumpsuits", intro: "One piece, wide legs, done.", match: inCategory("jumpsuits") },
};

const bySlug = new Map(products.map((p) => [p.slug, p]));
export const getProduct = (slug: string) => bySlug.get(slug);

export const productImage = (slug: string) => `/images/products/${slug}.jpg`;
export const productDetailImage = (slug: string) => `/images/products/${slug}-detail.jpg`;

export function relatedProducts(product: Product, count = 4) {
  const score = (p: Product) => (p.category === product.category ? 1 : 0);
  return products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}

export function searchProducts(query: string) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return products.filter((p) => {
    const words = `${p.name} ${p.color} ${p.category}`.toLowerCase().split(/\s+/);
    return terms.every((t) => words.some((w) => w.startsWith(t)));
  });
}

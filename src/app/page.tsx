import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { Rail } from "@/components/rail";
import { collections, getProduct, productImage, products, type Category } from "@/lib/products";

const evening = ["scarlet-halter-gown", "red-spiral-midi"].map((s) => getProduct(s)!);
// A piece may appear only once per page, or its photo transition has two sources.
const latest = (category: Category) =>
  products.filter((p) => p.isNew && p.category === category && !evening.includes(p)).slice(0, 3);
const newIn = (["caftans", "dresses", "sets", "jumpsuits"] as const).flatMap(latest);

const index = [
  { slug: "dresses", image: productImage("batik-crepe-dress") },
  { slug: "caftans", image: productImage("celebration-caftan-orange") },
  { slug: "sets", image: productImage("burgundy-diamond-set") },
  { slug: "jumpsuits", image: productImage("emerald-halter-jumpsuit") },
  { slug: "tailoring", image: productImage("windowpane-suit") },
  { slug: "outerwear", image: productImage("sable-wrap-coat") },
  { slug: "evening", image: productImage("cape-train-gown") },
];

const doors = [
  { label: "Women", href: "/shop/women", image: "/images/editorial/women-midnight-wave.jpg", alt: "Woman in the black, gray and navy Midnight Wave Caftan" },
  { label: "Men", href: "/shop/men", image: "/images/editorial/men.jpg", alt: "Man in a camel blazer and pale jeans seated on a wooden stool" },
];

export default function Home() {
  return (
    <>
      {/* Hero: the copy sits on the same wall color as the photograph. */}
      <section className="relative grid overflow-clip bg-[#f1e5e3] lg:-mt-(--header) lg:h-[calc(100svh-2.25rem)] lg:min-h-160 lg:grid-cols-[1.32fr_1fr]">
        <div className="relative order-2 overflow-clip max-lg:order-1 max-lg:aspect-4/5 max-lg:max-h-[78svh] max-lg:w-full">
          <Image
            src="/images/editorial/hero-sunset-wave.jpg"
            alt="Model walking in the Celebration Caftan, a floor-length design with sheer panels of peach, orange, brown and berry"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width:1024px) 50vw, 100vw"
            className="hero-photo object-cover object-top"
          />
        </div>
        <div className="order-1 flex flex-col justify-end px-[clamp(1rem,4vw,3.5rem)] py-10 max-lg:order-2 lg:pt-[calc(var(--header)+2rem)] lg:pb-16">
          <h1 className="font-display text-poster">
            <span className="hero-line"><span>Dress like</span></span>
            <span className="hero-line"><span style={{ "--i": 1 } as React.CSSProperties}>you mean it</span></span>
          </h1>
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/shop/new" className="btn">Shop new in</Link>
            <Link href="/product/celebration-caftan-orange" className="underlined">See the Celebration Caftan</Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap mb-10 flex items-end justify-between gap-6">
          <h2 className="font-display text-title">New this season</h2>
          <Link href="/shop/new" className="underlined shrink-0">View all</Link>
        </div>
        <Rail label="New this season">
          {newIn.map((p) => (
            <li key={p.slug} className="w-[68vw] shrink-0 snap-start sm:w-[42vw] lg:w-[23vw]">
              <ProductCard product={p} sizes="(min-width:1024px) 23vw, (min-width:640px) 42vw, 68vw" />
            </li>
          ))}
        </Rail>
      </section>

      <section aria-label="Shop women and men" className="grid gap-1 md:grid-cols-2">
        {doors.map((d) => (
          <Link key={d.label} href={d.href} className="group relative block aspect-4/5 overflow-clip bg-studio">
            <div className="parallax absolute -inset-y-[8%] inset-x-0">
              <Image src={d.image} alt={d.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-1000 ease-out-soft group-hover:scale-104" />
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-ink/70 to-transparent to-45%" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-paper md:p-10">
              <h2 className="font-display text-poster">{d.label}</h2>
              <span className="underlined mb-2">Shop</span>
            </div>
          </Link>
        ))}
      </section>

      <section className="wrap py-28 md:py-44">
        <p className="mx-auto max-w-[22ch] text-center font-display text-[clamp(2rem,1rem+4vw,4.5rem)] leading-[1.15]">
          <span className="ink-in">Fewer pieces, better chosen. Clothes with a clear line, made to be worn often.</span>
        </p>
        <p className="mt-10 text-center"><Link href="/our-story" className="underlined">Our story</Link></p>
      </section>

      <section className="bg-signal-deep text-paper">
        <div className="grid lg:grid-cols-2">
          <div className="unveil relative aspect-4/5 lg:aspect-auto lg:min-h-[56rem]">
            <Image src="/images/editorial/evening.jpg" alt="Two women in deep red sequinned and pleated evening wear" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[50%_25%]" />
          </div>
          <div className="flex flex-col justify-between gap-14 px-[clamp(1rem,4vw,3.5rem)] py-14 lg:py-20">
            <div>
              <h2 className="font-display text-poster">After dark</h2>
              <p className="mt-6 max-w-md text-lg">Sequins, sweep and a great deal of red. Gowns and dresses for the nights you plan an outfit around.</p>
              <Link href="/shop/evening" className="underlined mt-6 inline-block">Shop evening</Link>
            </div>
            <div className="grid grid-cols-2 gap-4 md:gap-6 [&_.text-mute]:text-paper/75 [&_button:not(:hover,[aria-pressed=true])]:text-ink">
              {evening.map((p) => (
                <ProductCard key={p.slug} product={p} sizes="(min-width:1024px) 22vw, 46vw" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="index wrap grid items-center gap-12 py-24 md:py-36 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="mb-6 text-lg text-mute">Shop by category</h2>
          <ul className="index-list">
            {index.map((c, i) => (
              <li key={c.slug} className="reveal border-b border-line">
                <Link href={`/shop/${c.slug}`} data-i={i} className="block py-3 font-display text-[clamp(2rem,1rem+3.6vw,4.25rem)] leading-tight transition-colors duration-300">
                  {collections[c.slug].title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden className="relative aspect-3/4 overflow-clip bg-studio max-lg:hidden">
          {index.map((c, i) => (
            <div key={c.slug} data-img={i} className="index-image absolute inset-0">
              <Image src={c.image} alt="" fill sizes="36vw" className="object-cover object-[50%_20%]" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

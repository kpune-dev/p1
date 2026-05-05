import { Link } from "react-router-dom";
import heroImg from "@/assets/hero-luxury.jpg";
import signatureImg from "@/assets/signature-piece.jpg";
import { regions } from "@/data/products";
import ProductCard from "@/components/site/ProductCard";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { ArrowRight } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";

const Index = () => {
  const { products, loading } = useProducts();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* FULLSCREEN HERO */}
      <section className="relative h-[90vh] md:h-screen overflow-hidden">
        <img
          src={heroImg}
          alt="Premium Indian gold jewelry collection"
          width={1920}
          height={1080}
          fetchPriority="high"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="container pb-16 md:pb-24">
            <p className="text-[10px] uppercase tracking-luxe text-gold mb-4">Est. 1985 · Kolhapur</p>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white leading-[1.05] max-w-2xl">
              Tradition Across India
            </h1>
            <p className="font-display text-lg md:text-xl text-white/70 mt-3 italic">
              Shri Kripa Alankar
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 mt-8 text-[11px] uppercase tracking-luxe text-white border border-white/40 px-8 py-3 hover:bg-white hover:text-foreground transition-colors"
            >
              Explore Collection <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SHOP BY REGION */}
      <section className="container py-20 md:py-28">
        <div className="text-center mb-14">
          <p className="text-[10px] uppercase tracking-luxe text-gold mb-3">Shop by Region</p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground">
            Three Traditions, One Heritage
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {regions.map((r) => (
            <Link key={r.key} to={`/shop?region=${r.key}`} className="group block relative overflow-hidden aspect-[3/4]">
              <img
                src={r.image}
                alt={r.title}
                loading="lazy"
                width={800}
                height={1000}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 md:p-8">
                <h3 className="font-display text-2xl md:text-3xl text-white">{r.title}</h3>
                <p className="text-white/60 text-[11px] uppercase tracking-luxe mt-2">{r.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="container">
          <div className="flex items-end justify-between mb-12 gap-6 flex-wrap">
            <div>
              <p className="text-[10px] uppercase tracking-luxe text-gold mb-3">Featured</p>
              <h2 className="font-display text-3xl md:text-5xl text-foreground">Most Loved Pieces</h2>
            </div>
            <Link to="/shop" className="text-[11px] uppercase tracking-luxe text-foreground/50 hover:text-gold border-b hairline pb-1 flex items-center gap-2">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          {loading ? (
            <p className="text-muted-foreground text-center py-10">Loading…</p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {products.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* SIGNATURE PIECE */}
      <section className="container py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="overflow-hidden aspect-square bg-secondary">
            <img
              src={signatureImg}
              alt="Signature bridal necklace with emeralds and rubies"
              loading="lazy"
              width={1024}
              height={1024}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="max-w-md">
            <p className="text-[10px] uppercase tracking-luxe text-gold mb-4">Signature Piece</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground leading-tight">
              Royal Heritage Necklace
            </h2>
            <div className="divider-thin w-12 my-6" />
            <p className="text-muted-foreground leading-relaxed">
              A masterpiece of 22K gold adorned with natural emeralds, rubies and pearls — handcrafted by
              master karigars over 120 hours. This bridal necklace embodies three generations of goldsmithing excellence.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 text-[10px] uppercase tracking-luxe text-muted-foreground">
              <div><p className="font-display text-xl text-foreground normal-case tracking-normal mb-1">22K</p>Pure Gold</div>
              <div><p className="font-display text-xl text-foreground normal-case tracking-normal mb-1">78g</p>Weight</div>
              <div><p className="font-display text-xl text-foreground normal-case tracking-normal mb-1">BIS</p>Hallmarked</div>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 mt-10 text-[11px] uppercase tracking-luxe text-foreground border-b border-foreground pb-1 hover:text-gold hover:border-gold transition-colors"
            >
              View in Collection <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 md:py-28 bg-secondary/40">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-[10px] uppercase tracking-luxe text-gold mb-3">Gallery</p>
            <h2 className="font-display text-3xl md:text-5xl text-foreground">From Our Studio</h2>
          </div>
          {loading ? (
            <p className="text-muted-foreground text-center py-10">Loading…</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {products.slice(0, 6).map(p => (
                <div key={p.id} className="group relative overflow-hidden aspect-square bg-secondary cursor-pointer">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    width={600}
                    height={600}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* HERITAGE STRIP */}
      <section className="container py-20 md:py-28 text-center max-w-2xl mx-auto">
        <p className="text-[10px] uppercase tracking-luxe text-gold mb-4">Since 1985</p>
        <h2 className="font-display text-3xl md:text-4xl text-foreground leading-snug">
          Four decades of handcrafting traditional Indian jewellery in the heart of Kolhapur.
        </h2>
        <p className="text-muted-foreground mt-6 leading-relaxed">
          Shri Kripa Alankar brings together the finest regional traditions — Maharashtrian, Kerala, and Gujarati —
          in 22K BIS-hallmarked gold, handcrafted by master artisans.
        </p>
        <Link
          to="/about"
          className="inline-flex items-center gap-2 mt-8 text-[11px] uppercase tracking-luxe text-foreground/60 hover:text-gold border-b hairline pb-1"
        >
          Our Story <ArrowRight className="w-3 h-3" />
        </Link>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;

import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { ShoppingCart, Menu, X } from "lucide-react";
import { Instagram } from "lucide-react";
import logo from "./assets/logo.png";

// ASSETS
import sculpt from "./assets/shelves.png";
import work1 from "./assets/work1.jpg";
import work2 from "./assets/work2.jpg";
import work3 from "./assets/work3.jpg";
import fontLogo from "./assets/font-transparent.png";

// UTIL
const Container = ({ children, className = "" }) => (
  <div className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

// Simple buttons using Tailwind classes you already have in index.css (.btn, .btn-primary, .btn-outline)
const Button = ({ children, href, variant = "primary", className = "", ...props }) => {
  const cls = variant === "primary" ? "btn btn-primary" : "btn btn-outline";
  return href ? (
    <a href={href} className={`${cls} ${className}`} {...props}>{children}</a>
  ) : (
    <button className={`${cls} ${className}`} {...props}>{children}</button>
  );
};


function Footer() {
  return (
    <footer
      className="border-t mt-16"
      style={{ borderColor: "var(--accent)", backgroundColor: "var(--bg)" }}
    >
      <Container className="flex flex-col md:flex-row items-center justify-between py-6 gap-4">
        {/* Left: logo + name */}
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Sculpt Ceramics logo"
            className="h-9 w-9 object-cover rounded-full border border-[var(--accent)]"
          />
<Link to="/" className="flex items-center">
            <span className="text-sm hover:underline text-[var(--primary)]">Sculpt Ceramics</span>
</Link>
        </div>

        {/* Right: links + Instagram */}
        <div className="flex items-center gap-6">
          <a href="#about" className="text-sm hover:underline text-[var(--primary)]">
            About
          </a>
          <a href="#stockists" className="text-sm hover:underline text-[var(--primary)]">
            Stockists
          </a>
          <a href="#contact" className="text-sm hover:underline text-[var(--primary)]">
            Contact
          </a>
          <a
            href="https://www.instagram.com/sculpt_ceramics/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70 transition"
            aria-label="Instagram"
            title="@sculpt_ceramics"
          >
            <Instagram className="h-5 w-5" style={{ color: "var(--primary)" }} />
          </a>
        </div>
      </Container>
    </footer>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur bg-[color:var(--bg)/.88]"
      style={{ borderColor: "var(--accent)" }}
    >
      <Container className="flex h-16 items-center justify-between">
        {/* Left: logo + brand */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Sculpt Ceramics logo" className="h-9 w-9 object-cover rounded-full border border-[var(--accent)]" />
          <Link to="/" className="flex items-center">
<a href="#home" className="text-sm hover:underline text-[var(--primary)]">Sculpt Ceramics</a>
</Link>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/shop" className="text-sm hover:underline text-[var(--primary)]">Shop</Link>
          <a href="#about" className="text-sm hover:underline text-[var(--primary)]">About</a>
          <a href="#stockists" className="text-sm hover:underline text-[var(--primary)]">Stockists</a>
          <a href="#contact" className="text-sm hover:underline text-[var(--primary)]">Contact</a>

          <a href="#cart" aria-label="Cart">
            <ShoppingCart className="h-5 w-5" />
          </a>

          {/* Instagram icon */}
          <a
            href="https://www.instagram.com/sculpt_ceramics/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70 transition"
            aria-label="Instagram"
            title="@sculpt_ceramics"
          >
            <Instagram className="h-5 w-5" style={{ color: "var(--primary)" }} />
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden rounded-xl px-3 py-2 border"
          style={{ borderColor: "var(--accent)", background: "var(--card)" }}
          onClick={() => setOpen(v => !v)}
          aria-label="Open menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {/* Mobile sheet */}
      {open && (
        <div className="md:hidden border-t" style={{ borderColor: "var(--accent)" }}>
          <Container className="py-3">
            <Link to="/shop" className="block py-2 text-[var(--primary)]" onClick={() => setOpen(false)}>
              Shop
            </Link>
            <a href="#about" className="block py-2 text-[var(--primary)]" onClick={() => setOpen(false)}>
              About
            </a>
            <a href="#stockists" className="block py-2 text-[var(--primary)]" onClick={() => setOpen(false)}>
              Stockists
            </a>
            <a href="#contact" className="block py-2 text-[var(--primary)]" onClick={() => setOpen(false)}>
              Contact
            </a>

            {/* Icons row */}
            <div className="mt-2 flex items-center gap-4">
              <a href="#cart" className="py-2" aria-label="Cart" onClick={() => setOpen(false)}>
                <ShoppingCart className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/sculpt_ceramics/"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 hover:opacity-70 transition"
                aria-label="Instagram"
                title="@sculpt_ceramics"
                onClick={() => setOpen(false)}
              >
                <Instagram className="h-5 w-5" style={{ color: "var(--primary)" }} />
              </a>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}

// HOME PAGE
function Home() {
  return (
    <>
      {/* Top Photo Banner with overlay text */}
      <section className="relative w-full">
        <img src={sculpt} alt="Pottery being sculpted" className="w-full h-[80vh] object-cover object-top" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center">
      <Link to="/" className="flex items-center">
        <img
          src={fontLogo}
          alt="Sculpt Ceramics Logo"
          className="h-30 w-auto" // adjust height as needed
        />
      </Link>
        </div>
      </section>

      {/* Featured Works (just images, no shop info) */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="text-center mb-8 sm:mb-10">
            <p className="uppercase tracking-[0.2em] text-xs text-[var(--secondary)]">Featured</p>
            <h2 className="h-serif text-3xl sm:text-4xl font-semibold tracking-tight">Selected Works</h2>
            <p className="mt-3 text-[var(--primary)]">Three pieces from recent small-batch firings.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[work1, work2, work3].map((src, i) => (
              <figure key={i} className="card overflow-hidden">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={src} alt={`Work ${i+1}`} className="h-full w-full object-cover" loading="lazy" decoding="async" />
                </div>
              </figure>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/shop" className="btn btn-outline">Shop these pieces</Link>
          </div>
        </Container>
      </section>

    <section className="py-12 sm:py-16">
  <Container>
    <div className="text-center mb-8">
      <p className="uppercase tracking-[0.2em] text-xs text-[var(--secondary)]">Instagram</p>
      <h2 className="h-serif text-3xl sm:text-4xl font-semibold">@sculpt_ceramics</h2>
      <p className="mt-3 text-[var(--primary)]">
        <a className="underline" href="https://www.instagram.com/sculpt_ceramics/" target="_blank" rel="noopener noreferrer">
          Follow on Instagram
      <p className="mt-3 text-[var(--primary)]">
  <a
    className="inline-flex hover:opacity-70 transition"
    href="https://www.instagram.com/sculpt_ceramics/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
    <Instagram className="h-6 w-6" />
  </a>
</p>
        </a>
      </p>
    </div>
  </Container>
</section>

<Footer />
    </>
  );
}

// SHOP PAGE
function Shop() {
  const products = [
    {
      id: "low-bowl-shell",
      title: "Low Bowl — Shell",
      blurb: "Shallow stoneware bowl with soft rim; perfect for fruit or salads.",
      price: 110,
      image: work1,
      buyUrl: "https://yourshop.myshopify.com/products/low-bowl-shell",
    },
    {
      id: "bud-vase-cloud",
      title: "Bud Vase — Cloud",
      blurb: "Matte, cloud‑white glaze; ideal for single stems and small arrangements.",
      price: 65,
      image: work2,
      buyUrl: "https://yourshop.myshopify.com/products/bud-vase-cloud",
    },
    {
      id: "everyday-mug-sand",
      title: "Everyday Mug — Sand",
      blurb: "Comfort handle, balanced weight, and a satin sand glaze.",
      price: 52,
      image: work3,
      buyUrl: "https://yourshop.myshopify.com/products/everyday-mug-sand",
    },
  ];
  const fmt = (n) => new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(n);

  return (
    <>
      <section className="py-12 sm:py-16">
        <Container>
          <div className="text-center mb-8 sm:mb-10">
            <p className="uppercase tracking-[0.2em] text-xs text-[var(--secondary)]">Shop</p>
            <h1 className="h-serif text-3xl sm:text-4xl font-semibold tracking-tight">Available Pieces</h1>
            <p className="mt-3 text-[var(--primary)]">Small batches — each piece varies slightly.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((p) => (
              <article key={p.id} className="card">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover" loading="lazy" decoding="async" />
                </div>
                <div className="p-5">
                  <h3 className="font-medium">{p.title}</h3>
                  <p className="mt-2 text-sm text-[var(--primary)]">{p.blurb}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm font-medium">{fmt(p.price)}</span>
                    <a
                      href={p.buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary text-xs"
                      aria-label={`Buy ${p.title} on Shopify`}
                    >
                      Buy on Shopify
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export default function App() {
  return (
    <div className="bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        {/* Fallback: go home */}
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}
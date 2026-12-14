"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, MessageCircle, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import NavDropdown, { type ItemMenu } from "@/components/NavDropdown";
import Buscador from "@/components/Buscador";

// Destinos reales del sitio. Los menús desplegables llevan `items`; el resto son enlaces simples.
const HOGAR = "/green-fiber/hogar";
const navLinks: { href: string; label: string; items?: ItemMenu[] }[] = [
  { href: "/", label: "Inicio" },
  {
    href: "/green-fiber",
    label: "Green Fiber",
    items: [
      { label: "Inicio Green Fiber", href: "/green-fiber" },
      {
        label: "HOME",
        hijos: [
          { label: "Cristales, gafas y pantallas", href: `${HOGAR}#cristales-gafas-y-pantallas` },
          { label: "Cocina y hogar", href: `${HOGAR}#cocina` },
          { label: "Pisos y superficies", href: `${HOGAR}#pisos-y-superficies` },
          { label: "Kits de limpieza", href: `${HOGAR}#kits` },
        ],
      },
      { label: "CARE", href: "/green-fiber/care" },
      { label: "AUTO PULIDO", href: "/green-fiber/auto" },
      { label: "FIBRAS ECOLÓGICAS", href: `${HOGAR}#home-s15-coral` },
    ],
  },
  {
    href: "/#celion",
    label: "Bienestar Integral",
    // En el mismo orden en que aparecen en la página.
    items: [
      { label: "Cellergy BOOST", href: "/#cellergy-boost" },
      { label: "NEUROcell", href: "/#neurocell" },
      { label: "Celion POWER", href: "/#celion-power" },
      { label: "MUNO T", href: "/#muno-t" },
      { label: "Multydrink", href: "/#multydrink" },
      { label: "StemRenu", href: "/#stemrenu" },
      { label: "Calcio para Adultos", href: "/#calcio-para-adultos" },
      { label: "Probióticos 10+", href: "/#probioticos-10" },
      { label: "Cellagen GLOW", href: "/#cellagen-glow" },
      { label: "Biomega", href: "/#biomega" },
      { label: "E-Omega 3", href: "/#e-omega-3" },
      { label: "USANA Probiotic", href: "/#usana-probiotic" },
    ],
  },
  {
    href: "/#cuidado",
    label: "Cuidado Personal",
    items: [
      { label: "Bloqueadores solares", href: "/#bloqueadores-solares" },
      { label: "Jabones naturales", href: "/#jabones-naturales" },
      { label: "Salud oral", href: "/#salud-oral" },
      { label: "Higiene bucal", href: "/#higiene-bucal" },
      { label: "Shampoos", href: "/#cuidado" },
    ],
  },
  { href: "/#asesora", label: "Nosotros" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openCart, totalItems } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-shadow duration-300 bg-white ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="Tu Tienda de la Salud"
              width={220}
              height={60}
              className="h-10 lg:h-12 w-auto"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-2.5 lg:gap-8">
            {navLinks.map((link) =>
              link.items ? (
                <NavDropdown key={link.href} id={link.label} label={link.label} items={link.items} variant="desktop" />
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="whitespace-nowrap text-[13px] lg:text-sm font-medium text-[#5A6478] hover:text-[#1B3A7A] transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}

            <Buscador className="p-2" />

            {/* Carrito */}
            <button
              onClick={openCart}
              className="relative p-2 text-[#1B3A7A] hover:text-[#3ED9C4] transition-colors"
              aria-label="Abrir carrito"
            >
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#3ED9C4] text-[#1B3A7A] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </button>

            <a
              href="https://wa.me/573203358826"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escríbenos por WhatsApp"
              className="flex items-center gap-2 whitespace-nowrap bg-[#25D366] text-white px-3 lg:px-5 py-2.5 rounded-full text-[13px] lg:text-sm font-semibold hover:bg-[#20b858] transition-colors"
            >
              <MessageCircle size={16} />
              <span className="hidden lg:inline">Escríbenos</span>
            </a>
          </div>

          {/* Mobile: carrito + hamburguesa */}
          <div className="md:hidden flex items-center gap-2">
            <Buscador className="p-3" />
            <button
              onPointerDown={openCart}
              style={{ touchAction: "manipulation" }}
              className="relative p-3 text-[#1B3A7A]"
              aria-label="Abrir carrito"
            >
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#3ED9C4] text-[#1B3A7A] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </button>
            <button
              style={{ touchAction: "manipulation" }}
              className="p-3 text-[#1B3A7A]"
              onPointerDown={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 pt-2">
            {navLinks.map((link) =>
              link.items ? (
                <NavDropdown
                  key={link.href}
                  id={link.label}
                  label={link.label}
                  items={link.items}
                  variant="mobile"
                  onNavigate={() => setMenuOpen(false)}
                />
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-2.5 text-sm font-medium text-[#5A6478] hover:text-[#1B3A7A]"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              )
            )}
            <a
              href="https://wa.me/573203358826"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 bg-[#25D366] text-white px-5 py-2.5 rounded-full text-sm font-semibold"
            >
              <MessageCircle size={16} />
              Escríbenos por WhatsApp
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

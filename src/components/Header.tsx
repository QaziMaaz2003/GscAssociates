"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ChevronDown, Menu, ShoppingCart, X } from "lucide-react";
import { useCart } from "@/lib/cart";
import { mainNav, type NavItem } from "@/lib/site";

const isActive = (pathname: string | null, href: string) =>
  pathname !== null && (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

const itemActive = (pathname: string | null, item: NavItem) =>
  "children" in item
    ? pathname !== null && !!item.match && isActive(pathname, item.match)
    : isActive(pathname, item.href);

const linkBase =
  "relative inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-blue-700 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-blue-700 after:transition-all after:duration-300 hover:after:w-full";

function DesktopNav({ pathname }: { pathname: string | null }) {
  return (
    <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
      {mainNav.map((item) => {
        const active = itemActive(pathname, item);
        const tone = active ? "text-blue-700 after:w-full" : "text-slate-700 after:w-0";
        if (!("children" in item)) {
          return (
            <Link key={item.href} href={item.href} className={`${linkBase} ${tone}`} aria-current={active ? "page" : undefined}>
              {item.label}
            </Link>
          );
        }
        return (
          <div key={item.label} className="group relative">
            <button type="button" className={`${linkBase} ${tone}`} aria-haspopup="true">
              {item.label}
              <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
            </button>
            <div className="invisible absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-5 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                {item.children.map((child) => {
                  const childActive = isActive(pathname, child.href);
                  return (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={`block rounded-xl px-4 py-3 transition-colors hover:bg-slate-50 ${childActive ? "bg-blue-50" : ""}`}
                      aria-current={childActive ? "page" : undefined}
                    >
                      <span className={`block text-sm font-semibold ${childActive ? "text-blue-700" : "text-slate-900"}`}>
                        {child.label}
                      </span>
                      {child.description && <span className="mt-0.5 block text-xs text-slate-500">{child.description}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}

function DesktopNavWithPath() {
  return <DesktopNav pathname={usePathname()} />;
}

function MobileNav({ pathname, onNavigate }: { pathname: string | null; onNavigate: () => void }) {
  const linkClass = (href: string) =>
    `block rounded-lg px-4 py-3 text-base font-medium hover:bg-slate-100 ${
      isActive(pathname, href) ? "bg-blue-50 text-blue-700" : "text-slate-800"
    }`;
  return (
    <ul className="flex flex-col gap-1">
      {mainNav.map((item) =>
        "children" in item ? (
          <li key={item.label} className="pt-2">
            <p className="px-4 pb-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">{item.label}</p>
            <ul>
              {item.children.map((child) => (
                <li key={child.href}>
                  <Link href={child.href} onClick={onNavigate} className={linkClass(child.href)}>
                    {child.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ) : (
          <li key={item.href}>
            <Link href={item.href} onClick={onNavigate} className={linkClass(item.href)}>
              {item.label}
            </Link>
          </li>
        )
      )}
      <li className="pt-3">
        <Link
          href="/contact"
          onClick={onNavigate}
          className="block rounded-full bg-blue-700 px-5 py-3 text-center text-sm font-semibold text-white"
        >
          Contact Us
        </Link>
      </li>
    </ul>
  );
}

function MobileNavWithPath({ onNavigate }: { onNavigate: () => void }) {
  return <MobileNav pathname={usePathname()} onNavigate={onNavigate} />;
}

function CartLink({ onClick }: { onClick: () => void }) {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      onClick={onClick}
      className="relative inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-800 transition-colors hover:border-blue-300 hover:text-blue-700"
      aria-label={count > 0 ? `Cart, ${count} item${count === 1 ? "" : "s"}` : "Cart"}
    >
      <ShoppingCart className="h-5 w-5" />
      {count > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-xs font-bold text-slate-900">
          {count}
        </span>
      )}
    </Link>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled || open ? "border-slate-200 shadow-md shadow-slate-900/5" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" onClick={close} aria-label="GSC Associates home">
          <Image
            src="/images/gsc-logo.png"
            alt="GSC Associates"
            width={516}
            height={193}
            priority
            className="h-12 w-auto sm:h-14"
          />
        </Link>

        <Suspense fallback={<DesktopNav pathname={null} />}>
          <DesktopNavWithPath />
        </Suspense>

        <div className="flex items-center gap-3">
          <CartLink onClick={close} />
          <Link
            href="/contact"
            className="hidden rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-700/25 sm:inline-flex"
          >
            Contact Us
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-800 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-slate-200 bg-white px-6 pb-6 pt-4 lg:hidden"
          aria-label="Mobile"
        >
          <Suspense fallback={<MobileNav pathname={null} onNavigate={close} />}>
            <MobileNavWithPath onNavigate={close} />
          </Suspense>
        </nav>
      )}
    </header>
  );
}

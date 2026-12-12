"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Check, EllipsisVertical, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import Image from "next/image";

const appSignInUrl = "https://dashboard.veloraappy.com"
const appSignUpURL = "https://dashboard.veloraappy.com/sign-up"

const trNavItems = [
  { href: "/about", label: "Hakkımızda" },
  { href: "/pricing", label: "Fiyatlandırma" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "Sık Sorulan Sorular" },
  { href: "/contact", label: "İletişim" },
];

const enNavItems = [
  { href: "/en/about", label: "About" },
  { href: "/en/pricing", label: "Pricing" },
  { href: "/en/blog", label: "Blog" },
  { href: "/en/faq", label: "FAQ" },
  { href: "/en/contact", label: "Contact" },
];

interface NavigationProps {
  locale?: "tr" | "en";
}

interface LanguageDropdownProps {
  isEnglish: boolean;
  onNavigate?: () => void;
  openUpward?: boolean;
}

const LanguageDropdown = ({ isEnglish, onNavigate, openUpward = false }: LanguageDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const options = [
    { href: "/", hrefLang: "tr", label: "Türkçe", isActive: !isEnglish },
    { href: "/en", hrefLang: "en", label: "English", isActive: isEnglish },
  ];

  useEffect(() => {
    const closeMenu = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", closeMenu);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeMenu);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <div ref={menuRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isEnglish ? "Choose language" : "Dil seçin"}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className="inline-flex h-12 w-12 cursor-pointer items-center justify-center  bg-white/70 text-slate-700 transition hover:border-slate-300 hover:bg-white hover:text-slate-950"
      >
        <EllipsisVertical className="size-5" />
      </button>

      <div
        role="menu"
        inert={!isOpen}
        className={`absolute right-0 z-50 w-40 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl transition duration-150 ${
          openUpward ? "bottom-full mb-2 origin-bottom-right" : "top-full mt-2 origin-top-right"
        } ${
          isOpen
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        {options.map((option) => (
          <Link
            key={option.hrefLang}
            href={option.href}
            hrefLang={option.hrefLang}
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              onNavigate?.();
            }}
            className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-slate-100 ${
              option.isActive ? "text-slate-950" : "text-slate-600"
            }`}
          >
            {option.label}
            {option.isActive ? <Check className="size-4" aria-hidden="true" /> : null}
          </Link>
        ))}
      </div>
    </div>
  );
};

const Navigation = ({ locale = "tr" }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isEnglish = locale === "en";
  const navItems = isEnglish ? enNavItems : trNavItems;
  const homeUrl = isEnglish ? "/en" : "/";
  const copy = isEnglish
    ? { signIn: "Sign in", signUp: "Get started", openMenu: "Open menu", closeMenu: "Close menu" }
    : { signIn: "Giriş Yap", signUp: "Ücretsiz Başlayın", openMenu: "Menüyü aç", closeMenu: "Menüyü kapat" };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <nav className="relative z-30 w-full">
      <div className="navbar-ambient relative hidden w-full grid-cols-[1fr_auto_1fr] items-center gap-3 lg:grid">
        <div className="flex items-center gap-2 font-semibold tracking-tight justify-self-start">
          <Link href={homeUrl}>
            <Image
              alt="velora-logo"
              src="/Velora.png"
              height={120}
              width={120}
              loading="eager"
              className="h-22 w-22"
            />
          </Link>
        </div>

        <NavigationMenu className="w-auto flex-none justify-self-center">
          {/* Deliberately unstyled container: only the active item carries a pill, as in the
              reference. A bordered wrapper made the whole bar read as a heavy component. */}
          <NavigationMenuList className="flex w-auto items-center justify-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuLink
                    className={`cursor-pointer rounded-xl px-4 py-2.5 text-center text-[0.95rem] font-medium transition ${
                      isActive
                        ? "bg-black/[0.055] text-slate-950"
                        : "text-slate-700 hover:bg-black/[0.035] hover:text-slate-950"
                    }`}
                    href={item.href}
                  >
                    {item.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-3 justify-self-end">
          <Link
            href={appSignInUrl}
            className="text-[0.95rem] font-medium text-slate-700 transition hover:text-slate-950"
          >
            {copy.signIn}
          </Link>
          <Link href={appSignUpURL}>
            <Button
              className="group h-12 cursor-pointer gap-1.5 rounded-xl bg-slate-950 px-6 text-[0.95rem] font-semibold text-white transition hover:bg-slate-800"
            >
              {copy.signUp}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Button>
          </Link>
          <LanguageDropdown isEnglish={isEnglish} />
        </div>
      </div>

      <div className="flex w-full items-center justify-between px-1 py-2 lg:hidden">
        <Link href={homeUrl} className="flex items-center justify-start">
          <Image
            alt="velora-logo"
            src="/Velora.png"
            height={80}
            width={80}
            loading="eager"
            className="h-14 w-14"
          />
        </Link>

        <button
          type="button"
          aria-label={isOpen ? copy.closeMenu : copy.openMenu}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center text-slate-900 transition"
        >
          <span className="relative h-5 w-5">
            <Menu
              className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${
                isOpen ? "scale-75 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"
              }`}
            />
            <X
              className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${
                isOpen ? "scale-100 rotate-0 opacity-100" : "scale-75 -rotate-90 opacity-0"
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`fixed inset-0 z-40 lg:hidden ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        inert={!isOpen}
      >
        <div
          onClick={() => setIsOpen(false)}
          className={`absolute inset-0 bg-slate-950/30 transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          className={`absolute inset-0 flex min-h-screen flex-col bg-[radial-gradient(circle_at_top,#ffffff_0%,#f5f1ff_38%,#ede8ff_100%)] px-6 pb-10 pt-5 text-slate-950 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between">
            <Link href={homeUrl} onClick={() => setIsOpen(false)}>
              <Image
                alt="velora-logo"
                src="/Velora.png"
                height={88}
                width={88}
                className="h-14 w-14"
              />
            </Link>

            <button
              type="button"
              aria-label={copy.closeMenu}
              onClick={() => setIsOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center text-slate-900 transition"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-center">
            <div className="space-y-3">
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-1 py-3 text-2xl font-semibold tracking-tight text-slate-950 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                  style={{ transitionDelay: isOpen ? `${120 + index * 60}ms` : "0ms" }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div
            className={`space-y-3 transition-all duration-500 ${
              isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: isOpen ? "320ms" : "0ms" }}
          >
            <div className="flex items-center gap-2">
              <Link href={appSignUpURL} onClick={() => setIsOpen(false)} className="block flex-1">
                <Button
                  size="lg"
                  className="h-12 w-full rounded-xl text-base font-semibold shadow-none"
                >
                  {copy.signUp}
                </Button>
              </Link>
              <LanguageDropdown isEnglish={isEnglish} onNavigate={() => setIsOpen(false)} openUpward />
            </div>
            <Link href={appSignInUrl} onClick={() => setIsOpen(false)} className="block">
              <Button
                variant="ghost"
                size="lg"
                className="h-12 w-full rounded-full text-base font-semibold text-slate-900 shadow-none"
              >
                {copy.signIn}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

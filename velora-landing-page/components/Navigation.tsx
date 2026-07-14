"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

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
  { href: "/pricing/", label: "Fiyatlandırma" },
  { href: "/faq", label: "Sıkça Sorulan Sorular" },
  { href: "/contact", label: "İletişim" },
];

const enNavItems = [
  { href: "/en/#features", label: "Features" },
  { href: "/en/#pricing", label: "Pricing" },
  { href: "/en/#faq", label: "FAQ" },
  { href: "mailto:iletisim@veloraappy.com", label: "Contact" },
];

interface NavigationProps {
  locale?: "tr" | "en";
}

const Navigation = ({ locale = "tr" }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const isEnglish = locale === "en";
  const navItems = isEnglish ? enNavItems : trNavItems;
  const homeUrl = isEnglish ? "/en" : "/";
  const languageUrl = isEnglish ? "/" : "/en";
  const copy = isEnglish
    ? { signIn: "Sign in", signUp: "Get started", openMenu: "Open menu", closeMenu: "Close menu", language: "Türkçe" }
    : { signIn: "Giriş Yap", signUp: "Kayıt Ol", openMenu: "Menüyü aç", closeMenu: "Menüyü kapat", language: "English" };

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
              className="h-22 w-22"
            />
          </Link>
        </div>

        <NavigationMenu className="w-auto flex-none justify-self-center">
          <NavigationMenuList className="flex w-auto flex-wrap items-center justify-center gap-2">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.href}>
                <NavigationMenuLink
                  className="cursor-pointer rounded-md px-4 py-2 text-center text-sm font-medium transition hover:bg-accent hover:text-accent-foreground"
                  href={item.href}
                >
                  {item.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2 justify-self-end">
          <Link href={languageUrl} hrefLang={isEnglish ? "tr" : "en"}>
            <Button variant="ghost" size="sm" className="cursor-pointer">
              {copy.language}
            </Button>
          </Link>
          <Link href={appSignInUrl}>
            <Button variant="ghost" size="sm" className="cursor-pointer">
              {copy.signIn}
            </Button>
          </Link>
          <Link href={appSignUpURL}>
            <Button size="sm" className="cursor-pointer">
              {copy.signUp}
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex w-full items-center justify-between px-1 py-2 lg:hidden">
        <Link href={homeUrl} className="flex items-center justify-start">
          <Image
            alt="velora-logo"
            src="/Velora.png"
            height={80}
            width={80}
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
        aria-hidden={!isOpen}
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
            <Link href={languageUrl} onClick={() => setIsOpen(false)} className="block">
              <Button variant="outline" size="lg" className="h-12 w-full rounded-full text-base font-semibold text-slate-900 shadow-none">
                {copy.language}
              </Button>
            </Link>
            <Link href={appSignUpURL} onClick={() => setIsOpen(false)} className="block">
              <Button
                size="lg"
                className="h-12 w-full rounded-full text-base font-semibold shadow-none"
              >
                {copy.signUp}
              </Button>
            </Link>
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

"use client";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { DownloadAppTrigger } from "@/components/layout/download-app-trigger";
const links = [
  ["How it works", "/#how-it-works"],
  ["Features", "/#features"],
  ["FAQ", "/#faq"],
] as const;
export function Header() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  return (
    <header
      className="site-header"
      ref={header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setOpen(false);
      }}
    >
      <div className="container header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="Limbuzz home"
          onClick={() => setOpen(false)}
        >
          <Image
            className="header-wordmark"
            src="/brand/limbuzz-wordmark.svg"
            alt="Limbuzz"
            width={176}
            height={40}
            priority
          />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <DownloadAppTrigger className="header-cta" />
        <button
          className="menu-toggle"
          ref={trigger}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen(!open)}
        >
          <span aria-hidden="true">
            {open ? <X size={20} /> : <Menu size={20} />}
          </span>
        </button>
      </div>
      <motion.nav
        id="mobile-navigation"
        className="mobile-nav container"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        inert={!open}
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
          y: open ? 0 : -8,
        }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                height: { type: "spring", stiffness: 360, damping: 34 },
                opacity: { duration: 0.16, ease: "easeOut" },
                y: { type: "spring", stiffness: 360, damping: 34 },
              }
        }
        style={{ pointerEvents: open ? "auto" : "none" }}
      >
        <div className="mobile-nav-links">
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <DownloadAppTrigger
            className="mobile-nav-download"
            mobileArrow
            onActivate={() => setOpen(false)}
          />
        </div>
      </motion.nav>
    </header>
  );
}

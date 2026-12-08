
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Headphones, Mail, MapPin, Menu, X } from "lucide-react";
import type { HeaderData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Header({ data }: { data: HeaderData }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(
    data.links[0]?.href ?? "#home"
  );

  const headerRef = useRef<HTMLElement>(null);
  const hold = useRef(0);
  const bar = data.top_bar;

  const go = (href: string) => {
    hold.current = Date.now() + 900;
    setOpen(false);
    setActive(href);

    const next = `${window.location.pathname}${href}`;
    if (`${window.location.pathname}${window.location.hash}` !== next) {
      window.history.pushState(null, "", next);
    }

    const el = document.getElementById(href.replace("#", ""));

    if (!el) return;

    const headerHeight =
      headerRef.current?.offsetHeight ?? 140;

    window.scrollTo({
      top: Math.max(
        0,
        el.getBoundingClientRect().top +
          window.scrollY -
          headerHeight
      ),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const onScroll = () => {
      if (Date.now() < hold.current) return;
      const marker =
        (headerRef.current?.offsetHeight ?? 140) + 80;

      let current = data.links[0]?.href ?? "#home";

      data.links.forEach((link) => {
        const el = document.getElementById(
          link.href.replace("#", "")
        );

        if (el && el.getBoundingClientRect().top <= marker) {
          current = link.href;
        }
      });

      setActive(current);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", onScroll);
  }, [data.links]);

  const contacts = [
    {
      icon: Headphones,
      label: bar.emergency_label,
      value: bar.phone,
      href: bar.phone_href,
    },
    {
      icon: Mail,
      label: bar.email_label,
      value: bar.email,
      href: bar.email_href,
    },
    {
      icon: MapPin,
      label: bar.location_label,
      value: bar.address,
      href: "",
    },
  ];

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-white shadow-sm"
    >
      {/* TOP NAVY BLUE DIAGONAL STRIP */}
      <div className="relative h-[4px] w-full bg-white lg:h-[6px]">
        <div
          className="absolute inset-y-0 left-0 w-[68%] bg-[#06264b]"
          style={{
            clipPath:
              "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
          }}
        />
      </div>

      {/* MAIN HEADER */}
      <div className="relative w-full bg-white">
        <div className="mx-auto flex max-w-[1920px] items-center justify-between gap-6 px-5 py-1.5 sm:px-8 lg:px-[4.5%] lg:py-2">

          {/* LOGO */}
          <motion.button
            type="button"
            onClick={() => go("#home")}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease }}
            className="shrink-0"
          >
            <img
              src={data.logo}
              alt={data.logo_text}
              className="h-[48px] w-auto object-contain sm:h-[58px] lg:h-[66px] xl:h-[74px] 2xl:h-[82px]"
            />
          </motion.button>

          {/* DESKTOP CONTACT INFORMATION */}
          <div className="hidden items-center lg:flex">

            {contacts.map((item, index) => {
              const Icon = item.icon;

              const body = (
                <span className="group flex items-center gap-3 xl:gap-5">

                  {/* CONTACT ICON */}
                  <Icon
                    strokeWidth={1.9}
                    className="h-8 w-8 shrink-0 text-[#06264b] xl:h-10 xl:w-10 2xl:h-12 2xl:w-12"
                  />

                  {/* CONTACT TEXT */}
                  <span className="text-left leading-snug">

                    <span className="block whitespace-nowrap text-[13px] font-bold text-[#06264b] xl:text-[16px] 2xl:text-[20px]">
                      {item.label}
                    </span>

                    <span className="mt-1.5 block whitespace-nowrap text-[13px] font-medium text-[#06264b] transition-colors group-hover:text-[#ff8500] xl:text-[16px] 2xl:text-[19px]">
                      {item.value}
                    </span>

                  </span>
                </span>
              );

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.08 * index,
                    duration: 0.4,
                    ease,
                  }}
                  className="flex items-center"
                >
                  {index > 0 && (
                    <span className="mx-4 h-[44px] w-px bg-[#9ba8b7] xl:mx-7 2xl:mx-9" />
                  )}

                  {item.href ? (
                    <a href={item.href}>{body}</a>
                  ) : (
                    body
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* MOBILE MENU BUTTON */}
          <motion.button
            type="button"
            aria-label={
              open ? data.menu_close : data.menu_open
            }
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
            whileTap={{ scale: 0.94 }}
            className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#06264b] text-white lg:hidden"
          >
            {open ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </motion.button>

        </div>
      </div>

      {/* DESKTOP NAVIGATION */}
      <div className="relative hidden w-full lg:block">

        <motion.nav
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.45,
            delay: 0.15,
            ease,
          }}
          aria-label={data.nav_label}
          className="relative ml-[5.5%] bg-[#052850]"
          style={{
            clipPath:
              "polygon(65px 0, 100% 0, 100% 100%, 0 100%)",
          }}
        >
          <div className="mx-auto flex min-h-[46px] max-w-[1700px] items-center justify-end gap-6 pl-[12%] pr-[8%] xl:min-h-[50px] xl:gap-8 2xl:min-h-[54px]">

            {data.links.map((link) => {
              const on = active === link.href;

              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => go(link.href)}
                  aria-current={on ? "location" : undefined}
                  className="group relative cursor-pointer whitespace-nowrap py-2.5 text-[14px] font-semibold xl:text-[18px] 2xl:text-[22px]"
                >
                  <span
                    className={`transition-colors duration-300 ${
                      on
                        ? "text-[#ff8500]"
                        : "text-white group-hover:text-[#ff8500]"
                    }`}
                  >
                    {link.name}
                  </span>

                  {/* ACTIVE ORANGE UNDERLINE */}
                  {on && (
                    <motion.span
                      layoutId="nav-line"
                      className="absolute bottom-[5px] left-0 right-0 h-[4px] bg-[#ff8500]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              );
            })}

          </div>
        </motion.nav>
      </div>

      {/* MOBILE & TABLET NAVIGATION */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease }}
            className="absolute left-0 top-full w-full touch-pan-y border-t border-slate-100 bg-white shadow-xl lg:hidden"
          >
            <div>

              {/* MOBILE LINKS */}
              <nav
                aria-label={data.mobile_nav_label}
                className="touch-pan-y space-y-1 bg-[#052850] p-4"
              >
                {data.links.map((link) => (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => go(link.href)}
                    aria-current={
                      active === link.href
                        ? "location"
                        : undefined
                    }
                    className={`block w-full cursor-pointer rounded-md border-l-[3px] px-4 py-3 text-left text-sm font-semibold transition-colors ${
                      active === link.href
                        ? "border-[#ff8500] bg-white/10 text-[#ff8500]"
                        : "border-transparent text-white hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </button>
                ))}
              </nav>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

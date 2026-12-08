"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import type { FooterData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Footer({ data }: { data: FooterData }) {
  const rows = [
    { icon: Phone, label: data.phone, href: data.phone_href },
    { icon: Mail, label: data.email, href: data.email_href },
    { icon: MapPin, label: data.address, href: "" },
  ];

  return (
    <footer className="bg-[#052850] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-8 sm:px-8 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <motion.img
          src={data.logo}
          alt={data.logo_text}
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease }}
          className="h-24 w-auto object-contain sm:h-28 lg:h-32"
        />

        <motion.span
          aria-hidden
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15, ease }}
          className="hidden h-16 w-px origin-center bg-white/35 lg:block"
        />

        <div className="lg:min-w-[420px]">
          <ul className="space-y-3 text-sm sm:text-[15px]">
            {rows.map((row, index) => {
              const Icon = row.icon;
              const body = (
                <>
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: 0.12 * index, ease }}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/80"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </motion.span>
                  <span>{row.label}</span>
                </>
              );
              return (
                <motion.li
                  key={row.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.1 * index, ease }}
                  className="flex items-center gap-3"
                >
                  {row.href ? (
                    <a href={row.href} className="flex items-center gap-3">
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </motion.li>
              );
            })}
          </ul>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.35, ease }}
            className="mt-6 text-xs text-white/90 sm:text-sm"
          >
            {data.copyright} {data.powered_label}{" "}
            <a href={data.powered_by.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              {data.powered_by.name}
            </a>
          </motion.p>
        </div>
      </div>
    </footer>
  );
}

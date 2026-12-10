"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Wrench } from "lucide-react";
import Features from "../Features";
import type { FeaturesSectionData, HeroSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero({ data, features }: { data: HeroSectionData; features: FeaturesSectionData }) {
  const go = (href: string) => {
    const el = document.getElementById(href.replace("#", ""));
    if (!el) return;
    window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 90), behavior: "smooth" });
  };

  return (
    <section id={data.id} className="relative min-h-[520px] overflow-visible bg-[#07182e] text-white lg:h-[calc(100dvh-148px)]">
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          src={data.image}
          alt={data.image_alt}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.3, ease }}
          className="absolute inset-0 h-full w-full object-cover object-[72%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07182e] via-[#07182e]/92 to-[#07182e]/15" />
      </div>

      <div className="relative mx-auto flex min-h-[420px] max-w-[1700px] items-center px-5 pt-10 pb-8 sm:min-h-[460px] sm:px-8 lg:h-full lg:px-[7%] lg:pb-28">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-white sm:text-sm"
          >
            <span className="h-[3px] w-8 bg-[#ff8500]" />
            {data.eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease }}
            className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl"
          >
            {data.title}
            <span className="mt-1 block text-[#ff8500]">{data.title_highlight}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease }}
            className="mt-5 max-w-md text-sm leading-6 text-white/90 sm:text-base"
          >
            {data.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <motion.a
              href={data.primary_href}
              onClick={(event) => {
                event.preventDefault();
                go(data.primary_href);
                window.history.pushState(null, "", data.primary_href);
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#ff8500] px-5 py-3 text-sm font-bold text-white"
            >
              <Wrench className="h-4 w-4" />
              {data.primary_button}
              <ArrowRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              href={data.secondary_href}
              onClick={(event) => {
                event.preventDefault();
                go(data.secondary_href);
                window.history.pushState(null, "", data.secondary_href);
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/80 px-5 py-3 text-sm font-bold text-white"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full border border-white">
                <Play className="h-2.5 w-2.5 fill-white" />
              </span>
              {data.secondary_button}
            </motion.a>
          </motion.div>
        </div>
      </div>
      <div className="relative z-20 -mt-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:translate-y-1/2">
        <Features data={features} />
      </div>
    </section>
  );
}

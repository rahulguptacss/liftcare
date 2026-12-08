"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { ServicesSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Services({ data }: { data: ServicesSectionData }) {
  const viewRef = useRef<HTMLDivElement>(null);
  const count = data.items.length;
  const [index, setIndex] = useState(count);
  const [instant, setInstant] = useState(false);
  const [width, setWidth] = useState(0);
  const goContact = () => {
    const href = data.card_href;
    const next = `${window.location.pathname}${href}`;
    if (`${window.location.pathname}${window.location.hash}` !== next) {
      window.history.pushState(null, "", next);
    }
    const el = document.getElementById(href.replace("#", ""));
    if (!el) return;
    window.scrollTo({
      top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 90),
      behavior: "smooth",
    });
  };

  const loop = [...data.items, ...data.items, ...data.items];
  const perView = width < 640 ? 1 : width < 1024 ? 2 : 4;
  const card = width / perView;

  useEffect(() => {
    const measure = () => setWidth(viewRef.current?.clientWidth ?? 0);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setInstant(false);
      setIndex((value) => (value >= count * 2 ? value : value + 1));
    }, 2800);
    return () => window.clearInterval(timer);
  }, [count]);

  useEffect(() => {
    if (index < count * 2) return;
    const timer = window.setTimeout(() => {
      setInstant(true);
      setIndex(count);
    }, 700);
    return () => window.clearTimeout(timer);
  }, [index, count]);

  return (
    <section id={data.id} className="scroll-mt-36 overflow-hidden bg-white pt-6 pb-16 sm:pt-8 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="flex items-center justify-center gap-3 text-xs font-extrabold tracking-[0.18em] text-[#0b2344] sm:text-sm">
            <motion.span
              className="h-[3px] w-8 origin-left bg-[#ff8500]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease }}
            />
            {data.eyebrow}
            <motion.span
              className="h-[3px] w-8 origin-right bg-[#ff8500]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease }}
            />
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08, ease }}
            className="mt-3 text-3xl font-extrabold text-[#0b2344] sm:text-4xl lg:text-5xl"
          >
            {data.title} <span className="text-[#ff8500]">{data.title_highlight}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16, ease }}
            className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#1d3f73] sm:text-base"
          >
            {data.subtitle}
          </motion.p>
        </motion.div>
      </div>

      <motion.div
        ref={viewRef}
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, delay: 0.1, ease }}
        className="mx-auto mt-10 h-[320px] max-w-6xl overflow-hidden sm:h-[336px]"
      >
        <div
          className="flex h-full"
          onTransitionEnd={(event) => {
            if (event.target !== event.currentTarget || index < count * 2) return;
            setInstant(true);
            setIndex(count);
          }}
          style={{
            transform: `translateX(-${index * card}px)`,
            transition: instant ? "none" : "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {loop.map((item, i) => (
            <article key={`${item.title}-${i}`} className="shrink-0 px-3" style={{ width: card || "100%" }}>
              <button
                type="button"
                onClick={goContact}
                className="block w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition-colors duration-300 hover:border-[#ff8500]"
              >
                <div className="relative m-3 mb-0 overflow-hidden rounded-xl">
                  <motion.img
                    src={item.image}
                    alt={item.alt}
                    initial={{ scale: 1.12 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease }}
                    className="h-[210px] w-full object-cover sm:h-[220px]"
                  />
                </div>
                <h3 className="px-4 pt-3 text-base font-bold text-[#0b2344]">{item.title}</h3>
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.15, ease }}
                  className="mx-4 mt-2 mb-3 block h-[3px] w-10 origin-left rounded-full bg-[#ff8500]"
                />
              </button>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

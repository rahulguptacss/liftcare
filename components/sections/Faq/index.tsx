"use client";

import { motion } from "framer-motion";
import type { FaqSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Faq({ data }: { data: FaqSectionData }) {
  return (
    <section id={data.id} className="bg-[#f7f8fa] px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease }}
          className="mb-10 text-center sm:mb-14"
        >
          <p className="flex items-center justify-center gap-3 text-xs font-extrabold tracking-[0.2em] text-[#0b2344]">
            <span className="h-[3px] w-8 bg-[#ff8500]" />
            {data.eyebrow}
            <span className="h-[3px] w-8 bg-[#ff8500]" />
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0b2344] sm:text-4xl lg:text-5xl">
            {data.title} <span className="text-[#ff8500]">{data.title_highlight}</span>
          </h2>
        </motion.div>

        <div className="border-t border-slate-200">
          {data.items.map((item, index) => (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.06, duration: 0.45, ease }}
              className="grid gap-2 border-b border-slate-200 py-6 sm:grid-cols-2 sm:gap-10 sm:py-7"
            >
              <h3 className="text-base font-extrabold text-[#0b2344] sm:text-lg">{item.question}</h3>
              <p className="text-sm leading-7 text-slate-600 sm:text-[15px]">{item.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

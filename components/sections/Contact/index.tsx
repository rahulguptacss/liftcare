"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import type { ContactSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

const line =
  "w-full border-0 border-b border-slate-300 bg-transparent py-1.5 text-sm text-[#0b2344] outline-none transition-colors focus:border-[#0b2344]";

export default function Contact({ data }: { data: ContactSectionData }) {
  const [phone, setPhone] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section id={data.id} className="bg-white px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="flex items-center gap-3 text-xs font-extrabold tracking-[0.18em] text-[#0b2344]">
            <span className="h-[3px] w-8 bg-[#ff8500]" />
            {data.eyebrow}
          </p>
          <h2 className="mt-2 text-4xl font-extrabold text-[#0b2344] sm:text-5xl">
            {data.title} <span className="text-[#ff8500]">{data.title_highlight}</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">{data.description}</p>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease }}
          className="mt-6"
        >
          <div className="grid gap-x-10 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-[#0b2344]">
              {data.first_name_label}
              <input required className={line} />
            </label>
            <label className="mt-4 block text-sm font-semibold text-[#0b2344] sm:mt-0">
              {data.last_name_label}
              <input required className={line} />
            </label>
          </div>

          <label className="mt-4 block text-sm font-semibold text-[#0b2344]">
            {data.email_label}
            <input required type="email" className={line} />
          </label>
          <label className="mt-4 block text-sm font-semibold text-[#0b2344]">
            {data.phone_label}
            <input
              required
              inputMode="numeric"
              value={phone}
              onChange={(event) => setPhone(event.target.value.replace(/\D/g, ""))}
              className={line}
            />
          </label>
          <label className="mt-4 block text-sm font-semibold text-[#0b2344]">
            {data.subject_label}
            <input required className={line} />
          </label>
          <label className="mt-4 block text-sm font-semibold text-[#0b2344]">
            {data.message_label}
            <textarea required rows={2} className={`${line} resize-none`} />
          </label>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="mt-6 h-11 w-full cursor-pointer rounded-full bg-[#07284f] text-sm font-bold text-white"
          >
            {data.button_text}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}

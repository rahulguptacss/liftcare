
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  Settings,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { WhySectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

const icons = {
  medal: Award,
  wrench: Wrench,
  shield: ShieldCheck,
  gear: Settings,
};

export default function Why({
  data,
}: {
  data: WhySectionData;
}) {
  return (
    <section
      id={data.id}
      className="relative w-full overflow-hidden bg-white"
    >
      <div className="relative w-full lg:min-h-[450px] xl:min-h-[480px] 2xl:min-h-[520px]">

        {/* BACKGROUND IMAGE */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="relative left-1/2 h-[70vw] min-h-[260px] w-screen max-w-[100vw] -translate-x-1/2 sm:h-[420px] lg:absolute lg:inset-0 lg:left-0 lg:h-full lg:w-full lg:max-w-none lg:translate-x-0"
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease }}
          >
            <Image
              src={data.image}
              alt={data.image_alt}
              fill
              sizes="100vw"
              className="object-cover object-[25%_center] lg:object-[65%_center]"
            />
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease }}
          className="relative z-10 ml-auto w-full lg:w-[69%] lg:pt-6"
        >

          {/* WHITE DIAGONAL SHAPE */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-white lg:top-6 lg:[clip-path:polygon(15%_0,100%_0,100%_100%,0_100%)]"
          />

          {/* ORANGE CORNER */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 hidden h-[40%] w-[7%] bg-gradient-to-b from-[#ff9800] to-[#ff7500] lg:block"
            style={{
              clipPath: "polygon(100% 0,100% 100%,0 100%)",
            }}
          />

          {/* MAIN CONTENT */}
          <div className="relative z-20 flex flex-col justify-center px-5 py-9 sm:px-8 lg:min-h-[426px] lg:py-8 lg:pl-[16%] lg:pr-[7%] xl:min-h-[456px] 2xl:min-h-[496px]">

            {/* EYEBROW */}
            <motion.div
              className="mb-3 flex items-center gap-3"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease }}
            >
              <motion.span
                className="h-[3px] w-10 shrink-0 origin-left bg-[#ff8500] xl:w-12"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease }}
              />

              <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#071c3d] sm:text-sm xl:text-base">
                {data.eyebrow}
              </span>
            </motion.div>

            {/* HEADING */}
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08, ease }}
              className="text-[30px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#071c3d] sm:text-[38px] lg:text-[clamp(28px,2.9vw,54px)]"
            >

              <span className="block">
                {data.title}
              </span>

              <span className="mt-1 block text-[#ff8500]">
                {data.title_highlight}
              </span>

            </motion.h2>

            {/* DESCRIPTION */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.16, ease }}
              className="mt-4 max-w-[900px] text-[14px] font-medium leading-[1.6] text-[#14243e] sm:text-[16px] lg:text-[clamp(14px,1.15vw,21px)]"
            >
              {data.description}
            </motion.p>

            {/* FEATURES GRID */}
            <div className="mt-5 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:mt-6 xl:gap-x-8">

              {data.points.map((point, index) => {
                const Icon =
                  icons[point.icon as keyof typeof icons] ??
                  ShieldCheck;

                return (
                  <motion.div
                    key={point.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      delay: 0.2 + index * 0.12,
                      duration: 0.5,
                      ease,
                    }}
                    className={`flex min-w-0 items-center gap-3 py-4 xl:gap-4 xl:py-5 ${
                      index < data.points.length - 1
                        ? "border-b border-[#ff8500]/20"
                        : ""
                    } ${
                      index >= data.points.length - 2
                        ? "sm:border-b-0"
                        : ""
                    }`}
                  >

                    {/* ICON BOX */}
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25 + index * 0.12, duration: 0.4, ease }}
                      className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#ff9800] to-[#ff7500] text-white xl:h-[60px] xl:w-[60px] 2xl:h-[65px] 2xl:w-[65px]"
                    >

                      <Icon
                        strokeWidth={2}
                        className="h-7 w-7 xl:h-8 xl:w-8"
                      />

                    </motion.div>

                    {/* VERTICAL DIVIDER */}
                    <span
                      aria-hidden="true"
                      className="h-[48px] w-px shrink-0 bg-[#071c3d]/60 xl:h-[55px]"
                    />

                    {/* FEATURE CONTENT */}
                    <div className="min-w-0 flex-1">

                      <h3 className="text-[17px] font-extrabold leading-tight text-[#071c3d] lg:text-[clamp(16px,1.4vw,25px)]">
                        {point.title}
                      </h3>

                      <p className="mt-1 text-[13px] font-medium leading-[1.45] text-[#14243e] lg:text-[clamp(12px,0.95vw,17px)]">
                        {point.description}
                      </p>

                    </div>

                  </motion.div>
                );
              })}

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

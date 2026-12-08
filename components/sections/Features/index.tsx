
"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Infinity as InfinityIcon,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import type { FeaturesSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

function ElevatorIcon() {
  return (
    <svg
      viewBox="0 0 64 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[65px] w-[55px] shrink-0 xl:h-[80px] xl:w-[65px]"
      aria-hidden="true"
    >
      {/* Up and Down Arrows */}
      <path d="M22 16V3M15 10L22 3L29 10" />
      <path d="M42 3V16M35 9L42 16L49 9" />

      {/* Elevator */}
      <rect x="5" y="23" width="54" height="54" rx="2" />
      <path d="M32 23V77" />

      {/* Left Person */}
      <circle cx="19" cy="36" r="3" fill="currentColor" />
      <path d="M19 44V58M13 47V57M25 47V57M16 58V69M22 58V69" />

      {/* Right Person */}
      <circle cx="45" cy="36" r="3" fill="currentColor" />
      <path d="M45 44V58M39 47V57M51 47V57M42 58V69M48 58V69" />
    </svg>
  );
}

function SupportIcon({ badge }: { badge: string }) {
  return (
    <div className="relative flex h-10 w-10 items-center justify-center xl:h-12 xl:w-12">
      <RefreshCw
        strokeWidth={1.7}
        className="absolute inset-0 h-full w-full"
      />
      <span className="text-[10px] font-extrabold xl:text-xs">
        {badge}
      </span>
    </div>
  );
}

const icons = {
  support: RefreshCw,
  calendar: CalendarDays,
  shield: ShieldCheck,
  infinity: InfinityIcon,
};

export default function Features({
  data,
}: {
  data: FeaturesSectionData;
}) {
  return (
    <section className="relative z-20 w-full px-3 sm:px-5 lg:px-4">

      {/* MAIN FEATURE BAR */}
      <motion.div
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.35, ease }}
        className="relative mx-auto w-full max-w-[1900px] drop-shadow-[0_10px_18px_rgba(5,20,40,0.18)]"
      >

        <div
          className="relative flex flex-col overflow-hidden rounded-md bg-[#041e31] text-white lg:flex-row lg:rounded-none lg:[clip-path:polygon(2.7%_0,100%_0,97.3%_100%,0_100%)]"
        >

          {/* NAVY BACKGROUND */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#082b42] to-[#031a2b]"
          />

          {/* ORANGE HEADING BOX */}
          <div className="relative z-10 flex shrink-0 items-center justify-center gap-4 bg-gradient-to-b from-[#ff9700] to-[#d95500] px-6 py-5 sm:gap-5 lg:w-[27%] lg:justify-start lg:bg-none lg:py-6 lg:pl-[5%] lg:pr-[3%]">

            {/* Desktop Orange Diagonal Shape */}
            <div
              aria-hidden="true"
              className="absolute inset-0 hidden bg-gradient-to-b from-[#ff9700] to-[#d95500] lg:block"
              style={{
                clipPath:
                  "polygon(0 0,100% 0,89% 100%,0 100%)",
              }}
            />

            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.55, ease }}
              className="relative z-10 flex items-center gap-4 xl:gap-5"
            >

              <ElevatorIcon />

              <h2 className="text-[22px] font-extrabold leading-[1.15] text-white sm:text-[25px] lg:text-[clamp(18px,1.9vw,34px)]">
                {data.title}
              </h2>

            </motion.div>
          </div>

          {/* FEATURE ITEMS */}
          <div className="relative z-10 grid min-w-0 flex-1 grid-cols-2 sm:grid-cols-4 lg:pr-[3%]">

            {data.items.map((item, index) => {
              const Icon =
                icons[item.icon as keyof typeof icons] ??
                ShieldCheck;

              return (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.6 + index * 0.12,
                    ease,
                  }}
                  className={`relative flex min-h-[96px] min-w-0 flex-col items-center justify-center px-2 py-3 text-center sm:min-h-[110px] lg:min-h-[135px] lg:px-3 lg:py-4 xl:min-h-[150px] 2xl:min-h-[170px]
                    ${
                      index % 2 === 0
                        ? "border-r border-white/15 sm:border-r-0"
                        : ""
                    }
                    ${
                      index < 2
                        ? "border-b border-white/15 sm:border-b-0"
                        : ""
                    }
                  `}
                >

                  {/* FEATURE ICON */}
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.7 + index * 0.12, ease }}
                    className="mb-2 flex h-10 items-center justify-center xl:mb-3 xl:h-12"
                  >

                    {item.icon === "support" ? (
                      <SupportIcon badge={item.badge ?? ""} />
                    ) : (
                      <Icon
                        strokeWidth={1.8}
                        className={`text-white ${
                          item.icon === "infinity"
                            ? "h-10 w-14 xl:h-12 xl:w-16"
                            : "h-9 w-9 xl:h-11 xl:w-11"
                        }`}
                      />
                    )}

                  </motion.div>

                  {/* TITLE */}
                  <h3 className="text-base font-extrabold leading-tight text-white lg:text-[clamp(15px,1.4vw,25px)]">
                    {item.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-0.5 text-[13px] font-medium leading-tight text-white/95 lg:text-[clamp(12px,1.2vw,21px)]">
                    {item.text}
                  </p>

                  {/* DIAGONAL DIVIDER */}
                  {index < data.items.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 top-1/2 hidden h-[65%] w-px -translate-y-1/2 -skew-x-[8deg] bg-white/30 sm:block"
                    />
                  )}

                </motion.div>
              );
            })}

          </div>
        </div>
      </motion.div>
    </section>
  );
}

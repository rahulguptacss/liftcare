
"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Handshake, Medal, Users } from "lucide-react";
import type { AboutSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const target = Number(value.replace(/\D/g, "")) || 0;
  const suffix = value.replace(/[0-9]/g, "");
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1400;
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round((1 - Math.pow(1 - progress, 3)) * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const icons = {
  medal: Medal,
  users: Users,
  handshake: Handshake,
};

export default function About({
  data,
}: {
  data: AboutSectionData;
}) {
  return (
    <section
      id={data.id}
      className="relative w-full overflow-hidden bg-white pt-8 pb-6 sm:pt-10 sm:pb-8 lg:pt-28 lg:pb-8"
    >
      <div className="mx-auto grid w-full max-w-[1800px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[44%_1fr] lg:gap-8 lg:px-[3.5%] xl:gap-12">

        {/* LEFT SIDE IMAGE SECTION */}
        <div className="relative mx-auto aspect-[1.12] w-full max-w-[760px]">

          {/* Main Elevator Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease }}
            className="absolute left-[9%] top-0 h-[91%] w-[80%]"
          >
            <div
              className="relative h-full w-full overflow-hidden rounded-[28px] border-[5px] border-white bg-slate-100 shadow-[0_12px_30px_rgba(0,0,0,0.12)] sm:rounded-[40px] sm:border-[7px] xl:rounded-[48px] xl:border-[9px]"
              style={{
                transform: "skewX(-12deg)",
              }}
            >
              {/* Reverse skew keeps image straight */}
              <div
                className="absolute inset-y-0 -left-[15%] w-[130%]"
                style={{
                  transform: "skewX(12deg)",
                }}
              >
                <Image
                  src={data.image}
                  alt={data.image_alt}
                  fill
                  sizes="(max-width: 1023px) 90vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </motion.div>

          {/* Secondary Technician Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease,
            }}
            className="absolute bottom-0 right-[5%] z-10 h-[57%] w-[53%]"
          >
            <div
              className="relative h-full w-full overflow-hidden rounded-[22px] border-[5px] border-white bg-slate-100 shadow-[0_14px_35px_rgba(0,0,0,0.16)] sm:rounded-[32px] sm:border-[7px] xl:rounded-[40px] xl:border-[9px]"
              style={{
                transform: "skewX(-12deg)",
              }}
            >
              <div
                className="absolute inset-y-0 -left-[15%] w-[130%]"
                style={{
                  transform: "skewX(12deg)",
                }}
              >
                <Image
                  src={data.image_secondary}
                  alt={data.image_secondary_alt}
                  fill
                  sizes="(max-width: 1023px) 50vw, 25vw"
                  className="object-cover object-[55%_center]"
                />
              </div>
            </div>
          </motion.div>

        </div>

        {/* RIGHT SIDE CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease }}
          className="flex h-full min-w-0 flex-col justify-center"
        >

          {/* ABOUT US EYEBROW */}
          <div className="mb-4 flex items-center gap-4 xl:mb-6 xl:gap-6">
            <span className="h-[4px] w-12 shrink-0 bg-[#ff8500] xl:w-[75px]" />

            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#08243e] sm:text-sm xl:text-lg 2xl:text-[23px]">
              {data.eyebrow}
            </span>
          </div>

          {/* MAIN HEADING */}
          <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#08243e] sm:text-[40px] lg:text-[clamp(28px,3.3vw,64px)]">

            <span className="block">
              {data.title}
            </span>

            <span className="mt-1 block text-[#ff8500]">
              {data.title_highlight}
            </span>

          </h2>

          {/* DESCRIPTION */}
          <p className="mt-5 max-w-[920px] text-[17px] font-normal leading-snug text-[#202936] sm:text-[19px] lg:text-[22px] xl:mt-6 xl:text-[24px] xl:leading-[1.45]">
            {data.description}
          </p>

          {/* STATISTICS SECTION */}
          <div className="mt-5 grid grid-cols-3 gap-0 lg:mt-6 xl:mt-8">

            {data.stats.map((stat, index) => {
              const Icon =
                icons[stat.icon as keyof typeof icons] ?? Medal;

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.1 * index,
                    duration: 0.45,
                    ease,
                  }}
                  className={`flex min-w-0 flex-col items-center gap-2 px-1 py-1 text-center sm:flex-row sm:items-center sm:gap-2 sm:text-left lg:gap-3 xl:gap-4 ${
                    index > 0 ? "border-l border-slate-200 sm:pl-3 xl:pl-5" : ""
                  }`}
                >

                  {/* STAT ICON */}
                  <div className="flex shrink-0 items-center justify-center">

                    <Icon
                      strokeWidth={1.8}
                      className={`h-8 w-8 sm:h-9 sm:w-9 lg:h-11 lg:w-11 xl:h-14 xl:w-14 2xl:h-16 2xl:w-16 ${
                        stat.icon === "medal"
                          ? "fill-[#ffb800]/30 text-[#08243e]"
                          : "fill-[#0ea5e9]/20 text-[#0879bc]"
                      }`}
                    />

                  </div>

                  {/* STAT VALUE & LABEL */}
                  <div className="min-w-0">

                    <span className="block whitespace-nowrap text-[22px] font-extrabold leading-none tracking-tight text-[#08243e] sm:text-[22px] lg:text-[clamp(22px,2.2vw,40px)]">
                      <Counter value={stat.value} />
                    </span>

                    <span className="mt-1 block text-[11px] font-medium leading-tight text-[#08243e] sm:mt-1.5 sm:whitespace-nowrap sm:text-[11px] lg:text-[clamp(11px,1vw,18px)]">
                      {stat.label}
                    </span>

                  </div>

                </motion.div>
              );
            })}

          </div>

        </motion.div>
      </div>
    </section>
  );
}

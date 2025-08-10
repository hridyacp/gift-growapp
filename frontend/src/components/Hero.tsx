import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="rounded-2xl p-8 shadow-xl bg-gradient-to-br from-[#071026]/60 to-[#0b1320]/40">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="flex-1">
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-5xl font-extrabold leading-tight">
            Gift & Grow
            <span className="block text-base mt-2 text-slate-300 font-medium">
              Turn one-time gifts into a growing, long-term fund for the people you care about.
            </span>
          </motion.h1>
        </div>
      </div>
    </section>
  );
}

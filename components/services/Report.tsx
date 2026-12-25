"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";

const LOG = [
  { m: "September 2026", rent: 21500, cost: 1840, log: [["3", "Guests left. Linen, windows, one lost earring returned."], ["11", "Pool pump louder than in August. Bearing replaced under warranty."], ["19", "New tenant, eleven months, two references called."], ["28", "Photographed the terrace at 18:05. Everything in order."]] },
  { m: "October 2026", rent: 21500, cost: 960, log: [["6", "Filter change, all six units."], ["14", "Tenant asked for a second desk. Bought one, you keep it."], ["22", "Rent received, two days early."], ["30", "Community fee paid. Receipt attached."]] },
  { m: "November 2026", rent: 21500, cost: 2310, log: [["2", "First rain. Checked both roof drains, cleared one."], ["9", "Olive tree is unhappy. Moved it 2 m west."], ["17", "Yearly boiler service, passed."], ["27", "Lamp in the hall replaced with the same warm tone."]] },
];
const $ = (n: number) => "$" + n.toLocaleString("en-US");
export default function Report() {
  const [i, set] = useState(1), r = LOG[i];
  return (
    <div className="mx-auto w-full max-w-[36rem]">
      <div className="relative min-h-[34rem] overflow-hidden bg-[#fbfaf6] p-7 text-ink shadow-[0_40px_90px_-30px_rgb(0_0_0/0.7)] sm:p-10">
        <AnimatePresence mode="wait"><motion.div key={i} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.15 } }} transition={{ duration: 0.5 }}>
          <h3 className="h-md">{r.m}</h3><p className="mt-1 text-ink-soft">Roofline Residence, Jumeirah</p>
          <ol className="mt-7 border-t border-ink/15">{r.log.map(([d, t]) => <li key={d} className="num grid grid-cols-[2.5rem_1fr] border-b border-ink/15 py-3.5"><span className="text-ink-soft">{d}</span><span>{t}</span></li>)}</ol>
          <dl className="num mt-6 grid gap-1"><div className="flex justify-between"><dt className="text-ink-soft">Rent received</dt><dd>{$(r.rent)}</dd></div><div className="flex justify-between"><dt className="text-ink-soft">Costs</dt><dd>{$(r.cost)}</dd></div><div className="mt-2 flex justify-between border-t border-ink pt-2 text-lg font-semibold"><dt>Paid to you</dt><dd>{$(r.rent - r.cost)}</dd></div></dl>
        </motion.div></AnimatePresence>
      </div>
      <div className="mt-6 flex items-center justify-between"><button type="button" disabled={i === 0} onClick={() => set(i - 1)} className="slab slab-line !px-5"><ArrowLeft size={18} /> Earlier</button><span className="text-dusk-100">Sample report</span><button type="button" disabled={i === LOG.length - 1} onClick={() => set(i + 1)} className="slab slab-line !px-5">Later <ArrowRight size={18} /></button></div>
    </div>
  );
}

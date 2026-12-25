import type { Property } from "./types";
export const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
export const moneyShort = (n: number) => n >= 1e6 ? `$${(n / 1e6).toFixed(n % 1e6 === 0 ? 0 : n < 1e7 ? 2 : 1).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "")}M` : `$${Math.round(n / 1e3)}K`;
export const price = (p: Pick<Property, "price" | "tenure">) => money(p.price) + (p.tenure === "rent" ? " a month" : "");
export const hours = (h: number) => { const m = Math.round((h % 1) * 60); return `${Math.floor(h)}h${m ? ` ${String(m).padStart(2, "0")}m` : ""}`; };
export const sqft = (m2: number) => Math.round(m2 * 10.7639).toLocaleString("en-US");

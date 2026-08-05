"use client";
import { motion } from "framer-motion";

export type Item = {
  name: string;
  price: number;
  effect: string;
  emoji: string;
  type: "boost" | "coins" | "special"
};

const ITEMS: Item[] = [
  { name: "Petir Zeus", price: 500, effect: "+10% Win Rate 5x spin", emoji: "⚡", type: "boost" },
  { name: "Jubah Hades", price: 800, effect: "+15% Win Rate 3x spin", emoji: "🌑", type: "boost" },
  { name: "Trisula Poseidon", price: 1200, effect: "+25% Win Rate 1x spin", emoji: "🔱", type: "boost" },
  { name: "Koin Emas x10", price: 200, effect: "+200 Koin", emoji: "🪙", type: "coins" },
  { name: "PetI Emas", price: 1000, effect: "+1200 Koin", emoji: "💰", type: "coins" },
  { name: "Harta Karun", price: 5000, effect: "+7000 Koin", emoji: "🏆", type: "coins" },
  { name: "Mahkota Olympus", price: 1000, effect: "+50 Koin Awal Permanen", emoji: "👑", type: "special" },
  { name: "Amulet Dewa", price: 3000, effect: "Spin Gratis 1x", emoji: "💎", type: "special" },
];

export default function Shop({ coins, onBuy }: { coins: number; onBuy: (item: Item) => void }) {
  return (
    <div className="bg-[#1a1a2e] p-4 rounded-xl border-2 border-yellow-500 w-80 max-h-[600px] overflow-y-auto">
      <h2 className="text-2xl font-bold text-yellow-300 mb-3 text-center sticky top-0 bg-[#1a1a2e]">SHOP OLYMPUS</h2>
      {ITEMS.map(item => (
        <motion.div key={item.name} whileHover={{scale:1.02}} className="bg-black/50 p-3 rounded-lg mb-2 flex justify-between items-center border border-yellow-900/30">
          <div>
            <p className="text-lg font-semibold">{item.emoji} {item.name}</p>
            <p className="text-xs text-gray-400">{item.effect}</p>
          </div>
          <button onClick={() => onBuy(item)} disabled={coins < item.price}
            className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-400 text-black font-bold rounded-lg disabled:opacity-40">
            {item.price.toLocaleString('id-ID')}
          </button>
        </motion.div>
      ))}
    </div>
  );
}

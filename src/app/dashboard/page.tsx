"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [elapsed, setElapsed] = useState("");

  // Hitung waktu real-time
  useEffect(() => {
    if (!startTime) return;
    const interval = setInterval(() => {
      const now = new Date();
      const diff = now.getTime() - startTime.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setElapsed(`${hours} jam ${minutes} menit ${seconds} detik`);
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  const startChallenge = async () => {
    const res = await fetch("/api/streak", { method: "POST" });
    if (res.ok) {
      setStartTime(new Date());
    } else {
      alert("Gagal mulai tantangan 😢");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-zinc-900 to-black text-white">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
      >
        Dashboard Anti PMO Tracker
      </motion.h1>

      {!startTime ? (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={startChallenge}
          className="bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-emerald-600/40 transition-all duration-300"
        >
          🚀 Mulai Tantangan
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <p className="text-lg text-zinc-300 mb-2">
            Kamu sedang dalam tantangan 💪
          </p>
          <h2 className="text-3xl font-bold text-emerald-400">{elapsed}</h2>
        </motion.div>
      )}
    </div>
  );
}

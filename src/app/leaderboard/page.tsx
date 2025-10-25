"use client";
import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [streak, setStreak] = useState<{ days: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) return;
    fetchStreak();
  }, [session]);

  async function fetchStreak() {
    try {
      const res = await fetch("/api/streak", { method: "GET" });
      const data = await res.json();
      setStreak(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function startNewStreak() {
    setLoading(true);
    await fetch("/api/streak", { method: "POST" });
    await fetchStreak();
  }

  async function resetStreak() {
    if (!confirm("Yakin relapse hari ini? 😢")) return;
    setLoading(true);
    await fetch("/api/streak/reset", { method: "POST" });
    await fetchStreak();
  }

  if (!session) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-slate-900 text-white">
        <p>Kamu belum login 😴</p>
        <button
          onClick={() => router.push("/")}
          className="mt-4 bg-blue-600 px-4 py-2 rounded"
        >
          Login dulu
        </button>
      </div>
    );
  }

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center text-white">
        <p>Loading...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1c] via-[#101726] to-[#141e2e] text-white flex flex-col items-center p-10">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
      >
        Selamat datang, {session.user.email}
      </motion.h1>

      {streak ? (
        <>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <h2 className="text-2xl font-semibold mb-2">
              🔥 Kamu sudah clean selama
            </h2>
            <p className="text-5xl font-bold text-cyan-400">
              {streak.days} hari
            </p>
          </motion.div>

          {/* Progress Bar */}
          <div className="w-full max-w-lg mt-8 bg-slate-800 rounded-full h-4 overflow-hidden shadow-inner">
            <div
              className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full transition-all"
              style={{ width: `${Math.min(streak.days * 3, 100)}%` }}
            />
          </div>

          <div className="flex gap-4 mt-10">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={resetStreak}
              className="bg-red-600 px-5 py-3 rounded-lg font-semibold hover:bg-red-700 transition-all"
            >
              🔁 Relapse
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={startNewStreak}
              className="bg-green-600 px-5 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all"
            >
              🚀 Mulai Tantangan Baru
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push("/leaderboard")}
              className="bg-blue-600 px-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all"
            >
              🏆 Lihat Leaderboard
            </motion.button>
          </div>
        </>
      ) : (
        <div className="text-center mt-20">
          <p className="text-lg text-gray-400 mb-4">
            Belum mulai tantangan? Ayo mulai hari ini 💪
          </p>
          <button
            onClick={startNewStreak}
            className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold"
          >
            🚀 Mulai Tantangan
          </button>
        </div>
      )}
    </div>
  );
}

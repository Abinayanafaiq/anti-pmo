"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useSession, signIn, signOut, signUp } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function Home() {
  const { data: session } = useSession();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (isLogin) {
        await signIn.email({ email: form.email, password: form.password });
        router.refresh();
        router.push("/dashboard");
      } else {
        await signUp.email({
          email: form.email,
          password: form.password,
          name: form.name,
        });
      }
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  if (session) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0a0f1c] via-[#101726] to-[#141e2e] text-white">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          Selamat datang, {session.user.email} 👋
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 mb-10"
        >
          Kamu sudah login! Ayo mulai tantangan hari ini 💪
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 12px rgba(255,0,90,0.4)" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => signOut()}
          className="bg-gradient-to-r from-red-600 to-pink-500 px-6 py-3 rounded-xl font-semibold shadow-md transition-all duration-300"
        >
          🚪 Logout
        </motion.button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#090d19] via-[#0f172a] to-[#1e293b] text-white px-4">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="backdrop-blur-xl bg-[#0f172a]/60 p-8 rounded-2xl border border-[#1e293b] shadow-[0_0_40px_-10px_rgba(0,255,255,0.1)] w-full max-w-md"
      >
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center text-3xl font-semibold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          {isLogin ? "Masuk ke Akunmu" : "Buat Akun Baru"}
        </motion.h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <motion.input
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              type="text"
              name="name"
              placeholder="Nama Lengkap"
              value={form.name}
              onChange={handleChange}
              className="w-full bg-transparent border border-cyan-700/40 rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-400 outline-none placeholder-zinc-500 text-white"
              required
            />
          )}
          <motion.input
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            type="email"
            name="email"
            placeholder="Alamat Email"
            value={form.email}
            onChange={handleChange}
            className="w-full bg-transparent border border-cyan-700/40 rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-400 outline-none placeholder-zinc-500 text-white"
            required
          />
          <motion.input
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            type="password"
            name="password"
            placeholder="Kata Sandi"
            value={form.password}
            onChange={handleChange}
            className="w-full bg-transparent border border-cyan-700/40 rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-400 outline-none placeholder-zinc-500 text-white"
            required
          />

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-400 text-sm text-center"
            >
              {error}
            </motion.p>
          )}

          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 25px rgba(34,211,238,0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            className="w-full mt-4 bg-gradient-to-r from-cyan-500 to-blue-500 py-3 rounded-lg font-semibold tracking-wide text-white hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] transition-all duration-300"
          >
            {loading
              ? "Memproses..."
              : isLogin
              ? "Masuk Sekarang"
              : "Daftar Sekarang"}
          </motion.button>
        </form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-zinc-400 text-sm mt-6"
        >
          {isLogin ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            {isLogin ? "Daftar di sini" : "Masuk di sini"}
          </button>
        </motion.p>
      </motion.div>
    </div>
  );
}

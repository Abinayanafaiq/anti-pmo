import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Anti PMO Tracker</h1>
      <div className="space-x-6">
        <Link href="/">🏠 Home</Link>
        <Link href="/leaderboard">🏆 Leaderboard</Link>
      </div>
    </nav>
  );
}

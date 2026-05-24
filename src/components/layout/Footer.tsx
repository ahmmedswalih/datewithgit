import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full mt-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-zinc-400 text-sm">
          &copy; {new Date().getFullYear()} EcoPulse Bhatkal. All rights reserved.
        </p>
        <p className="text-zinc-500 text-sm flex items-center gap-1">
          Made with <Heart className="w-4 h-4 text-emerald-500" /> for a greener Bhatkal
        </p>
      </div>
    </footer>
  );
}
